"use client";

import { useActionState } from "react";
import { LoaderCircle, LockKeyhole } from "lucide-react";
import { loginAdminAction, type AdminLoginState } from "@/lib/auth/actions";

const initialState: AdminLoginState = {};

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(loginAdminAction, initialState);

  return (
    <form action={action} className="space-y-6">
      <div className="space-y-2">
        <label className="text-xs uppercase tracking-[0.18em] text-ink-muted" htmlFor="email">
          Admin Email
        </label>
        <input
          required
          className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3 text-sm text-ink"
          id="email"
          name="email"
          type="email"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs uppercase tracking-[0.18em] text-ink-muted" htmlFor="password">
          Password
        </label>
        <input
          required
          className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3 text-sm text-ink"
          id="password"
          name="password"
          type="password"
        />
      </div>

      {state?.error ? (
        <div className="rounded-[0.35rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      ) : null}

      <button
        className="inline-flex w-full items-center justify-center gap-2 rounded-[0.25rem] bg-brand px-5 py-3 text-sm text-white"
        disabled={pending}
        type="submit"
      >
        {pending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <LockKeyhole className="h-4 w-4" strokeWidth={1.8} />}
        Sign In
      </button>
    </form>
  );
}
