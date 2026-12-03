# CareerOS — Your Personal AI Career Companion

**From Career Confusion to Career Clarity.** CareerOS brings student profile, role exploration, readiness heuristics, a personalized learning roadmap, 21 foundation lessons, project reflections, official internship portals, factual resume drafting and interview practice into one responsive workspace. Its server-side AI mentor uses Gemini when a personal account and configured service are available.

Read the [setup and operating guide](docs/setup.md), the [QA report](docs/qa-report.md), the [content scope and limitations](docs/content-scope.md), and the [verified opportunity/source notes](docs/sources.md) before describing this as a live jobs platform or complete academy.

## Quick start

```bash
pnpm install
pnpm dev
```

Use the managed Webdev Preview when working with real project OAuth, database and Gemini credentials. See [setup and operating guide](docs/setup.md) for managed variables and production-build commands. `.env.example` contains names only; do not commit populated secrets.

## Verification commands

```bash
pnpm check
pnpm test
pnpm build
```

**Release blocker:** the independent security review found one open high-severity issue in mentor chat HTML rendering. The current revision is unpublished and should not be released until it is remediated and rechecked.

The full requirements and honest PASS/PARTIAL/FAIL/NOT TESTED results are documented in [the QA report](docs/qa-report.md). CareerOS was checkpointed in the managed source repository but is **not published** to a public production URL.
