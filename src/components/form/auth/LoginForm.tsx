"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const inputClassName =
  "flex h-10 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 shadow-sm outline-none placeholder:text-zinc-500 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:opacity-60";

type LoginResponse = {
  message?: string;
};

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onHandleSubmitted(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.get("username"),
          password: formData.get("password"),
        }),
      });

      const result = (await response.json()) as LoginResponse;
      if (!response.ok) {
        setError(result.message ?? "Unable to log in. Please try again.");
        return;
      }

      const requestedDestination = new URLSearchParams(window.location.search).get("next");
      const destination = requestedDestination
        ? new URL(requestedDestination, window.location.origin)
        : null;
      const safeDestination =
        destination?.origin === window.location.origin
          ? `${destination.pathname}${destination.search}${destination.hash}`
          : "/groupofproducts";

      router.replace(safeDestination);
      router.refresh();
    } catch {
      setError("Could not reach the login service. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <header className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">Welcome back</h1>
        <p className="text-sm text-zinc-600">Log in with your account details.</p>
      </header>

      <form className="space-y-4" onSubmit={onHandleSubmitted}>
        <div className="space-y-2">
          <label htmlFor="username" className="text-sm font-medium text-zinc-950">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            required
            className={inputClassName}
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-zinc-950">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={inputClassName}
            disabled={isSubmitting}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-10 w-full items-center justify-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white shadow transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? "Logging in…" : "Log in"}
        </button>

        {error ? (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        ) : null}
      </form>

      <p className="mt-5 text-sm text-zinc-600">
        Need an account?{" "}
        <Link href="/register" className="font-medium text-zinc-950 underline underline-offset-4">
          Register
        </Link>
      </p>

      <p className="mt-5 rounded-md bg-zinc-50 p-3 text-xs leading-5 text-zinc-600">
        Demo credentials: username <strong>emilys</strong>, password <strong>emilyspass</strong>.
      </p>
    </section>
  );
}
