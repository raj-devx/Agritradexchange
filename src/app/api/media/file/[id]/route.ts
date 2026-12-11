import { get } from "@vercel/blob";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthed } from "@/lib/admin-auth";
import { isAgentAuthed } from "@/lib/agent-auth";

// Crop photos/videos live in a PRIVATE blob store, so they have no public URL.
// Only a signed-in admin or field agent can load them, streamed through here.
const PASS = ["content-type", "content-length", "content-range", "accept-ranges", "etag"];

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed()) && !(await isAgentAuthed())) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  const { id } = await ctx.params;
  const media = await prisma.cropMedia.findUnique({ where: { id }, select: { url: true, contentType: true } });
  if (!media) return NextResponse.json({ ok: false, error: "Not found." }, { status: 404 });

  const range = req.headers.get("range");
  let result;
  try {
    result = await get(media.url, { access: "private", ...(range ? { headers: { range } } : {}) });
  } catch {
    return NextResponse.json({ ok: false, error: "File unavailable." }, { status: 502 });
  }
  if (!result || !result.stream) return NextResponse.json({ ok: false, error: "Not found." }, { status: 404 });

  const headers = new Headers();
  for (const h of PASS) {
    const v = result.headers.get(h);
    if (v) headers.set(h, v);
  }
  if (!headers.get("content-type")) headers.set("content-type", media.contentType);
  headers.set("cache-control", "private, max-age=3600");
  headers.set("x-content-type-options", "nosniff");
  const status = range && headers.get("content-range") ? 206 : 200;
  return new Response(result.stream, { status, headers });
}
