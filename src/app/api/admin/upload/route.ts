import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_VIDEO_BYTES = 40 * 1024 * 1024;
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const VIDEO_TYPES = new Set(["video/mp4"]);

export async function POST(req: Request) {
  try {
    await requireAdmin();

    const formData = await req.formData();
    const file = formData.get("file");

    // Next/undici에서 File instanceof 가 깨지는 경우가 있어 Blob 기준으로 판별
    if (!file || typeof file === "string" || !(file instanceof Blob)) {
      return NextResponse.json({ error: "파일이 필요합니다." }, { status: 400 });
    }

    const originalName = file instanceof File ? file.name : "";
    const kindRaw = formData.get("kind");
    const wantVideo = kindRaw === "video" || /\.mp4$/i.test(originalName) || file.type === "video/mp4";

    if (wantVideo) {
      const mime =
        VIDEO_TYPES.has(file.type) || /\.mp4$/i.test(originalName) ? "video/mp4" : file.type;
      if (!VIDEO_TYPES.has(mime)) {
        return NextResponse.json({ error: "mp4만 업로드할 수 있습니다." }, { status: 400 });
      }
      if (file.size > MAX_VIDEO_BYTES) {
        return NextResponse.json({ error: "영상은 40MB 이하여야 합니다." }, { status: 400 });
      }

      const folderRaw = formData.get("folder");
      const folder =
        typeof folderRaw === "string" && folderRaw === "pizza" ? "pizza" : "pizza";
      const savedName = `${Date.now()}-${randomUUID().slice(0, 8)}.mp4`;
      const dir = path.join(process.cwd(), "public", "uploads", folder);
      await mkdir(dir, { recursive: true });
      const buffer = Buffer.from(await file.arrayBuffer());
      await writeFile(path.join(dir, savedName), buffer);
      return NextResponse.json({ url: `/uploads/${folder}/${savedName}` });
    }

    const mimeFromName = originalName.match(/\.png$/i)
      ? "image/png"
      : originalName.match(/\.webp$/i)
        ? "image/webp"
        : originalName.match(/\.gif$/i)
          ? "image/gif"
          : originalName.match(/\.(jpe?g)$/i)
            ? "image/jpeg"
            : "";
    const mime = IMAGE_TYPES.has(file.type) ? file.type : mimeFromName || "image/jpeg";

    if (!IMAGE_TYPES.has(mime)) {
      return NextResponse.json(
        { error: "jpg, png, webp, gif만 업로드할 수 있습니다." },
        { status: 400 },
      );
    }
    if (file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json({ error: "파일은 8MB 이하여야 합니다." }, { status: 400 });
    }

    const ext =
      mime === "image/png"
        ? "png"
        : mime === "image/webp"
          ? "webp"
          : mime === "image/gif"
            ? "gif"
            : "jpg";

    const folderRaw = formData.get("folder");
    const folder =
      typeof folderRaw === "string" && (folderRaw === "banners" || folderRaw === "pizza")
        ? folderRaw
        : "products";

    const savedName = `${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`;
    const dir = path.join(process.cwd(), "public", "uploads", folder);
    await mkdir(dir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(dir, savedName), buffer);

    return NextResponse.json({ url: `/uploads/${folder}/${savedName}` });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "업로드 실패" }, { status: 500 });
  }
}
