import type { Metadata, Viewport } from "next";
import { Open_Sans, Source_Code_Pro } from "next/font/google";
import { SITE, SITE_URL } from "@/lib/site";
import { AttributionBanner, SiteFooter, SiteHeader } from "@/components/Brand";
import { RelatedPosts } from "@/components/RelatedPosts";
import "./globals.css";

/** Open Sans throughout and Source Code Pro for numbers, matching the other APILayer devtools. */
const openSans = Open_Sans({ variable: "--font-open-sans", subsets: ["latin"], weight: ["400", "600", "700"], display: "swap" });
const sourceCodePro = Source_Code_Pro({ variable: "--font-source-code", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: SITE_URL },
  openGraph: { type: "website", url: SITE_URL, siteName: SITE.name, title: SITE.title, description: SITE.description, locale: SITE.locale },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  authors: [{ name: "APILayer", url: "https://apilayer.com/" }],
  creator: "APILayer",
  publisher: "APILayer",
};

/** themeColor belongs in `viewport`; in `metadata` it is dropped from the head. */
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fafafa", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${openSans.variable} ${sourceCodePro.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <RelatedPosts />
        <SiteFooter />
        <AttributionBanner />
      </body>
    </html>
  );
}
