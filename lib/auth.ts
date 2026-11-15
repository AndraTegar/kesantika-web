import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "kesantika_session";
const SECRET_KEY =
  process.env.CSRF_SECRET_KEY ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  "kesantika-unnes-secret-key-2026";

// Durasi timeout tidak aktif: 15 Menit
export const IDLE_TIMEOUT_SECONDS = 15 * 60; // 900 detik
export const IDLE_TIMEOUT_MS = IDLE_TIMEOUT_SECONDS * 1000; // 900.000 ms

export interface SessionPayload {
  sid: string; // ID Sesi unik
  csrf: string; // Token CSRF unik khusus sesi ini
  auth: boolean; // Status login
  exp: number; // Waktu kedaluwarsa sesi (timestamp ms)
}

function signToken(payload: SessionPayload): string {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SECRET_KEY)
    .update(data)
    .digest("base64url");
  return `${data}.${signature}`;
}

function verifyToken(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [data, signature] = parts;
  const expectedSig = crypto
    .createHmac("sha256", SECRET_KEY)
    .update(data)
    .digest("base64url");

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);

  if (
    sigBuf.length !== expBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expBuf)
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(data, "base64url").toString("utf-8")
    ) as SessionPayload;

    // Jika melewati 15 menit, sesi otomatis hangus
    if (Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const rawCookie = cookieStore.get(COOKIE_NAME)?.value;
  if (!rawCookie) return null;
  return verifyToken(rawCookie);
}

// Membuat sesi baru (Masa aktif 15 menit)
export async function createNewSession(
  isAuthenticated: boolean
): Promise<SessionPayload> {
  const payload: SessionPayload = {
    sid: crypto.randomUUID(),
    csrf: crypto.randomBytes(32).toString("hex"),
    auth: isAuthenticated,
    exp: Date.now() + IDLE_TIMEOUT_MS,
  };

  const signed = signToken(payload);
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, signed, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: IDLE_TIMEOUT_SECONDS,
  });

  return payload;
}

// Memperpanjang masa aktif sesi 15 menit ke depan saat admin masih aktif
export async function touchSession(
  currentSession: SessionPayload
): Promise<SessionPayload> {
  const updated: SessionPayload = {
    ...currentSession,
    exp: Date.now() + IDLE_TIMEOUT_MS,
  };

  const signed = signToken(updated);
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, signed, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: IDLE_TIMEOUT_SECONDS,
  });

  return updated;
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export function validateCsrfToken(
  session: SessionPayload | null,
  headerToken: string | null
): boolean {
  if (!session || !headerToken) return false;
  const sessionBuf = Buffer.from(session.csrf);
  const headerBuf = Buffer.from(headerToken);

  if (sessionBuf.length !== headerBuf.length) return false;
  return crypto.timingSafeEqual(sessionBuf, headerBuf);
}