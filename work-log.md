# Work log

## 2026-04-16

- **HTTP client:** Replaced deprecated `request` / `request-promise` with the **native `fetch` API** in [`src/utils/api-request.ts`](src/utils/api-request.ts). This removes transitive use of deprecated Node built-ins (`punycode`, `url.parse`) that surfaced as warnings on Node 24 (e.g. `DEP0040`).
- **Dependencies:** Removed `request`, `request-promise`, `@types/request`, and `@types/request-promise` from [`package.json`](package.json). Runtime dependencies are now empty; HTTP is handled by the platform.
- **Tooling:** Bumped `@types/node` to `^20.0.0` and **TypeScript to `^5.4.0`** (required so the compiler can parse modern `@types/node`; TypeScript 3.1 was incompatible). Updated [`tsconfig.json`](tsconfig.json): `target` / `lib` `es2020`, removed redundant `files` entry pointing at `@types/node`.
- **Runtime:** Documented `engines.node` `>=18` in `package.json` (global `fetch` / `AbortController`).
