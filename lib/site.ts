/**
 * Canonical facts about the tool, deliberately decoupled from routing.
 * NEXT_PUBLIC_BASE_PATH says where Next serves the app from; these say what a
 * crawler should be told about it.
 */
const DEFAULT_ORIGIN = "https://apilayer.com";
const DEFAULT_PATH = "/devtools/who-called-me";

export const SITE = {
  name: "Who Called Me",
  origin: (process.env.NEXT_PUBLIC_SITE_ORIGIN || DEFAULT_ORIGIN).replace(/\/$/, ""),
  publicPath: (process.env.NEXT_PUBLIC_SITE_PATH ?? DEFAULT_PATH).replace(/\/$/, ""),
  title: "Who Called Me? Free Phone Number Lookup",
  tagline: "Is this number safe to call back?",
  description:
    "Look up any phone number for free: see which country and carrier it belongs to, whether it's a mobile, landline, toll-free, premium-rate or satellite number, and whether it's safe to call back. Powered by the numverify API.",
  locale: "en_US",
} as const;

export const SITE_URL = `${SITE.origin}${SITE.publicPath}`;

/** Absolute URL for a route inside the tool, for canonicals, sitemaps and JSON-LD. */
export const absoluteUrl = (path = "/") => `${SITE_URL}${path === "/" ? "" : path}`;

/** numverify product page with the devtools UTM convention used across APILayer tools. */
export const NUMVERIFY_URL =
  "https://apilayer.com/products/numverify/?utm_source=whocalledme_devtools&utm_medium=internal&utm_campaign=featured_section";

/** Whether /number/* pages may be indexed. Off by default to protect the API quota. */
export const INDEX_NUMBER_PAGES = process.env.INDEX_NUMBER_PAGES === "true";
