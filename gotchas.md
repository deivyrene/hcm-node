# Gotchas

## 2026-04-16 — Node 24 deprecation warnings (`punycode`, `url.parse`)

- **Symptom:** Lambda / Node 24 logs showed `DEP0040` for the built-in `punycode` module and deprecation noise around `url.parse()`.
- **Cause:** The old **`request`** stack pulled in `tough-cookie` / `uri-js` (userland `punycode`) and used legacy URL parsing internally—not this repo’s application code directly.
- **Resolution:** Use **native `fetch`** in [`src/utils/api-request.ts`](src/utils/api-request.ts) and drop `request` / `request-promise`. **Node 18+** is required (`fetch`, `AbortController`, `Headers`, `URLSearchParams`).
- **Timeouts:** Request timeouts are implemented with `AbortController`; aborted requests surface as `ETIMEDOUT` in the same error shape the `HttpClient` already expected for retries.
