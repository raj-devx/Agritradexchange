import { NextResponse } from "next/server";

/** Tells the registration form whether photo/video upload is configured. */
export async function GET() {
  return NextResponse.json({ enabled: !!process.env.BLOB_READ_WRITE_TOKEN });
}
