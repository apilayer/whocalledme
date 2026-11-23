/**
 * What each numverify line type means for someone deciding whether to call a number
 * back. The values are the ones numverify returned in testing (see lib/numverify.ts);
 * anything else falls back to UNKNOWN.
 */
export type Risk = "low" | "caution" | "high" | "unknown";

export interface LineTypeInfo {
  id: string;
  label: string;
  risk: Risk;
  summary: string;
  callBack: string;
}

export const LINE_TYPES: Record<string, LineTypeInfo> = {
  mobile: {
    id: "mobile",
    label: "Mobile",
    risk: "low",
    summary: "A mobile number assigned to a cell network. Most personal calls, and plenty of spam, come from mobiles.",
    callBack: "Calling back costs a normal call to that country. If it's a country you don't expect a call from, it's an international call.",
  },
  landline: {
    id: "landline",
    label: "Landline",
    risk: "low",
    summary: "A fixed-line number, usually a home, business or office switchboard.",
    callBack: "Usually fine to call back at your normal rate. Businesses often call from landlines and switchboards.",
  },
  toll_free: {
    id: "toll_free",
    label: "Toll-free",
    risk: "low",
    summary: "A toll-free number (like 800 or 0800). These belong to businesses and are free to call from inside the same country.",
    callBack: "Free from inside its country. From abroad it may not connect, or may be charged as an international call.",
  },
  special_services: {
    id: "special_services",
    label: "Special services / premium rate",
    risk: "high",
    summary:
      "A number in a special-services range, which includes premium-rate lines (like 09 numbers in the UK) that charge the caller far more than a normal call.",
    callBack: "Don't call back unless you know who it is. Premium-rate callbacks are how many missed-call scams make their money.",
  },
  satellite: {
    id: "satellite",
    label: "Satellite",
    risk: "high",
    summary: "A satellite phone number (for example Iridium). These don't belong to any country and are expensive to call.",
    callBack: "Calling a satellite number can cost several dollars a minute. Don't call back unless you were expecting it.",
  },
  voip: {
    id: "voip",
    label: "VoIP",
    risk: "caution",
    summary: "An internet-based number. They're cheap and easy to get anonymously, so they're common in spam and spoofed calls.",
    callBack: "Calling back is usually cheap, but treat requests for money, codes or personal details with suspicion.",
  },
  paging: {
    id: "paging",
    label: "Pager",
    risk: "caution",
    summary: "A paging-service number. Rare today, and an unusual source for a phone call.",
    callBack: "Unusual for a real call. Only call back if you know who it is.",
  },
};

export const UNKNOWN: LineTypeInfo = {
  id: "unknown",
  label: "Unknown",
  risk: "unknown",
  summary: "numverify didn't report a line type for this number.",
  callBack: "Without a line type we can't tell what calling back costs. Check the country before you dial.",
};

export const lineTypeInfo = (t: string | null | undefined) => (t && LINE_TYPES[t]) || UNKNOWN;
