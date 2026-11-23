import { NextRequest, NextResponse } from "next/server";
import { getSession, validateCsrfToken } from "@/lib/auth";

const MAX_FILE_SIZE = 500 * 1024; // 500 KB
const IMAGEKIT_UPLOAD_URL = "https://upload.imagekit.io/api/v1/files/upload";

export async function POST(req: NextRequest) {
  try {
    // 1. Validasi Sesi & CSRF
    const session = await getSession();
    if (!session || !session.auth) {
      return NextResponse.json(
        { error: "Sesi berakhir. Silakan login kembali." },
        { status: 401 },
      );
    }

    const csrfToken = req.headers.get("x-csrf-token") || "";
    if (!validateCsrfToken(session, csrfToken)) {
      return NextResponse.json(
        { error: "Token CSRF tidak valid." },
        { status: 403 },
      );
    }

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) {
      return NextResponse.json(
        { error: "IMAGEKIT_PRIVATE_KEY belum dikonfigurasi di server." },
        { status: 500 },
      );
    }

    // 2. Ambil file dari FormData
    const formData = await req.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") || "umum");
    const folder =
      folderRaw.replace(/[^a-zA-Z0-9_-]/g, "").toLowerCase() || "umum";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File foto tidak ditemukan." },
        { status: 400 },
      );
    }

    // 3. Validasi Ekstensi (.jpg) & Tipe MIME
    const isJpgExt = file.name.toLowerCase().endsWith(".jpg");
    const isJpegMime = file.type === "image/jpeg";
    if (!isJpgExt || !isJpegMime) {
      return NextResponse.json(
        { error: "Format tidak didukung. Hanya file .jpg yang diperbolehkan." },
        { status: 400 },
      );
    }

    // 4. Validasi Ukuran Maksimal 500 KB
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Ukuran file melebihi batas maksimal 500 KB." },
        { status: 400 },
      );
    }

    // 5. Validasi Magic Bytes JPEG (FF D8 FF)
    const arrayBuffer = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    const isValidJpegSignature =
      bytes.length >= 3 &&
      bytes[0] === 0xff &&
      bytes[1] === 0xd8 &&
      bytes[2] === 0xff;

    if (!isValidJpegSignature) {
      return NextResponse.json(
        { error: "File bukan gambar JPG yang valid." },
        { status: 400 },
      );
    }

    // 6. Siapkan payload untuk ImageKit Upload API
    const cleanBaseName = file.name
      .replace(/\.jpg$/i, "")
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .slice(0, 40);

    const ikFormData = new FormData();
    ikFormData.append("file", Buffer.from(bytes).toString("base64"));
    ikFormData.append("fileName", `${Date.now()}-${cleanBaseName}.jpg`);
    ikFormData.append("folder", `/kesantika/fungsionaris/${folder}`);
    ikFormData.append("useUniqueFileName", "true");

    const authHeader = Buffer.from(`${privateKey}:`).toString("base64");

    const ikRes = await fetch(IMAGEKIT_UPLOAD_URL, {
      method: "POST",
      headers: {
        Authorization: `Basic ${authHeader}`,
      },
      body: ikFormData,
    });

    const ikData = await ikRes.json();

    if (!ikRes.ok || !ikData.url) {
      return NextResponse.json(
        {
          error:
            "Gagal mengunggah ke ImageKit: " +
            (ikData.message || "Unknown error"),
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      url: ikData.url,
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server saat mengunggah foto." },
      { status: 500 },
    );
  }
}
