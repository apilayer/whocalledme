import type { FaqItem } from "@/components/Faq";

export const HOME_FAQ: FaqItem[] = [
  {
    q: "How do I find out who called me from an unknown number?",
    a: "Paste the number into the lookup above. You'll see which country it's from, the carrier it was allocated to, whether it's a mobile, landline, toll-free, premium-rate or satellite number, and whether the number is valid at all. It won't show the owner's name: no phone validation service has access to private subscriber names.",
  },
  {
    q: "Is it safe to call back an unknown number?",
    a: "It depends on the line type and the country. Calling back an ordinary mobile or landline costs a normal call (an international one if it's abroad). Calling back a premium-rate, special-services or satellite number can cost several dollars a minute, which is exactly what missed-call scams rely on. If the number isn't valid, the caller ID was probably spoofed and calling back won't reach them.",
  },
  {
    q: "Can I check if a phone number is still in service?",
    a: "Not with this tool. The lookup checks a number against official numbering plans, so it can tell you a number is correctly formed and allocated to a carrier, but not whether someone is using it today. Checking whether a SIM is live on a network needs a separate kind of service called an HLR lookup.",
  },
  {
    q: "Can I see the name of the person who owns a number?",
    a: "No. Apps that show caller names build them from their users' address books and reports. Numbering-plan data, which this tool uses, contains the country, carrier and line type, but never personal names.",
  },
  {
    q: "What does it mean when a number is not valid?",
    a: "The digits don't fall inside any range a carrier has been allocated, so no real phone line should have that number. Scammers and robocallers often fake (spoof) their caller ID, and invalid numbers are a common sign of it.",
  },
  {
    q: "Why does the carrier look wrong?",
    a: "The carrier shown is the network the number range was originally allocated to. In most countries people can keep their number when they switch networks, so the current carrier may be different.",
  },
  {
    q: "Is this phone number lookup free?",
    a: "Yes. There's no sign-up and no limit for normal use. It's a free tool from APILayer, built on the numverify API. Developers who want to run the same checks in their own apps can get a free numverify API key.",
  },
  {
    q: "How do I look up a number without a country code?",
    a: "Pick the country from the list next to the search box, then type the number the way it's written locally, including any leading 0. The tool converts it to the international format before checking it.",
  },
];

export const SCAM_SIGNS: { title: string; body: string }[] = [
  {
    title: "It rang once and hung up",
    body: "One-ring (Wangiri) scams call from abroad and hang up after a single ring, hoping you'll call back. The callback goes to a premium-rate line that bills you by the minute.",
  },
  {
    title: "The country code is one you don't recognise",
    body: "If you don't know anyone in that country, an unexpected missed call from it is a reason to look the number up before calling. Some Caribbean islands use +1 area codes that look domestic in the US and Canada.",
  },
  {
    title: "The number isn't valid",
    body: "A number outside any allocated range can't belong to a real line. That usually means the caller ID was spoofed, so calling back won't reach the caller.",
  },
  {
    title: "They ask for codes, money or personal details",
    body: "No real bank, delivery company or government agency will ask you to read out a one-time code or pay with gift cards. Hang up and call the organisation on a number from its official website.",
  },
];

/** APILayer blog posts about phone validation and numverify, shown at the bottom of every page. */
const BLOG_UTM = "utm_source=whocalledme_devtools&utm_medium=internal&utm_campaign=related_posts";
export const RELATED_POSTS: { title: string; summary: string; url: string }[] = [
  {
    title: "Phone Validation & Carrier Lookup: Why Your Business Needs Numverify API",
    summary: "What numverify returns, how carrier and line-type checks cut fake sign-ups, and code to call it.",
    url: `https://blog.apilayer.com/phone-validation-carrier-lookup-api-numverify/?${BLOG_UTM}`,
  },
  {
    title: "Numverify vs Twilio vs Vonage: Phone Verification for Your Enterprise",
    summary: "Passive number validation compared with OTP verification, and when you need each.",
    url: `https://blog.apilayer.com/numverify-vs-twilio-vs-vonage-phone-verification-for-your-enterprise/?${BLOG_UTM}`,
  },
  {
    title: "Best Identity Verification APIs in 2026: Phone, Email, VAT, and Device Validation",
    summary: "Phone, email, VAT and device checks side by side for sign-up and fraud flows.",
    url: `https://blog.apilayer.com/best-identity-verification-apis-in-2026-phone-email-vat-and-device-validation-compared/?${BLOG_UTM}`,
  },
];
