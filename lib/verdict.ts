import type { NumverifyResult } from "./numverify";
import { lineTypeInfo, type Risk } from "./line-types";

export interface Verdict {
  risk: Risk;
  headline: string;
  reasons: string[];
}

/**
 * Turns a numverify result into a plain call-back recommendation. It only uses facts the
 * API returns (validity, line type, country, carrier); numverify has no owner names, spam
 * reports or live "in service" status, so the verdict never claims to know those.
 */
export function verdict(r: NumverifyResult, countryName: string): Verdict {
  if (!r.valid) {
    return {
      risk: "high",
      headline: "Not a valid phone number",
      reasons: [
        "This number doesn't match any allocated number range, so no real phone line should have it.",
        "If it showed up on your caller ID, the caller probably spoofed (faked) it. Calling back won't reach them, and may reach nobody at all.",
      ],
    };
  }

  const lt = lineTypeInfo(r.line_type);
  const reasons = [lt.summary, lt.callBack];
  if (r.carrier) {
    reasons.push(
      `It's allocated to ${r.carrier}. Numbers can move between networks, so the current carrier may be different.`,
    );
  }

  const headline =
    lt.risk === "high"
      ? `Careful: this is a ${lt.label.toLowerCase()} number`
      : lt.risk === "caution"
        ? `Be careful with this ${lt.label.toLowerCase()} number`
        : lt.risk === "low"
          ? `A real ${lt.label.toLowerCase()} number${countryName ? ` in ${countryName}` : ""}`
          : `A valid number${countryName ? ` in ${countryName}` : ""}`;

  return { risk: lt.risk, headline, reasons };
}
