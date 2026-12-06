"use client";

import { useState } from "react";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

export function BuyerLoginForm({ errorCode }: { errorCode?: string | null }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");
  const [message, setMessage] = useState<string | null>(null);

  const errorHint =
    errorCode === "link"
      ? "That sign-in link expired or was already used. Request a new one below."
      : errorCode === "unavailable"
        ? "Sign-in is temporarily unavailable. Try again later."
        : null;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    setMessage(null);
    try {
      const res = await fetch("/api/auth/magic-link/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      setStatus("sent");
      setMessage(
        data.message ??
          "If that address has UniPrep2Go purchases, we sent a one-time sign-in link.",
      );
    } catch {
      setStatus("idle");
      setMessage("Network error. Try again.");
    }
  };

  return (
    <form className="mx-auto max-w-md space-y-4" onSubmit={(e) => void submit(e)}>
      {errorHint ? (
        <p className="text-sm text-[#7a2e2e]" role="alert">
          {errorHint}
        </p>
      ) : null}
      <label className="block space-y-2">
        <span className="text-sm font-medium text-[#18140f]">Email used at checkout</span>
        <input
          autoComplete="email"
          className="w-full rounded-lg border border-[#18140f]/20 bg-white px-3 py-2.5 text-sm text-[#18140f]"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
          required
          type="email"
          value={email}
        />
      </label>
      <button className={btnPrimary} disabled={status === "loading"} type="submit">
        {status === "loading" ? "Sending…" : "Email me a sign-in link"}
      </button>
      {message ? (
        <p className="text-sm leading-6 text-[#4f493e]" role="status">
          {message}
        </p>
      ) : (
        <p className="text-xs leading-5 text-[#6d6252]">
          We never confirm whether an address has purchases. The link expires in 15 minutes and works once.
        </p>
      )}
      <a className={btnSecondary} href="/">
        Back to home
      </a>
    </form>
  );
}