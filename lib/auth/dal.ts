import { cache } from "react";
import { verifyAdminSession } from "@/lib/auth/session";

export const requireAdminSession = cache(async () => {
  const session = await verifyAdminSession();

  return {
    isAdmin: true,
    email: session.email,
    role: session.role,
  } as const;
});
