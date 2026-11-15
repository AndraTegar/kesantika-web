import { NextRequest, NextResponse } from "next/server";
import {
  getSession,
  createNewSession,
  touchSession,
  clearSession,
  validateCsrfToken,
  IDLE_TIMEOUT_SECONDS,
} from "@/lib/auth";

// GET: Ambil status sesi & token CSRF unik
export async function GET() {
  let session = await getSession();

  if (!session) {
    session = await createNewSession(false);
  } else if (session.auth) {
    // Perpanjang masa aktif 15 menit saat halaman admin dimuat
    session = await touchSession(session);
  }

  return NextResponse.json({
    authenticated: session.auth,
    sessionId: session.sid.slice(0, 8),
    csrfToken: session.csrf,
    idleTimeoutSeconds: IDLE_TIMEOUT_SECONDS,
  });
}

// POST: Login via AJAX + Rotasi Token CSRF Baru
export async function POST(req: NextRequest) {
  const session = await getSession();
  const csrfHeader = req.headers.get("x-csrf-token");

  if (!validateCsrfToken(session, csrfHeader)) {
    return NextResponse.json(
      {
        success: false,
        message: "Token CSRF tidak valid atau sesi kedaluwarsa. Muat ulang halaman.",
      },
      { status: 403 }
    );
  }

  const body = await req.json();
  const usernameInput = (body.username || "").trim();
  const passwordInput = body.password || "";

  const VALID_USERNAME = process.env.ADMIN_USERNAME || "admin";
  const VALID_PASSWORD = process.env.ADMIN_PASSWORD || "kesantika123";

  if (usernameInput !== VALID_USERNAME || passwordInput !== VALID_PASSWORD) {
    return NextResponse.json(
      {
        success: false,
        message: "Username atau Password Admin salah!",
      },
      { status: 401 }
    );
  }

  const newAuthSession = await createNewSession(true);

  return NextResponse.json({
    success: true,
    message: "Login berhasil! Mengalihkan ke cPanel Admin...",
    sessionId: newAuthSession.sid.slice(0, 8),
    csrfToken: newAuthSession.csrf,
  });
}

// PATCH: Heartbeat AJAX untuk memperpanjang sesi 15 menit jika admin sedang aktif
export async function PATCH(req: NextRequest) {
  const session = await getSession();
  const csrfHeader = req.headers.get("x-csrf-token");

  if (!session || !session.auth || !validateCsrfToken(session, csrfHeader)) {
    return NextResponse.json(
      { authenticated: false, message: "Sesi telah berakhir." },
      { status: 401 }
    );
  }

  const refreshed = await touchSession(session);
  return NextResponse.json({
    authenticated: true,
    expiresAt: refreshed.exp,
  });
}

// DELETE: Logout via AJAX
export async function DELETE(req: NextRequest) {
  const session = await getSession();
  const csrfHeader = req.headers.get("x-csrf-token");

  if (session && validateCsrfToken(session, csrfHeader)) {
    await clearSession();
  } else {
    await clearSession();
  }

  return NextResponse.json({
    success: true,
    message: "Berhasil keluar dari sesi Admin.",
  });
}