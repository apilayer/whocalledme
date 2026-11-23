import type { MetadataRoute } from "next";
import { allCountries } from "@/lib/countries";
import { absoluteUrl } from "@/lib/site";

/** The homepage and the 233 country-code pages. Number pages are left out (noindex). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/country-code"), changeFrequency: "monthly", priority: 0.8 },
    ...allCountries().map((c) => ({ url: absoluteUrl(`/country-code/${c.slug}`), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
