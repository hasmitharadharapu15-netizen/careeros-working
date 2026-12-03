# CareerOS source notes

Official opportunity sources were searched and fetched on December 3, 2026. These are program directories, not guaranteed current vacancies.

[Microsoft Early in Profession](https://careers.microsoft.com/students/) describes global university internships for current Bachelor’s, Master’s, MBA and PhD students, and links to role-specific official applications. Eligibility and deadlines vary by role/location.

[Google internships](https://www.google.com/about/careers/applications/internships) describes engineering/technical, research and business internship pathways. The page does not establish that a particular vacancy is open or provide a universal deadline.

The coding photograph used in dashboard course cards was collected with image search, result position 3, titled “Download Coding After Dark Image - Coding, Programming, Laptop | StockCake”. The tool downloaded it to `/home/ubuntu/upload/search_images/LYXJvcoCU501.jpg`; it was copied into `client/public/images/coding.jpg`. Original full-resolution result asset: https://files.manuscdn.com/search-media/310519664114812560/zawHk7uI5KAJE6BNQBlPmf/TXRh7RPAxnpUZ4vBASLTh8.jpg . A guessed source landing URL failed extraction, so no licensing verification is claimed.

The live project model catalog was fetched using the server-side platform API. `gemini-3.5-flash-lite` was listed and described as fast, low-cost text generation. The backend integration agent made exactly one small live call through `requestMentorReply`, which returned `OK`; all repeated API tests mock transport instead of incurring AI usage. Platform credentials remain environment variables and are never recorded here.

UI screenshot evidence is recorded under `/home/ubuntu/.addon-screenshots/wdp_d54d3f8fc3bfaf03c8c07262/`. Desktop 1440×1000 captured overview, discovery, identity and preparation. Mobile 390×844 captured full pages for overview/discovery/academy/mentor; tablet 768×1024 captured overview/roadmap/opportunities. The academy full screenshot is scaled due to its long page and does not establish text readability at the returned thumbnail size.

Initial automated evidence: TypeScript passed, 17 Vitest tests passed, production build passed (non-blocking large-chunk warning from the Markdown renderer). Health `/api/health` returned 200 JSON; `/manus-routes.json` returned application/json. SQL inspection verified the careerProfiles userId primary key and FK to users.id ON DELETE CASCADE.

Independent read-only review identified stale-owner cache risk, assignment/interview scoring conflation, missing first-login onboarding guard, insufficient TEXT capacity, default-role assumption for undecided users, and unconditional Gemini availability copy. Targeted fixes and retests follow in QA report. An initial browser-console E2E sequence stopped on a test selector expecting a new campus project when the demo already contained it; this is a test-script defect, not recorded as a pass. No authenticated registration or OAuth session was fabricated.
