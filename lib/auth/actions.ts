'use server'

import { redirect } from "next/navigation";
import { createHash, timingSafeEqual } from "node:crypto";
import { createAdminSession, deleteAdminSession } from "@/lib/auth/session";
import { env } from "@/lib/env";

export type AdminLoginState = {
  error?: string;
};

function stableHash(value: string) {
  return createHash("sha256").update(value).digest();
}

function safeEqual(left: string, right: string) {
  const leftHash = stableHash(left);
  const rightHash = stableHash(right);

  return timingSafeEqual(leftHash, rightHash);
}

export async function loginAdminAction(
  _prevState: AdminLoginState | undefined,
  formData: FormData,
): Promise<AdminLoginState | void> {
  if (!env.adminEmail || !env.adminPassword || !env.sessionSecret) {
    return {
      error: "Admin authentication is not configured.",
    };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return {
      error: "Email and password are required.",
    };
  }

  if (!safeEqual(email, env.adminEmail.toLowerCase()) || !safeEqual(password, env.adminPassword)) {
    return {
      error: "Invalid admin credentials.",
    };
  }

  await createAdminSession(email);
  redirect("/admin");
}

export async function logoutAdminAction() {
  await deleteAdminSession();
  redirect("/admin/login");
}
