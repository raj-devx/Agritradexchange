import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { rateLimit } from "@/lib/rate-limit";
import { MEDIA_TYPES, MAX_VIDEO_BYTES } from "@/lib/media";

// Browser uploads go straight to Vercel Blob (the file never passes through this
// function, so large videos are fine). This route only issues short-lived upload
// tokens and constrains what may be uploaded.
const limiter = rateLimit({ name: "media-upload", max: 20 });

export async function POST(req: Request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ ok: false, error: "Media upload is not configured." }, { status: 503 });
  }
  const limited = await limiter();
  if (limited) return limited;

  let body: HandleUploadBody;
  try {
    body = (await req.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  try {
    const json = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith("crops/")) throw new Error("Invalid upload path.");
        return {
          allowedContentTypes: MEDIA_TYPES,
          maximumSizeInBytes: MAX_VIDEO_BYTES,
          addRandomSuffix: true,
        };
      },
      onUploadCompleted: async () => {},
    });
    return NextResponse.json(json);
  } catch (e) {
    return NextResponse.json({ ok: false, error: (e as Error).message }, { status: 400 });
  }
}
