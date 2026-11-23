import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/basePath";
import { INDEX_NUMBER_PAGES, absoluteUrl } from "@/lib/site";

/**
 * Number pages spend a numverify request on every new number, so crawlers are kept out
 * unless INDEX_NUMBER_PAGES is on. When the tool lives under a sub-path, the host's own
 * robots.txt is what crawlers read: copy these rules there.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: INDEX_NUMBER_PAGES ? [] : [`${BASE_PATH}/number/`] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
