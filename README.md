# MerrJep — academic full-stack implementation (v0.3)
Independent learning project, not the official MerrJep service. React / CSS / Node / Express / MongoDB.

## Run locally on macOS
Prerequisites: Node.js 22+, npm, a running MongoDB instance (local or a connection string you control). From the extracted project directory:

```sh
npm install
cp .env.example .env
```
Edit `.env`: set MONGO_URI to your actual database and SESSION_SECRET to a random value of at least 32 characters (`openssl rand -hex 32`). Then:

```sh
npm run seed
npm run server
```
In another terminal, from the same directory:

```sh
npm run dev
```
Open http://localhost:5173. Demo users: seller@example.test and buyer@example.test; both use `DemoMerrjep2026!`. Do not seed publicly accessible production databases with these accounts.

`npm test` runs isolated domain tests. `npm run build` builds the frontend once packages are installed. Production requires NODE_ENV=production, HTTPS reverse proxy (including /ws), persistent uploads and secure database configuration. Do not deploy this educational v0.1 publicly before integration testing and security review.

## Known limitations
- npm registry and Figma asset hosts were unreachable in the build environment; dependencies were not installed, and MongoDB is not running here. No live deployment or integration/browser tests were performed. Six isolated unit tests passed; JS and JSX syntax checked separately.
- Original Figma images, icons and Inter font could not be downloaded. Listing photos are explicitly empty in seed data; generic glyphs and system font fallback are used. Visual matching is partial, not pixel-perfect. Import authorized assets locally to restore fidelity; no temporary asset URLs included.
- Image upload checks signatures and size, not full decoding or re-encoding. Add full image decoding, tighter resource limits, cleanup, and production storage before deployment.
- Photo search validates an uploaded image and offers manual search only; no AI matching. Google login, password reset, paid promotions, maps and call-seller integration not implemented. No real email delivery.
- Profile photo editing, full job filtering/pagination and job management UI, listing photo thumbnail previews in create flow, some detailed Figma states, comprehensive API docs, accessibility audit and full visual parity remain unfinished. WebSocket transport and session integration require live testing. Backend route handlers are grouped in one entry file for this initial version; further modularization is needed.
- No fabricated usability results or verified marketplace statistics. Demo data is synthetic. Original academic report excluded coding; this is an extension and learning scaffold, not a representation of original student work.

## v0.2 — API response troubleshooting
The frontend now handles empty, non-JSON, failed and unavailable API responses without throwing the browser JSON parser error. No mock data is returned on connection failure.

After starting MongoDB and `npm run server`, run:

```sh
curl -i http://127.0.0.1:3001/api/health
curl -i http://127.0.0.1:5173/api/health
```

Both should return HTTP 200 and JSON `{"ok":true,"database":"connected"}` if MongoDB, the API and Vite proxy are running. The second command requires `npm run dev`. If the first fails, inspect the server terminal for the startup error. If only the second fails, check Vite's URL/port and proxy configuration. This project cannot run as a static HTML-only preview: the Node server and database must be available.

Seven additional isolated API-client tests pass, for 13 total. Live database and browser integration testing remains pending.

## v0.3 — Start both services with a health check
With Node 22+ and Docker Desktop running (or your existing MongoDB service), run from the extracted project directory:

```sh
npm install
npm run configure
docker compose up -d --wait
npm run seed
npm start
```

If you already have MongoDB running, skip the Docker command. If `.env` already exists, configure leaves it unchanged; ensure its URI points to your database. `npm start` starts the backend and only starts Vite after the database health check succeeds. It stops the other child process when one exits. Stop existing dev/backend processes before using it. Local database binding is loopback only. Docker and npm dependencies must be available on your computer.

If startup fails, copy the terminal error (redact secrets and connection strings). Test the API directly with `curl -i http://127.0.0.1:3001/api/health` and `curl -i http://127.0.0.1:3001/api/categories`. A blank response from Vite does not prove the database is at fault.

The v0.3 startup scripts and edited server/proxy were syntax checked. Isolated tests were rerun; live startup and proxy behavior require installed packages and MongoDB. This release is not a verified end-to-end fix.
