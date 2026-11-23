import Link from "next/link";
import { assetPath } from "@/lib/assets";
import { NUMVERIFY_URL, SITE } from "@/lib/site";

/** Phone handset with a question mark: the tool's mark. */
export function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" className="shrink-0">
      <path
        d="M6.6 3.5 8.7 3a1 1 0 0 1 1.1.6l1.1 2.7a1 1 0 0 1-.3 1.2L9.2 8.6a10.5 10.5 0 0 0 5.2 5.2l1.1-1.4a1 1 0 0 1 1.2-.3l2.7 1.1a1 1 0 0 1 .6 1.1l-.5 2.1a1.8 1.8 0 0 1-1.8 1.4A13.2 13.2 0 0 1 4.6 5.3a1.8 1.8 0 0 1 2-1.8Z"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path d="M15.2 3.6a2.2 2.2 0 1 1 3 2.1c-.5.2-.8.6-.8 1.1v.4" strokeWidth={1.6} strokeLinecap="round" />
      <circle cx="17.4" cy="9.4" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-bg-elev/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 text-fg">
          <span className="text-accent">
            <Logo />
          </span>
          <span className="font-semibold tracking-tight">{SITE.name}</span>
          <span className="hidden text-xs text-fg-dim sm:inline">by</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetPath("/brand/apilayer-logo.png")} alt="APILayer" className="hidden h-4 w-auto sm:block" />
        </Link>
        <nav className="flex items-center gap-5 text-sm text-fg-muted">
          <Link href="/" className="hover:text-fg">
            Number lookup
          </Link>
          <Link href="/country-code" className="hover:text-fg">
            Country codes
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-fg-dim sm:flex-row sm:items-center sm:justify-between">
        <p>
          {SITE.name} is a free tool from{" "}
          <a href="https://apilayer.com/" className="text-fg-muted underline-offset-2 hover:underline">
            APILayer
          </a>
          . Lookups are powered by the{" "}
          <a href={NUMVERIFY_URL} className="text-fg-muted underline-offset-2 hover:underline">
            numverify API
          </a>
          .
        </p>
        <nav className="flex gap-4">
          <Link href="/" className="hover:text-fg">
            Number lookup
          </Link>
          <Link href="/country-code" className="hover:text-fg">
            Country codes
          </Link>
        </nav>
      </div>
    </footer>
  );
}

/** Full-width numverify banner, same layout as the other APILayer devtools. */
export function HeroBanner() {
  return (
    <a
      href={NUMVERIFY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block h-44 w-full select-none overflow-hidden border-b border-[#3da07b]/30 bg-[#08140f] transition hover:border-[#3da07b]/60"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d2a1f] via-[#08140f] to-[#0052CC]/30" />
      <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#3da07b]/15 blur-3xl" />
      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetPath("/brand/numverify-white.png")} alt="numverify" className="h-4 w-auto" />
          <span className="h-4 w-px bg-white/25" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetPath("/brand/apilayer-footer.svg")} alt="APILayer" className="h-4 w-auto" />
        </div>
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#7fd6b2]">Phone validation API</p>
          <p className="text-xl font-extrabold leading-tight tracking-tight text-white md:text-2xl">
            Validate any phone number
            <br />
            in 232 countries.
          </p>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0052CC] px-3.5 py-2 text-xs font-bold text-white transition group-hover:bg-[#0066FF]">
            Get Your API Key
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
          <span className="text-[10px] text-white/55">numverify, powered by APILayer</span>
        </div>
      </div>
    </a>
  );
}

/** Small floating pill at the bottom of every page. */
export function AttributionBanner() {
  return (
    <a
      href={NUMVERIFY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-4 left-1/2 z-40 block h-[42px] w-[420px] max-w-[calc(100vw-2rem)] -translate-x-1/2 select-none overflow-hidden rounded-lg border border-[#3da07b]/40 transition hover:border-[#3da07b]/80"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d2a1f] via-[#08140f] to-[#0052CC]/40" />
      <div className="relative z-10 flex h-full items-center justify-between gap-2 px-3">
        <div className="flex shrink-0 items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetPath("/brand/numverify-white.png")} alt="numverify" className="h-3.5 w-auto" />
          <span className="h-3 w-px bg-white/25" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetPath("/brand/apilayer-footer.svg")} alt="APILayer" className="h-3.5 w-auto" />
        </div>
        <span className="hidden truncate text-[11px] text-white/70 sm:block">Phone validation API</span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded bg-[#0052CC] px-2.5 py-1 text-[11px] font-bold text-white group-hover:bg-[#0066FF]">
          Get API Key →
        </span>
      </div>
    </a>
  );
}
