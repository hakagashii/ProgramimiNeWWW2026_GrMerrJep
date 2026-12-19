# Test report
Executed in Node 22.16.0: `npm test` — 6 passed, 0 failed.
1. Salted password hash verification, rejection of wrong password, differing salts: PASS.
2. Email validation: PASS.
3. Valid listing, missing/negative price, invalid category: PASS.
4. Combined price/location filters and escaped regex: PASS.
5. Invalid image signature and JPEG magic bytes: PASS (not full image validity).
6. Public user projection omits private fields: PASS.

Node syntax checks: server/index.js, domain.js, db.js, seed.js, client/src/api.js passed. JSX transpile syntax diagnostics: none.
`npm run build`: BLOCKED, Vite unavailable; npm DNS resolution failed. MongoDB integration and browser tests: NOT RUN.

Required next tests: registration/login/logout and session persistence, CSRF, authorization across two accounts, listing CRUD and actual image upload, search results and pagination, favorites persistence, two-client WebSocket delivery and logout revocation, review eligibility, job CRUD, contact persistence, responsive layouts (375/768/1024/1440), keyboard navigation and contrast. Record actual outcomes; no usability metrics measured.

## v0.2 regression tests
Executed `npm test` on Node 22.16.0: 13 passed, 0 failed (6 existing domain tests plus 7 API client tests). Tested JSON null, empty body, HTML and truncated JSON, 502, JSON errors, network failures and invalid CSRF response. HTTP responses and fetch failures were simulated in isolated tests; not an end-to-end test.
