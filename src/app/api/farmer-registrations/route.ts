import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { farmerSchema, declarationSchema } from "@/lib/validation";
import { getOrCreateMemberId } from "@/lib/member";
import { DECLARATION_VERSION } from "@/lib/declaration";
import { headers } from "next/headers";
import { makeRef } from "@/lib/ref";
import { mediaListSchema, kindOf } from "@/lib/media";
import { rateLimit } from "@/lib/rate-limit";

const limiter = rateLimit({ name: "farmer-reg", max: 5 });

export async function POST(req: Request) {
  const limited = await limiter();
  if (limited) return limited;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = farmerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form and try again." },
      { status: 422 },
    );
  }

  const d = parsed.data;
  const rawMedia = (body as { media?: unknown }).media;
  const mediaParsed = mediaListSchema.safeParse(Array.isArray(rawMedia) ? rawMedia : []);
  if (!mediaParsed.success) {
    return NextResponse.json({ ok: false, error: "One of the uploaded files is not valid." }, { status: 422 });
  }
  const media = mediaParsed.data;
  if (process.env.BLOB_READ_WRITE_TOKEN && media.length === 0) {
    return NextResponse.json({ ok: false, error: "Please add at least one photo or video of your crop." }, { status: 422 });
  }

  const decl = declarationSchema.safeParse((body as { declaration?: unknown }).declaration);
  if (!decl.success || decl.data.version !== DECLARATION_VERSION) {
    return NextResponse.json(
      { ok: false, error: "Please confirm the Farmer Declaration to list your produce." },
      { status: 422 },
    );
  }
  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "").trim().slice(0, 64) || null;

  const registrationNo = makeRef("ATX-F");
  let memberId: string;
  try {
    memberId = await getOrCreateMemberId("farmer", d.mobile);
  } catch {
    return NextResponse.json({ ok: false, error: "Could not save your registration. Please retry." }, { status: 500 });
  }

  try {
    await prisma.farmerRegistration.create({
      data: {
        registrationNo,
        fullName: d.fullName,
        mobile: d.mobile,
        state: d.state,
        district: d.district,
        village: d.village,
        cropCategory: d.cropCategory,
        cropName: d.cropName,
        expectedQuantity: d.expectedQuantity,
        unit: d.unit,
        harvestDate: d.harvestDate || null,
        approxLocation: d.approxLocation,
        preferredLanguage: d.preferredLanguage,
        consent: d.consent,
        memberId,
        declarationVersion: DECLARATION_VERSION,
        declarationAcceptedAt: new Date(),
        declarationIp: ip,
        media: {
          create: media.map((m) => ({
            url: m.url,
            contentType: m.contentType,
            sizeBytes: m.sizeBytes,
            kind: kindOf(m.contentType),
          })),
        },
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not save your registration. Please retry." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, registrationNo, memberId });
}
