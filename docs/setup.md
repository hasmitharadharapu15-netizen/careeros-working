# CareerOS setup and operating guide

CareerOS is a React 19/Vite client with an Express + tRPC API, Drizzle/MySQL persistence, and Manus OAuth. The sample workspace is local browser data and is intentionally separate from authenticated personal workspaces.

## Run in the managed project

Use the project Preview to run the app with its managed database and OAuth configuration. Install dependencies with `pnpm install`, start the development service with `pnpm dev` (default port `3000`), and open Preview from the project UI. Do not create a second development server when the managed `web` service is already running.

The platform should supply these server-only values to the runtime: `MANUS_PROJECT_ID`, `MANUS_JWT_SECRET`, `MANUS_OAUTH_API_URL`, and `DATABASE_URL`. The live Gemini-compatible endpoint is configured with `MANUS_API_URL` and `MANUS_API_KEY`; these remain server-side and must never be pasted into client code, a Vite `VITE_*` variable, Git, screenshots, or a chat. `OWNER_OPEN_ID` is optional compatibility configuration. `.env.example` records names only, not credentials.

Configure OAuth and its callback in the Manus project’s integration settings. CareerOS uses the platform’s real OAuth flow; it does not create a standalone CareerOS password or a mock session. Preview-only credentials and callbacks should not be copied into a production environment without using that environment’s own settings.

## Local commands

- `pnpm install` — install dependencies with the pinned package manager.
- `pnpm dev` — start the app server and Vite client.
- `pnpm check` — TypeScript validation (`tsc --noEmit`).
- `pnpm test` — run Vitest backend and shared career-engine tests.
- `pnpm build` then `pnpm start` — create and serve the production bundle.
- `pnpm db:migrate` — apply checked-in SQL migrations.
- `pnpm db:push` — generate and apply an additive Drizzle schema migration; inspect the generated SQL before committing.

Local authentication, managed database, and Gemini calls require credentials from an authorized Manus project. Do not create a hand-built user row or fake cookie to claim sign-in was verified.

## Data and AI behavior

Personal state is stored in one `careerProfiles` row per authenticated `users.id`. The relationship is a primary-key/foreign-key owner association with cascading deletion, and the state field is `MEDIUMTEXT`. Writes are authenticated, owner-bound and validated; whole-state saves preserve quiz scores written by the server quiz procedure. CareerOS refuses documents over 512,000 UTF-8 bytes. Conversation messages are retained in the user’s state; users may export their profile/state from Settings before any future data-management operation.

The AI mentor uses the configured server-side Gemini endpoint and model `gemini-3.5-flash-lite`. If the endpoint is unavailable or unconfigured, the UI disables live sending and shows an availability state. Sample mode never presents canned output as a real AI response. The current per-user rate limit is in-memory per application process (10 requests/minute): deploy a distributed limiter before running multiple production instances.

The sample workspace (`careeros-sample-v1`) uses local browser storage and is marked as sample data. Reset it from Settings to return to the seeded fictional student. It is not connected to OAuth or the MySQL database.

## Scope and operations

The learning library contains 21 short foundational introductions, not a complete advanced curriculum or a code-execution platform. Opportunities are two official internship directories (Google and Microsoft), not a live job feed. Listings, eligibility, work authorization and deadlines must be confirmed at the official source. Applications and emails are not automatically submitted or sent. Read [`content-scope.md`](content-scope.md) and [`sources.md`](sources.md) before presenting CareerOS as a vacancy or training catalogue.

The QA report records the tested foundational implementation and its remaining verification limits. Source preparation and repository syncing do not publish, redeploy, alter existing deployments, or move runtime credentials and database contents. **Do not deploy this revision to a new environment:** the independent security scan reported one open high-severity mentor chat HTML-rendering issue. Remediate it and pass a security recheck before release. Publishing and further external integrations remain separate operator decisions. See the root [README deployment instructions](../README.md#deployment-instructions--after-the-release-blocker-is-resolved) for the container contract and release prerequisites.
