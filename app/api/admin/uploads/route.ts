import { NextResponse } from "next/server";
import sharp from "sharp";
import { getAdminSession } from "@/lib/auth/session";
import { hasS3Config, uploadPublicImage } from "@/lib/r2";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_DIMENSION = 2600;

export async function POST(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  if (!hasS3Config()) {
    return NextResponse.json(
      { ok: false, error: "S3 storage is not configured." },
      { status: 503 },
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const folder = String(formData.get("folder") ?? "products");

  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "No file provided." }, { status: 400 });
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { ok: false, error: "Files must be 10MB or smaller." },
      { status: 400 },
    );
  }

  if (!file.type.startsWith("image/")) {
    return NextResponse.json(
      { ok: false, error: "Only image uploads are supported." },
      { status: 400 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const optimized = sharp(buffer, { failOn: "none" })
    .rotate()
    .resize({
      width: MAX_DIMENSION,
      height: MAX_DIMENSION,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({
      lossless: true,
      effort: 4,
    });
  const metadata = await optimized.metadata();
  const outputBuffer = await optimized.toBuffer();
  const upload = await uploadPublicImage({
    buffer: outputBuffer,
    contentType: "image/webp",
    filename: `${file.name.replace(/\.[^.]+$/, "") || "image"}.webp`,
    folder,
  });

  return NextResponse.json({
    ok: true,
    key: upload.key,
    url: upload.url,
    width: metadata.width,
    height: metadata.height,
  });
}
