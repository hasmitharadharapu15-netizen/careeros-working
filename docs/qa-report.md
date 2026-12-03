# CareerOS QA report

**Test date:** 2026-12-03. **Environment:** Manus managed Webdev development Preview, MySQL, unauthenticated browser, with an explicitly labeled local sample workspace. This is not a production-load or authenticated-account certification.

## Executive result

**Overall delivery: PARTIAL against the full brief.** The professional responsive CareerOS sample experience, the eight module routes, introductory learning content, project and interview flows, a factual resume workflow, real Gemini server integration, MySQL personal-state code, real OAuth integration, and verification scaffolding are present. The requested full ecosystem is not complete: authentication-dependent student flows were not end-to-end testable without a real OAuth sign-in; opportunities are not a live vacancy feed; the academy is foundational; many application, code-execution, automation, and advanced-career capabilities are guidance rather than integrated external services.

The checklist below has **37 items**: **24 PASS (64.9%), 7 PARTIAL (18.9%), 5 NOT TESTED (13.5%), 1 FAIL (2.7%)**, counting all items in the denominator. These are acceptance-check statuses, not code coverage or a percentage of every sentence in the brief. **32/37 checks (86.5%) received an evaluated outcome** (PASS/PARTIAL/FAIL), and 24/32 of those were fully verified (75.0%). Partial, failed and untested items are called out explicitly; this is not a 100%-complete claim. The open high-severity mentor-rendering issue is a release blocker.

## Status legend

- **PASS** — observed or exercised with result evidence described here.
- **PARTIAL** — a bounded part was exercised, or only deterministic/unit/UI-inspection evidence exists; the broader request is not verified or is not implemented.
- **FAIL** — a reproducible defect remains after retest.
- **NOT TESTED** — no responsible end-to-end test was performed.

## Acceptance matrix

| # | Check | Status | Evidence / boundary |
|---:|---|---|---|
| 1 | TypeScript checks | PASS | Final `pnpm check` succeeded. |
| 2 | Automated test suite | PASS | Final `pnpm test`: 24/24 tests in four files passed (11 career-router, 7 platform, 1 logout, 5 shared-engine tests). |
| 3 | Production build | PASS | `pnpm build` completed successfully after final code changes; it reports a non-blocking large chunk warning from the Markdown/diagram renderer. |
| 4 | Runtime health endpoint | PASS | `GET /api/health` returned HTTP 200 `{"status":"ok"}`. |
| 5 | Page route manifest | PASS | `/manus-routes.json` returned HTTP 200 `application/json`, with all app routes listed. |
| 6 | Schema migration | PASS | `pnpm db:push` applied additive `ALTER TABLE careerProfiles MODIFY state MEDIUMTEXT`; live MySQL `SHOW COLUMNS` confirms `mediumtext NOT NULL`. Existing table and FK remain. |
| 7 | Real database persistence helpers | PASS | Inserted a uniquely named disposable QA user, created and read a state document, upserted and re-read a changed document, then deleted the user; final query confirmed fixture absence and the FK cascade removed its state. This validates direct DB helpers, not a signed-in browser session or a process-restart scenario. |
| 8 | Protected API gate | PASS | A live unauthenticated tRPC request to `career.load` returned HTTP 401/`UNAUTHORIZED`; browser auth info remained `null`, and no account/cookie was fabricated. |
| 9 | Real OAuth registration and login | NOT TESTED | A live account and OAuth callback round-trip require a user sign-in. No user credentials or authenticated test session were supplied. |
| 10 | Sample onboarding and profile-to-roadmap flow | PASS | The sample workflow stored Jordan Learner, Data Analyst, eight weekly hours and a generated personalized task list; profile/goal/hours appear consistently across modules. This is sample-only, not account onboarding. |
| 11 | Unknown-goal handling | PARTIAL | Shared-engine tests verify explicit “Exploring my options”, no invented role-specific skill gaps, and a discovery action. The browser’s “I’m not sure yet” onboarding button was not clicked during the final UI retest. |
| 12 | Role skill gaps and weighted readiness | PASS | Deterministic tests verify descending skill gap ordering, seven 0–100 dimensions, weights summing to 100, assignment notes excluded from interview readiness, and bounded scores. The tool is heuristic/self-reported, not a validated employment prediction. Resume readiness currently tops at 80/100 for that dimension, so the configured weighted total tops at 97. |
| 13 | Roadmap completion and recovery | PARTIAL | Generated-task priorities and recovery’s preservation/rescheduling of completed/overdue items are covered by unit tests; the sample shows saved generated tasks. The final UI test did not exercise the recovery button or all date-edit controls. |
| 14 | Learning content coverage | PASS | Catalog and scope doc contain one beginner foundation lesson for each of the 21 named topics; each includes prerequisites, explanations, worked example, exercise/solution, assignment and two explained quiz questions. This does not constitute a complete course or professional mastery. |
| 15 | Lesson progress | PASS | Browser marked Python complete; its progress bar and catalog count changed from one to two lessons. |
| 16 | Assignment save and revisit | PASS | Browser saved Python implementation notes, navigated to the catalog and reopened the lesson; the saved answer reappeared in the textarea. A missed hydration defect was observed, fixed in `Learn.tsx`, and retested successfully. Assignment evidence remains self-submitted and is not independently graded. |
| 17 | Quiz scoring and explanations | PASS | In sample mode, selected both catalog-correct Python answers; the UI displayed 100%, both correct-answer explanations, and a 100% latest score. The server scoring and quiz-result anti-forgery are also tested separately. |
| 18 | Server-owned quiz scores | PASS | Router tests confirm server-side scoring/persistence for the authenticated owner and confirm whole-state saves cannot forge or erase scores. |
| 19 | Project evidence workflow | PASS | Browser saved a substantive reflection on the existing Campus Resource Exchange sample project and saw the change in the shared resume. The test did not create a real external GitHub repository. |
| 20 | Official opportunity discovery/save | PASS | Browser saved the Google internships portal card. Two official portal records and dates/eligibility caveats were verified and recorded in `sources.md`. |
| 21 | Opportunity filters, individual listing deadlines, broad event catalogue | PARTIAL | Search/filter/save/guidance UI exists, but the content is only two internship portal directories. No specific current vacancy, deadline, scholarship, competition or open program is claimed. |
| 22 | Profile URL validation | PASS | In the live form, `https://evil.example/jordan` produced “GitHub must be a secure https://github.com link”; replacing it with `https://github.com/jordan-learner` and saving cleared the error. |
| 23 | Factual resume generation | PASS | Generated a resume containing the entered name, email, goal, education, explicit skills and saved project notes; no unprovided role or achievement was invented. The generated document is a draft. |
| 24 | Resume export/print file handling | PARTIAL | Download text, print/PDF and editable draft controls are present; file content and print output were not opened in a separate PDF validation pass. |
| 25 | Interview-answer workflow | PASS | Browser saved a >50-character technical interview practice response; it appears in the shared state used by readiness/context logic. Automatic interview grading is not claimed. |
| 26 | Gemini integration | PASS | The model appears in the server-side model catalog and one small live server request returned `OK`; backend tests mock upstream transport for success/error/rate-limit cases. No batch testing or comprehensive accuracy audit was done. |
| 27 | Authenticated, profile-aware Gemini conversation in a real user session | NOT TESTED | Requires a live OAuth login and real personal workspace; unavailable in this browser. Sample mode clearly prevents a simulated response from being presented as Gemini. |
| 28 | Gemini unavailable/error and rate limiting | PASS | Tests cover public configuration metadata, safe generic upstream failures, timeouts, empty responses, input/history bounds and the 10-request per-process limit. These API failures are simulated in tests. |
| 29 | Owner binding and stale-session protection | PASS | Browser state loads/saves are scoped to loaded owner ID; auth changes clear the owner cache; cross-tab auth/storage and window-focus refresh are enabled; server rejects mismatched owner IDs. Router tests cover mismatched load/save and separate owner documents. |
| 30 | Personal workspace across browser login/logout/two accounts | NOT TESTED | Code and tests inspect ownership; true multi-account browser switching needs real OAuth test identities. |
| 31 | Desktop/tablet/mobile rendering | PASS | Screenshots were reviewed at 1440×1000, 768×1024 and 390×844, covering overview plus selected module pages (Dashboard, Discover, Identity, Preparation, Roadmap, Opportunities, Learn, Mentor). This is targeted visual evidence, not an exhaustive device matrix. |
| 32 | Cross-device overflow, mobile drawer, keyboard/a11y sweep | PARTIAL | The layouts render at target widths; no final automated overflow audit, complete keyboard pass or systematic mobile-drawer test was run. |
| 33 | Browser console/network sweep | NOT TESTED | Browser JS click-through worked; prior automation snippets contained tool-realm/selector errors. A complete console/network error audit was not captured. Server logs showed expected anonymous-auth warnings and no reported server crash. |
| 34 | External security scan | FAIL | Independent scan completed: 1 open HIGH finding (WEBDEV-XSS-001). Mentor chat renders untrusted user/AI HTML through Streamdown without a restrictive HTML policy, permitting malicious active HTML to run with the student’s origin. The issue is recorded in the project Security panel. It has not been remediated or rechecked; do not publish until it is fixed and passes recheck. |
| 35 | Publish to public production | NOT TESTED | The project remains unpublished as requested; publication was not authorized. |
| 36 | Email sending, application submission, live jobs, placement automation | PARTIAL | Practical checklists/templates and official outbound links exist, but CareerOS does not auto-send emails, submit job applications or read a live opportunity feed. |
| 37 | Full-length expert academy and code execution/grading | PARTIAL | Student guidance, short lesson checks and milestone reflections exist; there is no IDE/code runner, validated aptitude certification, expert course sequence or independent project grading. |

## Manual sample-workspace click-through

The browser’s explicit sample workspace exercised the connected state path without authentication: a student profile and career direction → task list → Python lesson completion → saved assignment notes and revisit → two-question 100% quiz with explanations → existing project evidence → saved official Google internship portal → generated factual resume → interview-practice answer. The sample workspace remains browser-local. This is not the requested full real-account registration-to-interview end-to-end test.

## Known limitations and risks

- The broader eight-module ecosystem is represented, but “Internships & jobs” and “Opportunities” remain short playbooks and portal links rather than a verified vacancy marketplace. Deadlines and eligibility are location/listing specific and must be checked at official portals.
- The academy is 21 foundation lessons; it lacks comprehensive topics, coding execution, instructor feedback, and a full progression beyond introductory quiz checks.
- Resume ATS checks are transparent heuristics, not employer ATS results. Career readiness is a descriptive self-report/progress heuristic and not an employment probability; student skills are not objectively validated.
- Gemini was exercised once live; this is evidence of connectivity only, not output accuracy or reliability across student prompts. Do not paste private documents or sensitive information into the mentor.
- The request for real sign-up/login and authenticated full persistence is not end-to-end verified. Direct database helpers did pass a disposable fixture round-trip that was deleted immediately afterwards.
- In-memory rate limiting is per process, not shared across a multi-instance deployment. Use a shared limiter before horizontally scaling.
- No production load, threat-model certification, content fact-check by educators, or accessibility conformance audit was performed. The project was not published.

## Independent security review result

The separate read-only project security review completed on 2026-12-03 and reported **0 critical, 1 high, 0 medium, 0 low** open findings. **WEBDEV-XSS-001 — Malicious chat content can expose a student’s private workspace** is the reported high finding. Chat messages, including saved history, are passed to a Markdown renderer whose default raw HTML behavior can allow active embedded content. This can execute with a signed-in student’s application access after the student supplies malicious copied material or it appears in a model response. Owner-scoped database checks do not neutralize this browser-rendering risk.

**Required next action:** render user text as React plain text; disable raw HTML or use restrictive sanitization for assistant Markdown and all saved history; add malicious-HTML regression tests and rerun the project security recheck. This scan was report-only and no remediation was performed after it. The project remains unpublished.
