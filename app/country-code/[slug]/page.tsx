import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq, JsonLd, faqJsonLd, type FaqItem } from "@/components/Faq";
import { LookupForm } from "@/components/LookupForm";
import { allCountries, countriesSharingCode, countryBySlug, countryOptions, flagUrl, type Country } from "@/lib/countries";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return allCountries().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/country-code/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = countryBySlug(slug);
  if (!c) return { title: "Country code not found", robots: { index: false } };
  const area = c.areaCodes.join(" and ");
  return c.areaCodes.length
    ? {
        title: `${area} Area Code (${c.name}): Who's Calling?`,
        description: `${area} is the area code for ${c.name}, dialled as ${c.displayCode}. It looks like a US or Canadian number, but calling it back is an international call. Check whether a call from ${area} is safe to return.`,
        alternates: { canonical: absoluteUrl(`/country-code/${c.slug}`) },
      }
    : {
    title: `${c.dialCode} Country Code (${c.name}): Who's Calling?`,
    description: `${c.dialCode} is the country calling code for ${c.name}. See what ${c.name} phone numbers look like, how to call ${c.name}, and how to check whether a call from ${c.dialCode} is safe to call back.`,
    alternates: { canonical: absoluteUrl(`/country-code/${c.slug}`) },
  };
}

export default function CountryCodePage(props: PageProps<"/country-code/[slug]">) {
  return (
    <Suspense fallback={<div className="mx-auto h-96 max-w-4xl animate-pulse px-6 py-12" />}>
      <CountryContent params={props.params} />
    </Suspense>
  );
}

function faqFor(c: Country, shared: Country[]): FaqItem[] {
  const others = shared.filter((s) => s.iso !== c.iso);
  return [
    {
      q: `Which country has the ${c.dialCode} code?`,
      a:
        others.length === 0
          ? `${c.dialCode} is the international calling code for ${c.name}. A number that starts with ${c.dialCode} is registered in ${c.name}.`
          : `${c.dialCode} is used by ${c.name} and ${others.length} other ${others.length === 1 ? "country or territory" : "countries and territories"}, including ${others
              .slice(0, 4)
              .map((o) => o.name)
              .join(", ")}. The digits after ${c.dialCode} tell them apart, so look the full number up to see which one it is.`,
    },
    {
      q: `How do I call ${c.name} from another country?`,
      a: `Dial your international access code (+ on a mobile, 00 in most countries, 011 from the US and Canada), then ${c.dialDigits}, then the local number${
        c.trunkPrefix ? ` without its leading ${c.trunkPrefix}` : ""
      }.${c.exampleInternational ? ` For example: ${c.exampleInternational}.` : ""}`,
    },
    {
      q: `Is a call from ${c.dialCode} a scam?`,
      a: `Not necessarily: plenty of real calls come from ${c.name}. But if you don't know anyone there, don't call back straight away. Look the number up first: a premium-rate, special-services or satellite number, or a number that isn't valid, is a strong sign of a missed-call scam.`,
    },
    {
      q: `Why did I get a missed call from ${c.dialCode}?`,
      a: `It may be a genuine caller, a wrong number, or a one-ring scam that hopes you'll call back an expensive line. Scammers can also fake caller ID, so the number shown may not be where the call really came from. Checking the number's line type tells you what a callback would cost.`,
    },
  ];
}

async function CountryContent({ params }: { params: PageProps<"/country-code/[slug]">["params"] }) {
  const { slug } = await params;
  const c = countryBySlug(slug);
  if (!c) notFound();
  const shared = countriesSharingCode(c.dialDigits);
  const others = shared.filter((s) => s.iso !== c.iso);
  const faq = faqFor(c, shared);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Who Called Me", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Country codes", item: absoluteUrl("/country-code") },
      { "@type": "ListItem", position: 3, name: `${c.dialCode} ${c.name}`, item: absoluteUrl(`/country-code/${c.slug}`) },
    ],
  };

  const facts: [string, string][] = [
    ["Country calling code", c.dialCode],
    ...(c.areaCodes.length ? ([["Area code", c.areaCodes.join(", ")]] as [string, string][]) : []),
    ["Country", c.name],
    ["ISO country code", c.iso],
    ...(c.exampleInternational ? ([["Example mobile number", c.exampleInternational]] as [string, string][]) : []),
    ...(c.exampleNational ? ([["The same number dialled locally", c.exampleNational]] as [string, string][]) : []),
    ...(c.trunkPrefix ? ([["Local trunk prefix", `${c.trunkPrefix} (dropped after ${c.dialCode})`]] as [string, string][]) : []),
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqJsonLd(faq)} />

      <nav className="mb-6 text-sm text-fg-dim">
        <Link href="/" className="hover:text-fg">
          Who Called Me
        </Link>{" "}
        /{" "}
        <Link href="/country-code" className="hover:text-fg">
          Country codes
        </Link>{" "}
        / <span className="text-fg-muted">{c.name}</span>
      </nav>

      <h1 className="flex flex-wrap items-center gap-3 text-3xl font-bold tracking-tight md:text-4xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={flagUrl(c.iso, 80)} alt={`${c.name} flag`} width={40} height={28} className="h-7 w-10 rounded object-cover" />
        {c.areaCodes.length ? (
          <>
            <span className="code">{c.areaCodes.join(" / ")}</span> area code: {c.name}
          </>
        ) : (
          <>
            <span className="code">{c.dialCode}</span> country code: {c.name}
          </>
        )}
      </h1>
      {c.areaCodes.length > 0 && (
        <p className="mt-4 rounded-lg border border-warn/30 bg-warn/5 px-4 py-3 text-sm text-fg-muted">
          Numbers from {c.name} start with <span className="code text-fg">{c.displayCode}</span>. They look like US or Canadian numbers, but{" "}
          {c.name} is a separate country, so calling one back from the US or Canada is billed as an international call.
        </p>
      )}
      <p className="mt-4 text-lg leading-relaxed text-fg-muted">
        {c.dialCode} is the international calling code for {c.name}
        {others.length > 0 && `, shared with ${others.length} other ${others.length === 1 ? "country or territory" : "countries and territories"}`}. A
        number that starts with {c.dialCode} (written 00{c.dialDigits} in most countries, or 011 {c.dialDigits} from the US) is registered{" "}
        {others.length > 0 ? `in one of the places that share ${c.dialCode}` : `in ${c.name}`}.
      </p>

      <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
        {facts.map(([k, v]) => (
          <div key={k} className="bg-bg-elev px-5 py-4">
            <dt className="label text-[11px] font-semibold uppercase text-fg-dim">{k}</dt>
            <dd className="code mt-1 text-fg">{v}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-10 rounded-xl border border-accent/25 bg-bg-elev p-5">
        <h2 className="text-xl font-semibold">Got a missed call from {c.displayCode}?</h2>
        <p className="mt-1.5 text-fg-muted">
          Before you call back, check what kind of number it is. Premium-rate, special-services and satellite numbers can cost several dollars a
          minute to call, which is how one-ring scams make money.
        </p>
        <div className="mt-4">
          <LookupForm countries={countryOptions()} defaultCountry={c.iso} initialValue={`${c.areaCodes.length ? `+1 ${c.areaCodes[0]}` : c.dialCode} `} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">How to call {c.name}</h2>
        <p className="mt-2 leading-relaxed text-fg-muted">
          From outside {c.name}, dial your international access code, then {c.dialDigits}, then the local number
          {c.trunkPrefix ? ` without its leading ${c.trunkPrefix}` : ""}. On a mobile, the + sign works everywhere.
          {c.exampleNational && c.exampleInternational && (
            <>
              {" "}
              A number written locally as <span className="code text-fg">{c.exampleNational}</span> is dialled from abroad as{" "}
              <span className="code text-fg">{c.exampleInternational}</span>.
            </>
          )}
        </p>
      </section>

      {others.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Other countries that use {c.dialCode}</h2>
          <p className="mt-2 text-fg-muted">
            These share the {c.dialCode} code, so the next digits (the area or network code) decide which one a number belongs to.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.iso}
                href={`/country-code/${o.slug}`}
                className="flex items-center gap-2 rounded-lg border border-border bg-bg-elev px-3 py-2 text-sm hover:border-accent"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={flagUrl(o.iso)} alt="" width={20} height={14} className="h-3.5 w-5 rounded-sm object-cover" loading="lazy" />
                <span className="truncate">{o.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-12">
        <Faq items={faq} title={`${c.dialCode} country code: questions`} />
      </div>

      <p className="mt-10 text-center text-sm">
        <Link href="/country-code" className="font-semibold text-accent hover:underline">
          See all 232 country codes →
        </Link>
      </p>
    </div>
  );
}
