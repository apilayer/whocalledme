"use client";

import { useState, useSyncExternalStore, useTransition } from "react";
import { useRouter } from "next/navigation";
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import { Search } from "lucide-react";

const noSubscribe = () => () => {};

export interface CountryOption {
  iso: string;
  name: string;
  dialCode: string;
}

/**
 * Parses the number locally first (libphonenumber), so typos and impossible numbers are
 * rejected without spending a numverify request. Only a plausible number in E.164 form
 * is sent on, as a /number/<digits> page.
 */
export function LookupForm({
  countries,
  defaultCountry,
  initialValue = "",
  autoFocus = false,
}: {
  countries: CountryOption[];
  defaultCountry?: string;
  initialValue?: string;
  autoFocus?: boolean;
}) {
  const router = useRouter();
  const [value, setValue] = useState(initialValue);
  const [picked, setPicked] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // The button shows "Checking…" only while the navigation is in flight; a transition
  // ends on success or failure, so the form can never get stuck.
  const [busy, startTransition] = useTransition();

  // Guess the visitor's country from their browser language (en-GB -> GB) for numbers
  // typed without a +country code. Nothing leaves the browser. The server snapshot is ""
  // so the first client render matches the server HTML.
  const region = useSyncExternalStore(
    noSubscribe,
    () => navigator.language?.split("-")[1]?.toUpperCase() ?? "",
    () => "",
  );
  const country = picked ?? defaultCountry ?? (countries.some((c) => c.iso === region) ? region : "US");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const raw = value.trim();
    if (!raw) return setError("Enter a phone number, e.g. +1 415 858 6273.");
    const parsed = parsePhoneNumberFromString(raw.replace(/^00/, "+"), country as CountryCode);
    if (!parsed || !parsed.isPossible()) {
      return setError(
        raw.startsWith("+") || raw.startsWith("00")
          ? "That doesn't look like a complete phone number. Check the digits and the country code."
          : "That doesn't look like a complete number. Add the country code (like +44) or pick the right country.",
      );
    }
    startTransition(() => router.push(`/number/${parsed.number.slice(1)}`));
  }

  return (
    <form onSubmit={submit} className="w-full" noValidate>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="country">
          Country for numbers without a + code
        </label>
        <select
          id="country"
          value={country}
          onChange={(e) => setPicked(e.target.value)}
          className="h-12 rounded-lg border border-border bg-bg-elev px-3 text-sm text-fg sm:w-56"
        >
          {countries.map((c) => (
            <option key={c.iso} value={c.iso}>
              {c.name} ({c.dialCode})
            </option>
          ))}
        </select>
        <div className="relative flex-1">
          <label className="sr-only" htmlFor="number">
            Phone number
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-dim" aria-hidden />
          <input
            id="number"
            type="tel"
            inputMode="tel"
            autoComplete="off"
            autoFocus={autoFocus}
            placeholder="+1 415 858 6273"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="code h-12 w-full rounded-lg border border-border bg-bg-elev pl-10 pr-3 text-base text-fg outline-none transition focus:border-accent"
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="h-12 rounded-lg bg-accent px-6 text-sm font-semibold text-white transition hover:bg-accent-dim disabled:opacity-60"
        >
          {busy ? "Checking…" : "Look up"}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </form>
  );
}
