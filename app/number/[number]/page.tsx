import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import { ArrowLeft, Globe2 } from "lucide-react";
import { LookupForm } from "@/components/LookupForm";
import { RiskBadge } from "@/components/RiskBadge";
import { countryByIso, countryOptions, flagUrl } from "@/lib/countries";
import { lineTypeInfo } from "@/lib/line-types";
import { lookupNumber, NumverifyError, type NumverifyResult } from "@/lib/numverify";
import { allowLookup, clientIp } from "@/lib/rate-limit";
import { INDEX_NUMBER_PAGES, NUMVERIFY_URL, absoluteUrl } from "@/lib/site";
import { verdict } from "@/lib/verdict";

const DIGITS = /^\d{6,15}$/;

/** "+1 415 858 6273" for display; falls back to "+<digits>" for ranges libphonenumber doesn't know. */
const pretty = (digits: string) => parsePhoneNumberFromString(`+${digits}`)?.formatInternational() ?? `+${digits}`;

export async function generateMetadata({ params }: PageProps<"/number/[number]">): Promise<Metadata> {
  const { number } = await params;
  if (!DIGITS.test(number)) return { title: "Phone number lookup", robots: { index: false } };
  const n = pretty(number);
  return {
    title: `${n}: who called me? Phone number lookup`,
    description: `Who called from ${n}? See the country, carrier and line type for ${n}, and whether it's safe to call back.`,
    alternates: { canonical: absoluteUrl(`/number/${number}`) },
    // Indexing every number page would let crawlers spend the numverify quota one URL at a time.
    robots: INDEX_NUMBER_PAGES ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default function NumberPage(props: PageProps<"/number/[number]">) {
  const lookupAnother = (
    <section className="mt-12 rounded-xl border border-border bg-bg-elev p-5">
      <h2 className="mb-3 font-semibold">Look up another number</h2>
      <LookupForm countries={countryOptions()} />
    </section>
  );
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg-elev px-3 py-1.5 text-sm font-semibold text-fg-muted transition hover:border-accent hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to lookup
      </Link>
      <Suspense fallback={<ResultSkeleton />}>
        <NumberResult params={props.params} after={lookupAnother} />
      </Suspense>
    </div>
  );
}

/** Main column plus, when there's an API response to show, the developer sidebar beside it. */
function ResultLayout({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  if (!aside) return <div className="max-w-3xl">{children}</div>;
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
      <div className="min-w-0">{children}</div>
      <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">{aside}</aside>
    </div>
  );
}

function ResultSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-label="Looking up the number">
      <div className="h-10 w-2/3 rounded bg-bg-elev-2" />
      <div className="h-32 rounded-xl bg-bg-elev-2" />
      <div className="h-40 rounded-xl bg-bg-elev-2" />
    </div>
  );
}

async function NumberResult({ params, after }: { params: PageProps<"/number/[number]">["params"]; after: React.ReactNode }) {
  const { number } = await params;
  if (!DIGITS.test(number)) notFound();
  const display = pretty(number);

  // The rate limiter and the lookup read the clock and the request, so this part must
  // always render per request, never in a prerender.
  await connection();
  const limit = allowLookup(clientIp(await headers()));
  if (!limit.ok) {
    return (
      <ResultLayout>
        <Notice title={display} message={`You've looked up a lot of numbers in a short time. Try again in about ${limit.retryInMin} minutes.`} />
        {after}
      </ResultLayout>
    );
  }

  let r;
  try {
    r = await lookupNumber(number);
  } catch (e) {
    const code = e instanceof NumverifyError ? e.code : 0;
    const message =
      code === 104
        ? "The lookup service has hit its monthly limit. Try again later."
        : code === 106
          ? "The lookup service is busy right now. Wait a few seconds and refresh the page."
          : "We couldn't check this number right now. Try again in a minute.";
    return (
      <ResultLayout>
        <Notice title={display} message={message} />
        {after}
      </ResultLayout>
    );
  }

  // numverify still names a country for invalid numbers (an invalid +1 123… came back as
  // American Samoa), so only trust the country when the number is valid.
  const country = r.valid ? countryByIso(r.country_code) : undefined;
  const countryName = r.valid ? (country?.name ?? r.country_name ?? "") : "";
  const v = verdict(r, countryName);
  const lt = lineTypeInfo(r.line_type);

  const facts: [string, string][] = [
    ["International format", r.valid ? r.international_format || display : "None (not a valid number)"],
    ["Local format", r.local_format || "None"],
    ["Country", r.valid ? countryName || "Not tied to a country (satellite or global service)" : "Unknown (not a valid number)"],
    ["Region", r.location || "Not recorded for this number"],
    ["Carrier", r.carrier || "Not recorded for this number"],
    ["Line type", r.valid ? lt.label : "None (not a valid number)"],
  ];

  return (
    <ResultLayout aside={<ApiSidebar number={number} result={r} />}>
      <p className="label mb-2 text-xs font-semibold uppercase text-accent">Phone number lookup</p>
      <h1 className="code flex flex-wrap items-center gap-3 text-3xl font-semibold tracking-tight md:text-4xl">
        {country ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={flagUrl(country.iso, 80)} alt={`${country.name} flag`} width={40} height={28} className="h-7 w-10 rounded object-cover" />
        ) : (
          <Globe2 className="h-7 w-7 text-fg-dim" aria-hidden />
        )}
        {display}
      </h1>

      <section
        className={`mt-6 rounded-xl border p-5 ${v.risk === "high" ? "border-danger/30 bg-danger/5" : v.risk === "caution" ? "border-warn/30 bg-warn/5" : "border-border bg-bg-elev"}`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <RiskBadge risk={v.risk} />
          <h2 className="text-xl font-semibold">{v.headline}</h2>
        </div>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-fg-muted">
          {v.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </section>

      <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
        {facts.map(([k, val]) => (
          <div key={k} className="bg-bg-elev px-5 py-4">
            <dt className="label text-[11px] font-semibold uppercase text-fg-dim">{k}</dt>
            <dd className="mt-1 text-fg">{val}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-5 text-sm text-fg-muted">
        This lookup can&apos;t show the owner&apos;s name or tell you whether the number is in use today: numbering-plan data doesn&apos;t
        include either.
        {country && (
          <>
            {" "}
            More about{" "}
            <Link href={`/country-code/${country.slug}`} className="font-semibold text-accent hover:underline">
              calls from {country.dialCode} ({country.name})
            </Link>
            .
          </>
        )}
      </p>

      {after}
    </ResultLayout>
  );
}

/** What a developer gets from numverify for this exact number: the request, the raw response, and the fields that need care. */
function ApiSidebar({ number, result }: { number: string; result: NumverifyResult }) {
  return (
    <section className="rounded-xl border border-border bg-bg-elev p-5" aria-labelledby="api-response">
      <p className="label text-[11px] font-semibold uppercase text-accent">For developers</p>
      <h2 id="api-response" className="mt-1 font-semibold">
        The numverify API response
      </h2>
      <p className="mt-1 text-sm text-fg-muted">
        This page is built on one request to the{" "}
        <a href={NUMVERIFY_URL} className="font-semibold text-accent hover:underline">
          numverify API
        </a>
        . Here&apos;s the request and exactly what it returned for this number.
      </p>
      <p className="label mt-4 text-[11px] font-semibold uppercase text-fg-dim">Request</p>
      <pre className="code mt-1.5 overflow-x-auto rounded-lg bg-[#0b0f14] p-3 text-xs leading-relaxed text-[#d6e2ee]">
        {`curl "https://apilayer.net/api/validate?access_key=YOUR_KEY&number=${number}"`}
      </pre>
      <p className="label mt-4 text-[11px] font-semibold uppercase text-fg-dim">Response</p>
      <pre className="code mt-1.5 max-h-[420px] overflow-auto rounded-lg bg-[#0b0f14] p-3 text-xs leading-relaxed text-[#d6e2ee]">
        {JSON.stringify(result, null, 2)}
      </pre>
      <p className="label mt-4 text-[11px] font-semibold uppercase text-fg-dim">What to watch for</p>
      <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-sm text-fg-muted">
        <li>
          Check <code className="code text-fg">valid</code> first. Invalid numbers can still come back with a country name.
        </li>
        <li>
          <code className="code text-fg">line_type</code> can be mobile, landline, toll_free, special_services, satellite, or null.
        </li>
        <li>
          Satellite numbers have an empty <code className="code text-fg">country_code</code>.
        </li>
        <li>
          <code className="code text-fg">carrier</code> is the network the range was allocated to, which may not be the current one.
        </li>
      </ul>
      <a
        href={NUMVERIFY_URL}
        className="mt-5 block rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:opacity-90"
      >
        Get a free numverify API key
      </a>
    </section>
  );
}

function Notice({ title, message }: { title: string; message: string }) {
  return (
    <>
      <h1 className="code text-3xl font-semibold tracking-tight">{title}</h1>
      <p role="status" className="mt-4 rounded-xl border border-warn/30 bg-warn/5 p-5 text-fg-muted">
        {message}
      </p>
    </>
  );
}
