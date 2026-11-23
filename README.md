# Who Called Me

Free phone number lookup from APILayer: country, carrier, line type, validity, and whether a number
is safe to call back. Built on the [numverify API](https://numverify.com) with Next.js 16
(Cache Components).

## Run it

```bash
cp .env.example .env.local   # add NUMVERIFY_API_KEY
npm install
npm run dev
```

## How it works

- `lib/numverify.ts` calls `/validate` on the server only. Requests are serialised with a gap
  (back-to-back calls return error 106), retried once on 106, and successful results are cached
  per number for weeks with `"use cache"`. Errors are never cached.
- `components/LookupForm.tsx` parses input with libphonenumber in the browser, so malformed
  numbers never spend a request, and sends E.164 digits to `/number/<digits>`.
- `/number/[number]` is rate-limited per IP (20 per 10 minutes), noindex and disallowed in
  robots.txt by default, so crawlers can't spend the quota. Set `INDEX_NUMBER_PAGES=true` only on
  a plan that can afford it.
- `/country-code/[slug]` (232 pages) is fully static, built from `data/countries.json`, a snapshot
  of numverify's `/countries` endpoint, plus libphonenumber example numbers.

## Deploying under a sub-path

Set `NEXT_PUBLIC_BASE_PATH` (e.g. `/devtools/who-called-me`) at build time. Every `public/` asset
goes through `assetPath()` and every navigation through `next/link` or the router, so nothing
hard-codes `/`. When served under a sub-path, add the robots rule from `app/robots.ts` to the
host's robots.txt.
