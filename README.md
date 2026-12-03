# CareerOS — Your Personal AI Career Companion

**From Career Confusion to Career Clarity.** CareerOS brings student profiles, role exploration, readiness heuristics, a personalized roadmap, 21 foundation lessons, project reflections, official internship portals, factual resume drafting and interview practice into one responsive workspace. Its server-side AI mentor uses Gemini when a personal account and configured service are available.

> **Release blocker:** an independent security review found an open high-severity issue in Mentor chat HTML rendering (`WEBDEV-XSS-001`). Do not deploy this revision to a new environment until it is remediated and security-rechecked. Exporting or connecting the repository does not fix it. The [QA report](docs/qa-report.md) records the tested implementation and remaining limitations; it is not a production-readiness certification.

## Stack and source layout

React 19, Vite 7, TypeScript, Tailwind CSS 4, Express, tRPC 11, Drizzle ORM and MySQL. Authentication uses Manus OAuth; AI calls run on the server through the configured Manus service endpoint.

| Path | Purpose |
| --- | --- |
| `client/src/pages/` | Career workspace module screens and account/settings screens |
| `client/src/components/`, `client/src/contexts/` | Reusable UI, application state and owner-scoped persistence |
| `client/public/` | Static assets, favicon and route manifest |
| `server/` | Express/tRPC server, authentication, database helpers and career/AI procedures |
| `shared/` | Shared types, career engines and introductory content catalog |
| `drizzle/` | Database schema, SQL migrations and migration metadata |
| `docs/` | Setup/operations, QA evidence, content scope and source provenance |
| `patches/` | Dependency patches required by the package-manager configuration |
| `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml` | Scripts, dependency declarations, reproducible versions and workspace settings |
| `Dockerfile`, `.dockerignore` | Production container build and safe build-context rules |

Tests are colocated in `server/*.test.ts` and `shared/*.test.ts`. Dependencies are included as manifests, a lockfile and patches—not as a committed `node_modules` directory. Build output is generated from source rather than committed.

## Requirements and local setup

Use Node.js 22 and the pinned `pnpm@10.18.0`. A MySQL database and authorized Manus project configuration are required for personal accounts and persistence; live AI additionally requires the service API configuration. This is not a provider-independent OAuth or AI deployment.

```bash
corepack enable
corepack prepare pnpm@10.18.0 --activate
pnpm install --frozen-lockfile
```

In the existing Manus project, use its managed environment and Preview. Do not start a second development server when the managed `web` service is already running.

For a fresh local clone only, copy `.env.example` to a local `.env` and supply authorized values privately. The example contains names only. Never commit a populated environment file or expose server credentials through `VITE_*` variables.

| Runtime variable | Purpose |
| --- | --- |
| `MANUS_PROJECT_ID` | Authorized Manus project identity |
| `MANUS_JWT_SECRET` | Server session signing secret |
| `MANUS_OAUTH_API_URL` | Project OAuth service endpoint |
| `DATABASE_URL` | MySQL connection string |
| `MANUS_API_URL`, `MANUS_API_KEY` | Server-only service API endpoint and credential used for Gemini |
| `OWNER_OPEN_ID` | Optional owner compatibility setting |
| `PORT`, `NODE_ENV` | Listener port and execution mode; development defaults are in the example |

Configure OAuth and its callback for the intended environment through the authorized project settings. Credentials or callback URLs for Preview must not be assumed valid on another host. See the [setup and operating guide](docs/setup.md) for account, persistence and AI behavior.

```bash
pnpm dev
```

Open the project's managed Preview, or use the configured local port for a separate local clone. Sample mode uses browser-local fictional data and is separate from authenticated MySQL-backed personal workspaces.

## Verification

```bash
pnpm check
pnpm test
pnpm build
```

The existing QA report distinguishes **PASS**, **PARTIAL**, **FAIL** and **NOT TESTED**. Do not infer successful real-account OAuth or authenticated browser-chat testing from unit tests or a successful build.

## Deployment instructions — after the release blocker is resolved

Repository syncing and deployment are separate operations. A GitHub connection does not deploy the app, transfer runtime secrets, provision a database, or migrate existing account data. Keep any existing deployment unchanged unless a separate deployment is explicitly authorized.

### Managed Manus deployment

1. Remediate the open security finding and pass the security recheck and relevant application checks.
2. Verify the target environment's OAuth/callback, runtime secrets and database configuration. Back up data and review pending SQL before any database migration; the project's managed database is shared by development and production.
3. If migrations are required, apply the checked-in migrations to the intended database with `pnpm db:migrate`. Do not run migrations automatically merely to export or sync code.
4. Save the tested source checkpoint. The existing container contract uses the root `Dockerfile`, port `3000` and unauthenticated health path `/api/health`.
5. Publish separately through the project UI only when authorized. Do not enable automatic publishing as part of GitHub syncing.

### Separate Node.js or Docker host

External hosting requires compatible authorized project services and callback configuration; the repository alone does not supply these. Use the host's protected runtime environment/secret manager and a durable MySQL database. Run behind HTTPS with correct OAuth routing and cookie handling.

For a Node.js deployment, install dependencies with the pinned lockfile, run `pnpm build`, inject the production environment, then run `pnpm start`. Keep runtime dependencies available: the server bundle leaves package imports external. Run database migrations only as a reviewed, separate release step.

The existing Dockerfile uses Node.js 22, installs the pinned dependencies, builds both client and server, and starts `node dist/index.js`. After security clearance, an example container workflow is:

```bash
docker build -t careeros:local .
# Supply an untracked production environment file or the host's secret manager.
# Set authorized values privately; no credentials belong in this command or image.
docker run --rm --name careeros -p 3000:3000 \
  --env-file .env.production \
  --env NODE_ENV=production --env PORT=3000 \
  careeros:local
```

Verify `/api/health` and the intended OAuth/account/AI flows on that environment before any cutover. Container execution on an external host is an operator procedure, not a deployment verified by this repository preparation. The current in-memory AI rate limiter needs a shared replacement before multi-instance deployment.

## Scope, security and sources

The learning library contains 21 short introductions, not a complete academy or code-execution platform. Opportunities link to two official internship directories, not a live vacancy feed. Applications and email are not automatically submitted or sent.

Read the [content scope](docs/content-scope.md), [source and asset provenance](docs/sources.md), [setup guide](docs/setup.md), and [full QA report](docs/qa-report.md). Secrets, database dumps, user records, installed dependencies and generated build output are not part of the source export. `.gitignore` excludes `.env` and `.env.*` while retaining the blank `.env.example`.
