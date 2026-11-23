import { getExampleNumber, isSupportedCountry, type CountryCode } from "libphonenumber-js/max";
import examples from "libphonenumber-js/mobile/examples";
import raw from "@/data/countries.json";
import metadata from "libphonenumber-js/metadata.max.json";

/**
 * The country list comes from numverify's /countries endpoint (232 countries and
 * territories), snapshotted into data/countries.json so builds never spend an API
 * request. Example numbers and trunk prefixes come from libphonenumber's metadata.
 */
export interface Country {
  iso: string;
  name: string;
  slug: string;
  dialCode: string; // "+234"
  dialDigits: string; // "234"
  exampleNational: string | null; // "0802 123 4567"
  exampleInternational: string | null; // "+234 802 123 4567"
  trunkPrefix: string | null; // "0" when local numbers start with it
  /** Area codes for countries that share +1 with the US and Canada ("876" for Jamaica). */
  areaCodes: string[];
  /** "+1 876" for those countries, otherwise the dial code. What people actually see on a call. */
  displayCode: string;
}

/** libphonenumber stores each country's leading digits at index 10 of its metadata entry. */
function nanpAreaCodes(iso: string, dialDigits: string): string[] {
  if (dialDigits !== "1") return [];
  const entry = (metadata as { countries: Record<string, unknown[]> }).countries[iso];
  const leading = entry?.[10];
  return typeof leading === "string" && /^\d{3}(\|\d{3})*$/.test(leading) ? leading.split("|") : [];
}

const slugify = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

function build(): Country[] {
  const seen = new Set<string>();
  return Object.entries(raw as Record<string, { country_name: string; dialling_code: string }>)
    .filter(([, v]) => v.dialling_code)
    .map(([iso, v]) => {
      let slug = slugify(v.country_name);
      if (seen.has(slug)) slug = `${slug}-${iso.toLowerCase()}`;
      seen.add(slug);
      let exampleNational: string | null = null;
      let exampleInternational: string | null = null;
      let trunkPrefix: string | null = null;
      if (isSupportedCountry(iso)) {
        const ex = getExampleNumber(iso as CountryCode, examples);
        if (ex) {
          exampleNational = ex.formatNational();
          exampleInternational = ex.formatInternational();
          const digits = exampleNational.replace(/\D/g, "");
          if (digits.length > ex.nationalNumber.length && digits.endsWith(ex.nationalNumber)) {
            trunkPrefix = digits.slice(0, digits.length - ex.nationalNumber.length) || null;
          }
        }
      }
      const dialDigits = v.dialling_code.replace(/\D/g, "");
      const areaCodes = nanpAreaCodes(iso, dialDigits);
      return {
        iso,
        name: v.country_name,
        slug,
        dialCode: v.dialling_code,
        dialDigits,
        areaCodes,
        displayCode: areaCodes.length ? `+1 ${areaCodes.join(" / ")}` : v.dialling_code,
        exampleNational,
        exampleInternational,
        trunkPrefix,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

const COUNTRIES = build();
const BY_ISO = new Map(COUNTRIES.map((c) => [c.iso, c]));
const BY_SLUG = new Map(COUNTRIES.map((c) => [c.slug, c]));

export const allCountries = () => COUNTRIES;
export const countryByIso = (iso: string | null | undefined) => (iso ? BY_ISO.get(iso.toUpperCase()) : undefined);
export const countryBySlug = (slug: string) => BY_SLUG.get(slug);
export const countriesSharingCode = (dialDigits: string) => COUNTRIES.filter((c) => c.dialDigits === dialDigits);

/** Countries whose code people search most, for the homepage grid. */
export const POPULAR_ISOS = ["US", "GB", "NG", "IN", "JM", "PK", "PH", "GH", "KE", "CA", "AU", "ZA", "BR", "MX", "DE", "FR", "CN", "RU"];

/** Flag image from flagcdn, which wants lowercase two-letter ISO codes. */
export const flagUrl = (iso: string, width: 40 | 80 = 40) => `https://flagcdn.com/w${width}/${iso.toLowerCase()}.png`;

/** A small, serialisable list for the client-side country picker. */
export const countryOptions = () => COUNTRIES.map(({ iso, name, dialCode }) => ({ iso, name, dialCode }));
