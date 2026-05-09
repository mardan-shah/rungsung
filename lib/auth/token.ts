import { createHmac, timingSafeEqual } from "node:crypto";
import { env } from "@/lib/env";

const SESSION_COOKIE_NAME = "rungsang-admin-session";
const SESSION_DURATION_MS = 30 * 60 * 1000;

export type AdminSessionPayload = {
  role: "admin";
  email: string;
  expiresAt: number;
  lastActiveAt: number;
};

function toBase64Url(value: string) {
  return Buffer.from(value, "utf8").toString("base64url");
}

function fromBase64Url(value: string) {
  return Buffer.from(value, "base64url").toString("utf8");
}

function signValue(value: string) {
  if (!env.sessionSecret) {
    throw new Error("Missing required environment variable: SESSION_SECRET");
  }

  return createHmac("sha256", env.sessionSecret).update(value).digest("base64url");
}

export function encodeSession(payload: AdminSessionPayload) {
  const data = toBase64Url(JSON.stringify(payload));
  const signature = signValue(data);

  return `${data}.${signature}`;
}

export function decodeSession(token: string | undefined) {
  if (!token) {
    return null;
  }

  const [data, signature] = token.split(".");

  if (!data || !signature) {
    return null;
  }

  const expectedSignature = signValue(data);
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (
    actualBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(actualBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(fromBase64Url(data)) as AdminSessionPayload;

    if (
      parsed.role !== "admin" ||
      typeof parsed.email !== "string" ||
      typeof parsed.expiresAt !== "number" ||
      typeof parsed.lastActiveAt !== "number"
    ) {
      return null;
    }

    if (parsed.expiresAt <= Date.now()) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function createAdminSessionPayload(email: string): AdminSessionPayload {
  return {
    role: "admin",
    email,
    expiresAt: Date.now() + SESSION_DURATION_MS,
    lastActiveAt: Date.now(),
  };
}

export function createRefreshedSessionToken(session: AdminSessionPayload) {
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  const nextSession: AdminSessionPayload = {
    ...session,
    expiresAt,
    lastActiveAt: Date.now(),
  };

  return {
    token: encodeSession(nextSession),
    expiresAt,
    session: nextSession,
  };
}

export function getAdminSessionCookieName() {
  return SESSION_COOKIE_NAME;
}

export function getAdminSessionCookieOptions(expiresAt: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    expires: new Date(expiresAt),
  };
}
