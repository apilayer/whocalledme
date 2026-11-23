import type { Metadata } from "next";
import Link from "next/link";
import { allCountries, flagUrl } from "@/lib/countries";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Country Calling Codes: Which Country Is Calling Me?",
  description:
    "All 232 international country calling codes, from +1 to +998. Find which country a phone number is from, how to call it, and whether a call from that code is safe to call back.",
  alternates: { canonical: absoluteUrl("/country-code") },
};

export default function CountryCodesIndex() {
  const countries = allCountries();
  const byCode = [...countries].sort((a, b) => Number(a.dialDigits) - Number(b.dialDigits) || a.name.localeCompare(b.name));
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <p className="label mb-2 text-xs font-semibold uppercase text-accent">Country calling codes</p>
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Which country is calling me?</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-fg-muted">
        Every international phone number starts with a country calling code. Find the code from your missed call below to see which country or
        territory it belongs to, then look the full number up before you call back.
      </p>

      <div className="mt-8 overflow-hidden rounded-xl border border-border bg-bg-elev">
        <table className="w-full text-left text-sm">
          <thead className="bg-bg-elev-2 text-fg-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Code</th>
              <th className="px-4 py-3 font-semibold">Country or territory</th>
              <th className="hidden px-4 py-3 font-semibold sm:table-cell">Example number</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {byCode.map((c) => (
              <tr key={c.iso}>
                <td className="code px-4 py-2.5 font-medium">{c.displayCode}</td>
                <td className="px-4 py-2.5">
                  <Link href={`/country-code/${c.slug}`} className="flex items-center gap-2.5 hover:text-accent">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={flagUrl(c.iso)} alt="" width={20} height={14} className="h-3.5 w-5 rounded-sm object-cover" loading="lazy" />
                    {c.name}
                  </Link>
                </td>
                <td className="code hidden px-4 py-2.5 text-fg-muted sm:table-cell">{c.exampleInternational ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
