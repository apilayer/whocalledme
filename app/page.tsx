import Link from "next/link";
import { Globe2, Radio, ShieldAlert, SignalHigh } from "lucide-react";
import { HeroBanner } from "@/components/Brand";
import { LookupForm } from "@/components/LookupForm";
import { Faq, JsonLd, faqJsonLd } from "@/components/Faq";
import { RiskBadge } from "@/components/RiskBadge";
import { POPULAR_ISOS, countryByIso, countryOptions, flagUrl } from "@/lib/countries";
import { HOME_FAQ, SCAM_SIGNS } from "@/lib/content";
import { LINE_TYPES } from "@/lib/line-types";
import { SITE, SITE_URL } from "@/lib/site";

const FACTS = [
  { icon: Globe2, title: "Country and region", body: "Which country the number belongs to, and the city or region when the numbering plan records one." },
  { icon: Radio, title: "Carrier", body: "The network the number range was allocated to, such as AT&T, Vodafone or MTN." },
  { icon: SignalHigh, title: "Line type", body: "Mobile, landline, toll-free, premium-rate (special services) or satellite." },
  { icon: ShieldAlert, title: "Valid or spoofed", body: "Whether the number exists in any allocated range. Invalid numbers usually mean a faked caller ID." },
];

const APP_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE.name,
  url: SITE_URL,
  description: SITE.description,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@type": "Organization", name: "APILayer", url: "https://apilayer.com/" },
};

export default function Home() {
  const popular = POPULAR_ISOS.map(countryByIso).filter((c) => c !== undefined);
  return (
    <>
      <JsonLd data={APP_JSON_LD} />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />
      <HeroBanner />

      <section className="mx-auto max-w-3xl px-6 pb-12 pt-14 text-center">
        <p className="label mb-3 text-xs font-semibold uppercase text-accent">Free phone number lookup</p>
        <h1 className="text-4xl font-bold tracking-tight text-fg md:text-5xl">Who called me?</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-fg-muted">
          Look up any phone number to see where it&apos;s from, what kind of line it is, and whether it&apos;s safe to call back.
        </p>
        <div className="mt-8 text-left">
          <LookupForm countries={countryOptions()} autoFocus />
        </div>
        <p className="mt-3 text-xs text-fg-dim">No sign-up. Works for numbers in 232 countries and territories.</p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">What a lookup tells you</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-xl border border-border bg-bg-elev p-5">
              <Icon className="mb-3 h-5 w-5 text-accent" aria-hidden />
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-fg-muted">
          What it can&apos;t tell you: the owner&apos;s name, whether the number is in use today, or whether other people have reported it.
          Those need data that numbering plans don&apos;t contain, and we won&apos;t guess.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="text-2xl font-semibold tracking-tight">Is it safe to call back? It depends on the line type</h2>
        <p className="mt-2 max-w-3xl text-fg-muted">
          The type of line decides what a callback costs you. Missed-call scams rely on people calling back numbers that charge by the minute.
        </p>
        <div className="mt-6 overflow-hidden rounded-xl border border-border bg-bg-elev">
          <table className="w-full text-left text-sm">
            <thead className="bg-bg-elev-2 text-fg-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">Line type</th>
                <th className="px-4 py-3 font-semibold">Calling back</th>
                <th className="hidden px-4 py-3 font-semibold md:table-cell">What it means</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {Object.values(LINE_TYPES).map((t) => (
                <tr key={t.id} className="align-top">
                  <td className="px-4 py-3 font-semibold">{t.label}</td>
                  <td className="px-4 py-3">
                    <RiskBadge risk={t.risk} />
                    <p className="mt-1.5 text-fg-muted">{t.callBack}</p>
                  </td>
                  <td className="hidden px-4 py-3 text-fg-muted md:table-cell">{t.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">How to spot a missed-call scam</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {SCAM_SIGNS.map((s) => (
            <div key={s.title} className="rounded-xl border border-border bg-bg-elev p-5">
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">Got a call from one of these country codes?</h2>
          <Link href="/country-code" className="shrink-0 text-sm font-semibold text-accent hover:underline">
            All 232 country codes →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {popular.map((c) => (
            <Link
              key={c.iso}
              href={`/country-code/${c.slug}`}
              className="flex items-center gap-2.5 rounded-lg border border-border bg-bg-elev px-3 py-2.5 text-sm transition hover:border-accent"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={flagUrl(c.iso)} alt="" width={20} height={14} className="h-3.5 w-5 rounded-sm object-cover" loading="lazy" />
              <span className="code font-medium">{c.displayCode}</span>
              <span className="truncate text-fg-muted">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="px-6 py-10">
        <Faq items={HOME_FAQ} />
      </div>
    </>
  );
}
