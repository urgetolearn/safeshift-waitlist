"use client";

import { useCallback, useState } from "react";

const DISCOMFORT_OPTIONS = [
  "Late night",
  "Unknown areas",
  "Public transport",
  "Cabs/autos",
  "Other",
] as const;

function scrollToWaitlist() {
  document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
}

export function WaitlistLanding() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [discomfort, setDiscomfort] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const errors = (() => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Required";
    if (!email.trim()) e.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = "Invalid email";
    if (!phone.trim()) e.phone = "Required";
    if (!discomfort) e.discomfort = "Please choose one";
    return e;
  })();

  const onSubmit = useCallback(
    async (ev: React.FormEvent) => {
      ev.preventDefault();
      setTouched(true);
      setServerError(null);
      if (!name.trim() || !email.trim() || !phone.trim() || !discomfort) return;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;

      setSubmitting(true);
      try {
        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            discomfort_situation: discomfort,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setServerError(typeof data.error === "string" ? data.error : "Something went wrong.");
          return;
        }
        setSuccess(true);
      } catch {
        setServerError("Something went wrong. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
    [name, email, phone, discomfort]
  );

  return (
    <div className="min-h-full flex flex-col bg-[var(--page-bg)] text-[var(--text)]">
      <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--page-bg)]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <span className="text-base font-semibold tracking-tight text-[var(--text)]">
            SafeShift
          </span>
          <button
            type="button"
            onClick={scrollToWaitlist}
            className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[var(--accent-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            Join Waitlist
          </button>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="mx-auto flex w-full max-w-2xl flex-col items-center px-5 pb-16 pt-14 text-center sm:px-8 sm:pb-20 sm:pt-20">
          <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-[var(--text)] sm:text-4xl sm:leading-tight">
            Feel a little safer every time you step out
          </h1>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            A simple companion for your everyday travel — not just emergencies.
          </p>
          <button
            type="button"
            onClick={scrollToWaitlist}
            className="mt-10 rounded-full bg-[var(--accent)] px-8 py-3.5 text-base font-medium text-white shadow-sm transition hover:bg-[var(--accent-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            Join Early Access
          </button>
          <p className="mt-8 max-w-sm text-pretty text-sm leading-relaxed text-[var(--text-soft)]">
            Built for those moments when nothing is wrong, but something doesn’t feel right.
          </p>
        </section>

        <div className="mx-auto w-full max-w-md px-8" aria-hidden>
          <div className="h-px bg-[var(--divider)]" />
        </div>

        <section
          id="waitlist"
          className="mx-auto w-full max-w-md scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-sm sm:p-8">
            {!success ? (
              <>
                <h2 className="text-center text-xl font-semibold tracking-tight text-[var(--text)]">
                  Get early access
                </h2>
                <form className="mt-8 space-y-5" onSubmit={onSubmit} noValidate>
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onBlur={() => setTouched(true)}
                      className="w-full rounded-xl border border-[var(--input-border)] bg-white px-4 py-3 text-[var(--text)] outline-none transition placeholder:text-[var(--text-soft)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-ring)]"
                      placeholder="Your name"
                      aria-invalid={touched && !!errors.name}
                      aria-describedby={touched && errors.name ? "name-error" : undefined}
                    />
                    {touched && errors.name && (
                      <p id="name-error" className="mt-1.5 text-sm text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => setTouched(true)}
                      className="w-full rounded-xl border border-[var(--input-border)] bg-white px-4 py-3 text-[var(--text)] outline-none transition placeholder:text-[var(--text-soft)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-ring)]"
                      placeholder="you@example.com"
                      aria-invalid={touched && !!errors.email}
                      aria-describedby={touched && errors.email ? "email-error" : undefined}
                    />
                    {touched && errors.email && (
                      <p id="email-error" className="mt-1.5 text-sm text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                      Phone number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      onBlur={() => setTouched(true)}
                      className="w-full rounded-xl border border-[var(--input-border)] bg-white px-4 py-3 text-[var(--text)] outline-none transition placeholder:text-[var(--text-soft)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-ring)]"
                      placeholder="Your phone number"
                      aria-invalid={touched && !!errors.phone}
                      aria-describedby={touched && errors.phone ? "phone-error" : undefined}
                    />
                    {touched && errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-sm text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="discomfort" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                      When do you feel most uncomfortable while traveling?
                    </label>
                    <select
                      id="discomfort"
                      name="discomfort"
                      value={discomfort}
                      onChange={(e) => setDiscomfort(e.target.value)}
                      onBlur={() => setTouched(true)}
                      className="w-full rounded-xl border border-[var(--input-border)] bg-white px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-ring)]"
                      aria-invalid={touched && !!errors.discomfort}
                      aria-describedby={touched && errors.discomfort ? "discomfort-error" : undefined}
                    >
                      <option value="">Select an option</option>
                      {DISCOMFORT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {touched && errors.discomfort && (
                      <p id="discomfort-error" className="mt-1.5 text-sm text-red-600">
                        {errors.discomfort}
                      </p>
                    )}
                  </div>
                  {serverError && (
                    <p className="text-center text-sm text-red-600" role="alert">
                      {serverError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-[var(--accent)] py-3.5 text-base font-medium text-white shadow-sm transition hover:bg-[var(--accent-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Joining…" : "Join Waitlist"}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-4 text-center">
                <p className="text-xl font-semibold text-[var(--text)]">You&apos;re on the list.</p>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                  We&apos;ll reach out soon.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
