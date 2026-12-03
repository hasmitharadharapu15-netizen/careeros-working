# CareerOS implementation plan

CareerOS connects discovery, a role-based roadmap, an introductory learning academy, projects, verified opportunity portals, professional identity, interview preparation, and an AI mentor around one student state. The existing React/Express/tRPC/Drizzle starter is preserved. Manus OAuth provides real sign-in and account creation. The managed MySQL database persists per-user state behind protected procedures; a clearly labeled browser-local demo is separate from real accounts.

Use server-side Gemini through the platform's available `gemini-3.5-flash-lite` model, selected from the live project catalog for fast, low-cost mentoring. No Gemini credential is sent to the browser. Optional direct Gemini configuration can be documented, but the available project Gemini service is the implementation target. AI errors are surfaced honestly. Rule-based readiness, skill gaps, next actions, roadmap creation and recovery work without an AI round-trip and are labeled as evidence-based planning, not AI predictions. Self-reported skills are distinguished from assessed skills. Readiness is an estimate, never a job guarantee.

## Structure

- `shared/career.ts`: state, role requirements, deterministic readiness, roadmap and recovery engines.
- `shared/catalog.ts`: foundational lessons, explanations, examples, exercises, assignments, quiz questions and guided project briefs.
- `server/careerRouter.ts`: protected load/save, quiz scoring and Gemini mentoring.
- `drizzle/schema.ts`: additive per-user career-state table; migrations are committed.
- `client/src/contexts/CareerContext.tsx`: browser demo state or authenticated server persistence, never fake authentication.
- `client/src/components/career/`: shell, dashboard, common controls.
- `client/src/pages/`: all connected module screens and account/onboarding flows.
- `docs/`: setup, source notes, QA evidence and outstanding limits.

## Design

The user's premium clean academic-tech direction is adopted as a warm editorial workspace. Off-white canvas, white cards, deep forest-teal navigation and a burnt-orange accent create a focused environment. Typography pairs Manrope headings with DM Sans body text. Spacious left-aligned page headings and an asymmetric dashboard prioritize next actions over decoration. A small north-arrow logomark suggests direction; pale green status pills, fine borders, subtle dot patterns and circular progress rings are signature elements. The desktop uses a fixed sidebar and compact header, with a mobile slide-out navigation. Motion uses short opacity and translation transitions and respects reduced motion. Brand essence: an honest, practical companion that helps students turn uncertainty into a next step. Personality: encouraging, grounded, clear. Example copy: “Your next chapter starts with one small step.” and “You do not need to have it all figured out.”

## Scope and material limits

Implement all eight module entry points with meaningful connected workflows, not placeholder buttons. The academy contains real foundational lessons across requested subjects, not a complete multi-semester curriculum. Curated official opportunity portals are not a live job feed; deadlines and eligibility remain role-specific and are not invented. A generated resume uses only supplied facts and offers a text/print export. ATS feedback is a transparent heuristic, not a third-party ATS certification. Digital Twin is a live summary of stored progress, not a predictive simulation. Email notifications, automatic job ingestion, validated certificates and production-scale multi-device concurrency are not implicitly claimed.
