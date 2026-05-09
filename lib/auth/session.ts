import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createAdminSessionPayload,
  createRefreshedSessionToken,
  decodeSession,
  encodeSession,
  getAdminSessionCookieName,
  getAdminSessionCookieOptions,
} from "@/lib/auth/token";

export type { AdminSessionPayload } from "@/lib/auth/token";

const sessionCookieName = getAdminSessionCookieName();

export async function createAdminSession(email: string) {
  const payload = createAdminSessionPayload(email);
  const cookieStore = await cookies();

  cookieStore.set(
    sessionCookieName,
    encodeSession(payload),
    getAdminSessionCookieOptions(payload.expiresAt),
  );

  return payload;
}

export async function deleteAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookieName);
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;

  return decodeSession(token);
}

export async function verifyAdminSession() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}

export {
  createRefreshedSessionToken,
  getAdminSessionCookieName,
  getAdminSessionCookieOptions,
};
