export type ChangelogEntry = {
  date: string;
  version: string;
  items: string[];
};

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-12-11",
    version: "0.0.42",
    items: [
      "Phase B delivery: admin verification checklist in nursing-edge/scripts/phase-b-manual-checklist.md; admin vitest for learner directory filter labels and infinite-scroll dedupe",
      "Deploy admin (and status site when changelog changes) so Accounts, Learners combobox, and infinite-loading tables match learner APIs from 0.0.39–0.0.41",
      "Manual pass: B1–B2 nav and routes, B4 Accounts learners table and Learners selection without URL params, B5 scroll loading on Links, Teaching, Learning Evidence, and learner timeline",
    ],
  },
  {
    date: "2026-12-10",
    version: "0.0.41",
    items: [
      "Admin infinite loading: shared useInfiniteAdminLoad hook (IntersectionObserver sentinel, abort on filter change, dedupe by id, Retry on error)—no Load more button",
      "GET /api/admin/link-decisions and GET /api/admin/teaching-decisions accept cursor, limit, and server-side decision filters; links also filter by kind (clinical vs physiology)",
      "GET /api/admin/learning-evidence returns paginated rows with keyset cursor; first request includes matched-attempt summary and topics, scroll requests append rows only",
      "Admin Content Imports Links and Teaching tabs and Learning Evidence table load pages as you scroll; learner Activity timeline on /learners pages the timeline API instead of fetching all pages up front",
      "Deploy learner and admin together for cursor APIs; status site documents 0.0.41. Next: B6 verification checklist and admin delivery",
    ],
  },
  {
    date: "2026-12-09",
    version: "0.0.40",
    items: [
      "LearnersDirectoryProvider in admin console layout: loads GET /api/admin/learners once when the session is ready, holds selected learner in memory (no URL params), reload() after a successful manual grant",
      "Accounts page: Learners table (email, name, entitlement status, created) replaces the old grants list; row click or menu opens /learners with that learner preselected; table grows on scroll from the in-memory directory",
      "Learners page: searchable combobox filters the directory by email and name (useDeferredValue); profile loads from GET /api/admin/learners/profile; direct visit shows empty state until a learner is chosen",
      "Deploy admin with learner APIs from 0.0.39 to use the Accounts and Learners UI",
    ],
  },
  {
    date: "2026-12-04",
    version: "0.0.39",
    items: [
      "Learner admin APIs: GET /api/admin/learners returns the learners directory with entitlement status (Purchased, Granted, Expired, Revoked, No access) plus pending manual grants shown as Granted (not registered) with no profile link",
      "GET /api/admin/learners/profile?email= returns identity, access and Calibration summaries, and activity counts without the timeline; GET /api/admin/learners/timeline?email=&cursor=&limit= paginates activity newest first with keyset cursors",
      "GET /api/admin/access-grants list retired; POST manual grant unchanged. Admin Learners search uses profile plus paginated timeline",
      "Admin Accounts page: the old Recent grants list is replaced by a Learners table (email, name, status, created) loaded from GET /api/admin/learners; it reloads after a manual grant, and the Accounts page no longer sends GET to /api/admin/access-grants",
      "Deploy learner and admin together to apply these changes; next is the shared learners directory, Learners combobox, and infinite loading",
    ],
  },
  {
    date: "2026-12-03",
    version: "0.0.38",
    items: [
      "Admin navigation: Dashboard, Accounts, Contents (Train), Evidence, and System (Database, Audit); Learners is no longer a top-level nav item—Accounts stays highlighted on the learners page",
      "Admin mobile nav uses inline icon buttons with accessible names and keyboard-friendly Contents and System dropdowns; Overview is labeled Dashboard",
      "Admin routes Manual access to /accounts and Content Imports to /train; old /access and /imports paths are not redirected",
      "Deploy admin when ready to pick up nav and route changes; learner directory APIs and Accounts learners table are next",
    ],
  },
  {
    date: "2026-12-02",
    version: "0.0.37",
    items: [
      "Learner question-bank feature renamed Practice to Train: routes /train and /train/session, nav label Train, session type TRAIN in MongoDB and APIs, and home actions start-train; old /practice paths are not redirected",
      "Admin copy and evidence filters use Train; learner admin summary reports train_sessions instead of practice_sessions",
      "Operator cutover: deploy learner and admin together after sessions.type is TRAIN only; verification is distinct types TRAIN, REVIEW, and CALIBRATION with zero PRACTICE rows",
    ],
  },
  {
    date: "2026-11-30",
    version: "0.0.36",
    items: [
      "December client testing prep on the learner app: View Results on the last question ends the session and opens Results; ended Train and Review pages keep session aggregates and add a per-question read-only breakdown from saved attempts",
      "Review when nothing is due now uses saved cycle history and What Happens Next instead of always showing the new-learner message; due-but-unavailable cases use clearer copy",
      "Admin Content Imports: Clear all wipes the question bank, import batches, relationship data, and review schedules; every active learner session is ended first; modal No or Yes, type CLEAR, and checkboxes for calibration records, learner exposures, and import audits",
      "Admin ops and auth: signed-in admins and learners redirect off public entry pages; database backup job polling no longer lists Blob on idle pages; all active admins may backup, restore, and export learners; pending admin approvals stay Super Admin only",
    ],
  },
  {
    date: "2026-11-25",
    version: "0.0.35",
    items: [
      "Developer Complete milestone: learner Train, Review, Results, and Progress; admin Overview, Learners, Learning Evidence, Content Imports with publish and link/teaching Approve, Audit, learner export, and Super Admin Database backup/restore",
      "Handoff package in nursing-edge/scripts/developer-complete-handoff and client message in nursing-edge/scripts/client-update-developer-complete-2026-11-25.md; Wed gate test run 417 passed with 24h Repair and 72h Confirmation in production delay constants",
      "Imported directed links and Review teaching remain unapproved until the client acts in admin; Train launch still requires mvp_eligible at least 2,000 published questions per the eligibility report",
    ],
  },
  {
    date: "2026-11-23",
    version: "0.0.34",
    items: [
      "Monday Developer Complete track: Review Repair delay reset to 24 hours and Confirmation to 72 hours in the learner app; Review active window restored to 14 days with a 24-hour expiry-near band for Progress outlook",
      "Full nursing-edge unit suite on this machine: 412 passed with five documented workbook ENOENT skips; invariants and review-outlook delay expectations green",
      "Launch scenario and release-walkthrough notes updated in nursing-edge/scripts for staging when the client is ready",
    ],
  },
  {
    date: "2026-11-20",
    version: "0.0.33",
    items: [
      "Friday launch scenario gate (week of 16 Nov): paid or manual-grant access, revoked access blocking Train and Review, Train commit flow, Review from due cycles, read-only admin Overview and Learning Evidence, and pre-commit player safety traced in unit tests with notes in nursing-edge/scripts/launch-scenarios.md",
      "Restore resume evidence unchanged: dev clone drill verification passed with the same ACTIVE session and attempt totals after restore; operators use Super Admin Database Blob backup and restore per mongodb-restore.md",
      "Developer Complete remains 25 Nov: reset Repair and Confirmation test delays to 24h and 72h on 23 Nov, then end-to-end staging walkthrough and packaged handoff; client update draft in nursing-edge/scripts/client-update-draft-2026-11-20.md",
    ],
  },
  {
    date: "2026-11-19",
    version: "0.0.32",
    items: [
      "Accessibility week (Thursday): contrast pass on the teal and navy palette; commit and interview errors use #9B2C2C; text links on white prefer #08666C",
      "Train and Review question flow: confidence and answer selection show border, weight, and semibold label cues—not color alone; six-state copy stays text-only; narrow (~390px) layout uses full-width actions, break-words on stem and options",
      "Admin import FilterMenu and question jump controls at 48px touch height; baseline and calibration secondary buttons aligned to dark teal; Developer Complete notes in nursing-edge/scripts/accessibility-contrast-mobile.md",
    ],
  },
  {
    date: "2026-11-18",
    version: "0.0.31",
    items: [
      "Accessibility week (Wednesday): screen-reader labels and roles on learner Train/Review question flow (MCQ/SATA fieldsets, confidence radios, support skip, end-session dialog) plus polite post-commit announcements that state outcome and confidence without reading full rationales",
      "Admin document titles for Overview, imports, learners, audit, learning evidence, database, and access; filter panels and table FilterMenu controls have discernible names",
      "Pre-commit player safety reaffirmed in player-question and player-load tests; notes and limits for Developer Complete in nursing-edge/scripts/accessibility-screen-reader.md",
    ],
  },
  {
    date: "2026-11-17",
    version: "0.0.30",
    items: [
      "Accessibility week (Tuesday): keyboard tab order and visible focus rings on learner Home, Train, Review, and Progress shells, plus admin sign-in nav, Content Imports, Learners, Overview, Audit, and Database backup flows",
      "Skip-to-main-content links on learner and admin app shells; global :focus-visible styling and scroll margin so focus is not hidden under sticky headers",
      "Dialogs and confirmations (end session, question detail, database backup/restore, job overlay) trap focus while open and return focus to the control that opened them when closed; known limits are listed in nursing-edge/scripts/accessibility-keyboard-focus.md for Developer Complete notes",
    ],
  },
  {
    date: "2026-11-16",
    version: "0.0.29",
    items: [
      "Super Admin Database page: backup and restore the learner MongoDB database to private Vercel Blob archives (manifest collections, NDJSON, validate before restore, type backup name to confirm)",
      "Backup and restore runbooks and the week-of-9-Nov security checkpoint now treat Admin Blob as the operator path; local mongodump and mongorestore scripts are optional engineering tools only",
      "Shopify webhooks and production Vercel env (MongoDB, session secrets, Blob) confirmed by the client; security week gate closed with Developer Complete still ahead on the overall plan",
    ],
  },
  {
    date: "2026-11-13",
    version: "0.0.28",
    items: [
      "Friday security checkpoint (v5.1 Gates 26 and 27): dev and prod database naming, backup manifest, and a successful dev restore drill are documented; ops must verify MONGODB_DB_NAME before any destructive import or restore",
      "Admin API CORS reflects only origins listed in ADMIN_ORIGIN; learner session cookies use Secure in production; Shopify webhooks stay rejected until SHOPIFY_WEBHOOK_SECRET is set and HMAC verifies",
      "Unit tests cover pre-commit payloads, admin and learner route auth, and the checkpoint controls. Two invariants.test.ts delay cases remain expected until 23 November. Live Shopify revoke and restore proof is deferred until store credentials are on Vercel",
    ],
  },
  {
    date: "2026-11-10",
    version: "0.0.27",
    items: [
      "Unit tests lock pre-commit player payloads: open and held-feedback question JSON stays stem and safe options only; answer keys, rationales, and post-commit teaching stay off the wire before commit",
      "Train and Review pages load question content only through the trimmed server projection, not a full question version document",
      "Every sensitive admin API route requires an active admin session; learner Train, Review, Baseline, commit, draft, interview, and session control routes bind work to the signed-in learner, not a client-supplied session or learner id",
    ],
  },
  {
    date: "2026-11-09",
    version: "0.0.26",
    items: [
      "The learner API resolves MongoDB database name from MONGODB_DB_NAME, or from the database segment in MONGODB_URI when set, instead of always using a single hard-coded name",
      "nursing-edge and nursing-edge-admin .env.example document local dev vs production names; nursing-edge/docs/mongodb-environment.md describes Vercel checks and when not to run destructive imports from a laptop",
      "Admin UI still uses only the learner API for data; it does not open its own MongoDB connection",
    ],
  },
  {
    date: "2026-11-06",
    version: "0.0.25",
    items: [
      "Admin Audit lists publish, pause, delete, access grants, imports, link decisions, teaching decisions, and learner exports, with filters for actor, date, action, and outcome",
      "Operator learner export is keyed on learner id. The file has attempts, Review cycles, and Interview deliveries, and leaves out name, email, and answer keys. Each download is recorded in Audit",
      "Week-of-3-Nov gate checked in unit tests. One teaching decision records the admin, revision, and time. Imported teaching stays unapproved until Approve. Audit and export do not edit attempts, Review cycles, Interview records, or answer keys",
    ],
  },
  {
    date: "2026-11-05",
    version: "0.0.24",
    items: [
      "Admin Overview shows registered learners, active access, recent activity, Review due now, cycles near expiry, and backlog-style cycle counts. Counts only, no charts or scores",
      "Admin Learning Evidence filters committed attempts by date, topic, format, confidence, six-state, session type, and Review outcome. Accuracy is correct divided by answered, with clinical and physiology kept separate, using the same countResults formula as learner Results and Progress",
      "Both views are read-only. They do not edit attempts, Review cycles, or Interview records",
    ],
  },
  {
    date: "2026-11-04",
    version: "0.0.23",
    items: [
      "Admin Learners: search by email for a read-only snapshot of access, Calibration status, Train and Review activity counts, and a timeline of committed attempts with confidence, six-state, Review effects, Interview deliveries, and physiology support skips as skips",
      "Review Trace from a timeline entry shows the source attempt, rule set, stage, due and expiry window, pause extension, transitions, session seed and order, deferred owners, and when an approved link placed a sibling or physiology question",
    ],
  },
  {
    date: "2026-11-03",
    version: "0.0.22",
    items: [
      "Admin Content Imports has a Teaching tab. Approve or Ban records the admin, that exact teaching revision, and the time. Imported pre-commit teaching stays unapproved until you act; Interview opens only on an approved revision for the served version",
      "Question detail on Content Imports shows permanent item, version history, publication, runtime role, and read-only learner usage: answered count, accuracy as correct divided by answered, confidence and six-state counts, and option selections by exact chosen set (including SATA)",
      "Usage math matches learner Results: same countResults formula, not a separate admin calculation",
    ],
  },
  {
    date: "2026-10-30",
    version: "0.0.21",
    items: [
      "Home and Progress show What Happens Next from saved Review cycles: what is due now, the next due time, and cycles near the end of the review window. An ended window stays in history",
      "Week-of-26-Oct gate checked in unit tests. Review still serves the original question while no alternate link is approved",
      "Repair and Confirmation stay on the short test delays until 23 November",
    ],
  },
  {
    date: "2026-10-29",
    version: "0.0.20",
    items: [
      "Progress replaces the placeholder: current accuracy uses the latest valid answer on each clinical question, not every row in the database",
      "First-to-current change uses the eight change classes from Tuesday's work",
      "Evidence by topic lists all eight topics; a topic appears only after 10 clinical answers in it, with the same accuracy formula as Results",
      "One topic accuracy chart. Physiology answers stay in a separate count",
    ],
  },
  {
    date: "2026-10-28",
    version: "0.0.19",
    items: [
      "Train and Review ended-session pages show Results from that session's own committed attempts only",
      "Assigned and answered are separate. Accuracy is correct divided by answered, not by assigned",
      "Confidence counts, six-state counts, and accuracy by confidence reconcile to the number answered. Zero answered shows a no-answer state, not 0%",
      "Train and Review Results never merge. Review keeps clinical and physiology counts separate",
    ],
  },
  {
    date: "2026-10-27",
    version: "0.0.18",
    items: [
      "Eight first-to-current change classes with correctness first, then confidence direction on unchanged correctness",
      "One comparison-compatibility rule for the same clinical identity: same question version or approved nonmaterial successor in lineage; siblings and physiology are never compared",
      "Invalid, duplicate, and excluded attempts stay out of change and progress evidence",
    ],
  },
  {
    date: "2026-10-26",
    version: "0.0.17",
    items: [
      "Large workbooks import without timing out. Each sheet is checked and saved in one batch, and audit-only sheets are skipped",
      "A timeout or failed upload shows a clear message instead of \"Failed to fetch\"",
      "Each import result has a \"Why N failed\" list that groups failed rows by sheet and reason, with example rows",
      "Workbook cells saved as inline text are read correctly instead of appearing blank",
      "If Part 2 of a split workbook is imported before Part 1, its references to Part 1 fail as mapping errors while its questions still stage. Importing Part 2 again after Part 1 stores those maps. Nothing is published or approved",
    ],
  },
  {
    date: "2026-10-26",
    version: "0.0.16",
    items: [
      "Content Imports no longer depends on exact workbook file names. Split or renamed workbooks get the right role",
      "A valid AP_ITEMS sheet marks physiology questions. Otherwise \"Sibling\" in the file name marks sibling questions, and any other workbook is clinical core",
      "The import result shows the role used and any warning. Sibling and physiology questions stay out of Train, and nothing is published or approved",
    ],
  },
  {
    date: "2026-10-16",
    version: "0.0.15",
    items: [
      "Train leaves out sibling and physiology versions. A published question with no role stays eligible, and the Calibration 35 stay reserved",
      "Content Imports has a Links tab. Approve or Ban records the admin, that exact revision, and the time",
      "Imported workbook approvals stay null. Review still shows the original question",
    ],
  },
  {
    date: "2026-10-15",
    version: "0.0.14",
    items: [
      "Physiology workbook: 450 questions stage unpublished with role AP reinforcement",
      "450 mechanisms, 450 support links, and 5 variant groups are stored; support approval stays null",
      "A physiology source-system name resolves through its topic binding. The five clinical workbooks keep their previous import path",
    ],
  },
  {
    date: "2026-10-14",
    version: "0.0.13",
    items: [
      "Clinical workbooks stage question content and store maps, directed links, topics, teaching, and evidence",
      "2,004 successor clinical versions stay staged as clinical core; 500 siblings stay staged and reserved from Train",
      "Published earlier versions stay published. Approvals stay null. A content failure does not remove a sound map",
    ],
  },
  {
    date: "2026-10-13",
    version: "0.0.12",
    items: [
      "Relationship collections and indexes for registries, maps, directed links, teaching, evidence, exposure, and roles",
      "No question rows are rewritten, and nothing is published or approved",
    ],
  },
  {
    date: "2026-10-13",
    version: "0.0.11",
    items: [
      "Admin Content Imports: delete selected staged versions that have no attempts and are not on the Calibration set",
      "A published or attempted version stays in the bank; one rejected id deletes nothing",
    ],
  },
  {
    date: "2026-09-28",
    version: "0.0.10",
    items: [
      "Admin can save a Product Owner Calibration set of exactly 35 imported question versions",
      "Ordinary Train eligibility excludes that Calibration set; the app does not guess the 35 from IDs",
      "Upload as Calibration or Set selected as Calibration; a count other than 35 is rejected",
    ],
  },
  {
    date: "2026-09-28",
    version: "0.0.9",
    items: [
      "Admin Content Imports: pause selected published versions so they leave the eligible set",
      "A paused version stays published and is not eligible until it is active again",
      "Pause is fail-closed and audited; one rejected id pauses nothing",
    ],
  },
  {
    date: "2026-09-28",
    version: "0.0.8",
    items: [
      "Admin Content Imports shows an eligibility summary: imported, published, MVP-eligible, unavailable or invalid, and unsupported interaction type",
      "The launch gate of at least 2,000 eligible questions is a report only and is not hard-coded into selection",
      "Only published, active, valid, complete MCQ or SATA versions are MVP-eligible; a later session must use that same server list",
    ],
  },
  {
    date: "2026-09-25",
    version: "0.0.7",
    items: [
      "Admin Manual access: grant Nursing Edge access to an email that has not paid; no invitation is sent",
      "A new learner receives a verification code only when that email is already paid or manually granted",
      "After verification: Terms and Privacy, one-time orientation, then Home. Train, Review, and Progress do not open questions",
      "Admin Content Imports: publish selected staged versions; learners still do not see questions",
    ],
  },
  {
    date: "2026-09-24",
    version: "0.0.6",
    items: [
      "Learner register and sign-in with first name, email, password, and an 8-digit email code",
      "A verified email that matches an unclaimed purchase links that subscription to the account",
      "The account page shows whether access is active",
    ],
  },
  {
    date: "2026-09-23",
    version: "0.0.5",
    items: [
      "A signed Shopify payment creates one unclaimed entitlement",
      "The buyer email is stored only as a hint. No learner account is created, and no card data is stored",
    ],
  },
  {
    date: "2026-09-22",
    version: "0.0.4",
    items: [
      "Checkout stays on Shopify. The app holds empty slots for the store and webhook secret and does not invent product or plan IDs",
      "No question publish",
    ],
  },
  {
    date: "2026-09-21",
    version: "0.0.3",
    items: [
      "Admin Content Imports: upload a C2 workbook; each row is validated and staged, not published",
      "Import page lists already-imported question versions for any signed-in admin after refresh or a later sign-in",
      "Prior batches are collapsed by default and expand to show batch pass/fail counts",
      "Learner content, import batches, and import lines stored in MongoDB; production reuses one database connection",
    ],
  },
  {
    date: "2026-09-18",
    version: "0.0.2",
    items: [
      "Admin register and sign-in with email, password, and 8-digit email code",
      "Super Admin is created from the backend Super Admin email; other admins stay pending until approval",
      "Admin accounts and codes stored in MongoDB (admin_users, admin_users_codes)",
    ],
  },
  {
    date: "2026-09-17",
    version: "0.0.1",
    items: [
      "Status site homepage with current service status and changelog",
      "Learner and admin apps are separate sites",
    ],
  },
];

export const SERVICE_STATUS_MESSAGE =
  "December 2026: Phase B admin is delivered—Accounts and Learners UI, cursor-backed infinite loading on Links, Teaching, Learning Evidence, and learner timelines. Deploy admin and the status site to pick up 0.0.42; learner APIs should already be live from 0.0.39–0.0.41. Publish and link or teaching approval still gate public Train launch.";
