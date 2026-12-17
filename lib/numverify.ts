import { cacheLife, cacheTag } from "next/cache";
import { loggedFetch } from "./logger";

/**
 * Server-only numverify client. The key travels in the query string, so it must never
 * reach the browser: only server components and route handlers import this file.
 *
 * Observed behaviour (tested November 2026), which the code below is built around:
 *  - Calls fired back to back return error 106 `rate_limit_reached`, so requests are
 *    serialised with a gap between them and retried once.
 *  - `line_type` returns more than the docs list: mobile, landline, toll_free,
 *    special_services (premium rate and other service ranges), satellite, and null for
 *    invalid numbers.
 *  - With `country_code`, `number` keeps the national trunk "0" ("4407911…"), so callers
 *    send E.164 digits only and read `international_format`.
 *  - Satellite numbers come back with an empty country_code and a null country_prefix.
 */
const API = "https://apilayer.net/api";
const MIN_GAP_MS = 1100;

export interface NumverifyResult {
  valid: boolean;
  number: string;
  local_format: string;
  international_format: string;
  country_prefix: string | null;
  country_code: string;
  country_name: string;
  location: string;
  carrier: string;
  line_type: string | null;
}

export class NumverifyError extends Error {
  constructor(
    public code: number,
    public type: string,
    message: string,
  ) {
    super(message);
  }
}

let queue: Promise<unknown> = Promise.resolve();
let lastCall = 0;

/** Runs `fn` after every earlier call has finished and at least MIN_GAP_MS has passed. */
function throttled<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(async () => {
    const wait = lastCall + MIN_GAP_MS - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    lastCall = Date.now();
    return fn();
  });
  queue = run.catch(() => undefined);
  return run;
}

async function call(digits: string): Promise<NumverifyResult> {
  const key = process.env.NUMVERIFY_API_KEY;
  if (!key) throw new NumverifyError(0, "missing_key", "NUMVERIFY_API_KEY is not set on the server.");
  const url = `${API}/validate?access_key=${encodeURIComponent(key)}&number=${digits}`;
  const res = await loggedFetch("upstream:numverify-validate", url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  const data = await res.json();
  if (data?.error) throw new NumverifyError(data.error.code, data.error.type, data.error.info ?? data.error.type);
  return data as NumverifyResult;
}

async function validateUncached(digits: string): Promise<NumverifyResult> {
  try {
    return await throttled(() => call(digits));
  } catch (e) {
    if (e instanceof NumverifyError && e.code === 106) {
      await new Promise((r) => setTimeout(r, 1500));
      return throttled(() => call(digits));
    }
    throw e;
  }
}

/**
 * Looks up E.164 digits (no "+"). Successful results are cached for weeks: a number's
 * allocation, carrier and line type rarely change, and every cache hit is a request saved.
 * Errors throw, so they are never cached.
 */
export async function lookupNumber(digits: string): Promise<NumverifyResult> {
  "use cache";
  cacheLife("weeks");
  cacheTag(`number-${digits}`);
  return validateUncached(digits);
}
