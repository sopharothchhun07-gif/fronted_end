"use client";

import { useState, type FormEvent } from "react";

const inputClassName =
  "flex h-10 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 shadow-sm outline-none placeholder:text-zinc-500 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2";

export default function RegisterForm() {
  const [message, setMessage] = useState("");
  const [messageIsError, setMessageIsError] = useState(false);

  function onHandleSubmitted(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (password !== confirmPassword) {
      setMessageIsError(true);
      setMessage("Passwords do not match.");
      return;
    }

    setMessageIsError(false);
    setMessage("Your details are valid. Account creation is not connected yet.");
  }
  return (
    <section className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <header className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Create an account
        </h1>
        <p className="text-sm text-zinc-600">
          Enter your details below to register your account.
        </p>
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
            placeholder="johndoe"
            minLength={3}
            required
            className={inputClassName}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="phoneNumber" className="text-sm font-medium text-zinc-950">
            Phone number
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            required
            className={inputClassName}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-zinc-950">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="m@example.com"
            required
            className={inputClassName}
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
            autoComplete="new-password"
            minLength={8}
            required
            className={inputClassName}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="text-sm font-medium text-zinc-950">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            className={inputClassName}
          />
        </div>

        <button
          type="submit"
          className="inline-flex h-10 w-full items-center justify-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white shadow transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
        >
          Register
        </button>

        {message ? (
          <p
            role={messageIsError ? "alert" : "status"}
            className={`text-sm ${messageIsError ? "text-red-700" : "text-zinc-600"}`}
          >
            {message}
          </p>
        ) : null}
      </form>
    </section>
  );
}
