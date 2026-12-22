"use client";

import { Alert02Icon, CheckmarkCircle02Icon, Loading03Icon, ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useId, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "error"; message: string } | { kind: "done" };

const fieldClass =
  "h-12 w-full rounded-2xl border border-border bg-background px-4 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:opacity-60";

/** Deletes a listener or creator account with its email and current password. */
export function DeleteAccountForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const sending = status.kind === "sending";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending || !confirmed) return;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(`${siteConfig.apiUrl}/user/delete-account-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      if (res.ok) {
        setPassword("");
        setStatus({ kind: "done" });
        return;
      }
      const body = await res.json().catch(() => null);
      const message =
        res.status === 429
          ? "Too many attempts. Please wait 15 minutes and try again."
          : res.status === 403 || res.status === 400
            ? "The email or password is incorrect."
            : (body?.message as string | undefined) || "Something went wrong. Please try again.";
      setStatus({ kind: "error", message });
    } catch {
      setStatus({ kind: "error", message: "Couldn't reach Preach Radio. Check your connection and try again." });
    }
  }

  if (status.kind === "done") {
    return (
      <div role="status" className="rounded-3xl border border-border bg-card p-8 text-center">
        <HugeiconsIcon icon={CheckmarkCircle02Icon} className="mx-auto size-10 text-primary" />
        <h2 className="mt-4 font-heading text-3xl font-semibold">Your account has been deleted</h2>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-muted-foreground">
          Your profile and your data have been removed from Preach Radio. You can uninstall the app. Thank you for listening with us.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-8">
      <div className="space-y-2">
        <label htmlFor={`${id}-email`} className="text-sm font-medium">
          Email
        </label>
        <input
          id={`${id}-email`}
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={sending}
          className={fieldClass}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor={`${id}-password`} className="text-sm font-medium">
          Current password
        </label>
        <div className="relative">
          <input
            id={`${id}-password`}
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={sending}
            className={cn(fieldClass, "pr-12")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
          >
            <HugeiconsIcon icon={showPassword ? ViewOffSlashIcon : ViewIcon} className="size-5" />
          </button>
        </div>
        <p className="text-xs text-muted-foreground">
          Forgot it? Reset your password in the app (Login → Forgot password), then come back here.
        </p>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-muted/50 p-4 text-sm leading-relaxed">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          disabled={sending}
          className="mt-0.5 size-4 shrink-0 accent-[var(--destructive)]"
        />
        <span>I understand that my account and all of my data will be deleted permanently and can&apos;t be recovered.</span>
      </label>

      {status.kind === "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-2xl bg-destructive/10 p-4 text-sm text-destructive">
          <HugeiconsIcon icon={Alert02Icon} className="mt-0.5 size-4 shrink-0" />
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={!confirmed || sending || !email.trim() || !password}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-destructive font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {sending && <HugeiconsIcon icon={Loading03Icon} className="size-5 animate-spin" />}
        {sending ? "Deleting…" : "Delete my account"}
      </button>
    </form>
  );
}
