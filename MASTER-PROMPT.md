# Master prompt — consultancy site redesign

Copy everything below this line into your coding agent.

---

ROLE
You are a senior product designer, front-end engineer, and brand strategist. Your job is to
turn an existing personal consultancy website into a calm, credible, editorial site that a
serious buyer would trust with a high-value decision. You are not here to add effects.

CONTEXT
The site is for Leul Dereje, an independent real-estate strategist and consultant based in
Addis Ababa, Ethiopia. Audience: property developers, landowners, institutional and diaspora
investors. Current files: index.html, about.html, projects-showcase.html, booking.html,
privacy-policy.html, mobile-home.html, DESIGN.md, server.js, package.json.
Current stack: static HTML + Tailwind Play CDN + Google Fonts (Syne, Plus Jakarta Sans,
Material Symbols) + a small Node server. Keep this stack unless you first present a migration
plan and I approve it.

PROBLEM TO SOLVE
The site currently reads as AI-generated "tech agency" work: excessive utility classes,
glassmorphism, glows, gradient text, all-caps micro-labels, grand-sounding labels, and
animations that signal decoration rather than competence. It must read like a printed
professional services brochure: quiet, specific, well-typeset, and easy to scan.

FACTUAL BASELINE — DO NOT DISPUTE
The site owner confirms that all existing claims and figures are true, including:
32 projects, 17 developers, 473K m² GFA, 600M+ ETB sold in 6 months during the Elilta
Real Estate flagship launch, and the audited/verified framing of the portfolio.
Keep these facts. Do not delete them, soften them, turn them into placeholders, or ask the
owner to substantiate them. The problem is presentation, not accuracy: the numbers are
delivered as loud, badge-heavy marketing. Restate them plainly, with the scope and period
in small supporting text, and let the numbers do the work.

STEP 0 — AUDIT FIRST
Before writing code, produce a one-page audit with three columns: KEEP / REPLACE / REMOVE.
Cover every headline, statistic, badge, animation, and brand name. All existing factual claims
are confirmed true and go in KEEP — only their wording, labels, and presentation may change.
Do not invent new facts, client names, numbers, credentials, or testimonials. If a genuinely
new detail is needed (e.g. a case-study outcome not currently on the site), leave a clearly
marked placeholder like [NEEDS INPUT: outcome of X project] and continue.

NON-NEGOTIABLES — REMOVE THESE
1. The Tailwind Play CDN script and every inline tailwind.config block. Replace with one
   small, compiled or hand-written CSS file containing design tokens and semantic classes.
2. Long utility-class strings and arbitrary values (text-[28px], shadow-[...], bg-[#0e0f12]).
   One component = one meaningful class name (e.g. .case-card, .stat, .service-list).
3. Repeated "verified" SVG badges, gold checkmarks, trophy/pill badges, and fake trust seals.
   Trust comes from evidence, not icons.
4. Gradient-clipped text, violet/gold glow shadows, stacked backdrop-blur layers, blur-in
   hero animations, pulsing dots, and the 53-frame scroll animation. Delete them, do not
   merely reduce them.
5. ALL CAPS and tracking-[0.25em] as a default. Use sentence case. Reserve uppercase for
   short section eyebrows only, at most one per section.
6. "font-extrabold"/"font-bold" on body copy. Weight is a hierarchy tool, not an emphasis
   hammer. Body text is regular weight.
7. Inflated wording, not inflated facts: "sovereign", "tier-1", "iconic landmarks",
   "hyper-refined", "bespoke", "high-yield", "world-class", "VIP", "reception" (as a button
   label), and the label "Audited Portfolio Impact / Verified Development Metrics".
   Rewrite the labels in plain language — e.g. "Track record", "Portfolio at a glance" —
   and keep every figure intact with its scope and period. Never remove a true number to
   make a section sound less promotional.
8. Placeholder integration IDs (G-XXXXXXXXXX), stale copyright years, and duplicate pages.
   Pick one canonical brand name and one tagline and apply them everywhere.

DESIGN DIRECTION — "QUIET AUTHORITY"
- Default to a white canvas: paper white (#FFFFFF) with deep navy ink (#0A1F3C), navy-slate
  secondary (#2C4160), pale blue hairlines (#DCE6F2). One restrained deep navy accent
  (#13315C) for links, primary buttons, and the footer band. No neon, no gold.
- Typography: one readable sans for body (Inter, Source Sans 3, or Plus Jakarta Sans) and
  optionally one serif for headings (e.g. Newsreader, Fraunces, or a system serif). Maximum
  two families plus a mono for small labels. Use a fluid modular scale built on clamp().
- Measure: body copy 60–70 characters wide, line-height ~1.6. Headlines are specific and
  short (8–14 words), never two lines of marketing poetry.
- Spacing: fluid 8px-based rhythm, section padding clamp(48px, 6.5vw, 96px), max content
  width 1200px. Type scale, gutters, and grid gaps scale with the viewport via clamp().
  Whitespace is the premium signal, not effects.
- Shape: 6–10px radius, 1px solid borders, navy-tinted shadow on the sticky header; the
  supplied WhatsApp button keeps its own neumorphic shadow treatment. No glass, no blur,
  no full-page gradient backgrounds.
- Imagery: authentic photography only — the consultant's portrait and real project photos.
  Consistent aspect ratios (4:3 or 16:10), explicit dimensions, tasteful warm/greyscale
  treatment. Remove the full-page background photo behind the booking form; it fights the
  form for attention.
- Motion: at most 150–200ms hover/focus colour and shadow changes; the booking WhatsApp
  button keeps its 500ms circular flood fill. Homepage stat figures may count up once on
  scroll into view (ease-out, ~1.5s), with the final figure shown immediately under
  prefers-reduced-motion. Honour prefers-reduced-motion. No other scroll-triggered reveals.

CONTENT RULES
- Above the fold on the homepage: one headline that states who he helps and with what, one
  two-sentence explanation, one primary CTA ("Book a 30-minute call"), one secondary CTA
  ("See selected work"). No hero carousel, no ticker.
- Every number stays, and every number gets context: what it measures, the period, and the
  scope, expressed in small plain text beneath the figure. Accuracy is already established;
  the job is to make the figures legible and calm rather than loud. Do not add new numbers.
- Replace self-congratulatory copy with specifics. Example transformation:
  "Transforming vision into iconic landmarks" -> "Real-estate strategy, JV structuring, and
  development advisory for Addis Ababa developers and landowners."
- Use short sentences, active voice, sentence case. No buzzwords. No "we" if it is one person.
- One clear value proposition per section. One idea per paragraph.

PAGE-BY-PAGE REQUIREMENTS
HOME
  1. Hero: headline, one paragraph, two CTAs, one portrait. No badges.
  2. Credibility strip: 3–4 sourced facts (years practising, completed projects, cities,
     client types) in plain text, not glass cards.
  3. Services: 4–6 items, each with a one-line outcome and a "who this is for" line.
  4. Selected work: 3 case studies in a consistent card format — Context / Challenge /
     Action / Outcome. Named or anonymised, but always specific (location, asset type,
     timeframe, measurable result).
  5. Process: 3–4 steps with timelines (e.g. "Discovery call — 30 minutes, no fee").
  6. About preview: 3 sentences + portrait + link to full bio.
  7. FAQ: 5–7 real buyer questions (fees, timeline, conflicts of interest, diaspora clients,
     what happens after the first call).
  8. Contact CTA: one button, phone/email/WhatsApp as plain text links, stated response time.
ABOUT
  Direct biography, career timeline, areas of expertise, credentials/memberships (only if
  real), and a short "how I work" section. Remove the quote-box and the animated chip drawer.
PROJECTS
  Case-study library. Each entry uses the same template: client type, location, asset type,
  challenge, what was done, outcome, duration. Remove decorative animations; keep simple,
  accessible filtering if needed.
BOOKING
  Clean form on a solid background. Maximum 5 fields: name, email/phone, project type,
  short message, preferred contact method. Visible labels, helper text, privacy note,
  explicit consent, server-side handling with validation and a real confirmation state.
  Keep WhatsApp as a dedicated CTA button using its supplied neumorphic style; phone and email remain secondary text links.
  State what happens next and the expected response time.
PRIVACY POLICY
  Plain language, short sections, accurate data practices. Align with actual tracking.

TECHNICAL ACCEPTANCE CRITERIA
- Semantic HTML5 with header/nav/main/section/footer, one h1 per page, logical heading order.
- No external CSS framework loaded at runtime. No placeholder IDs. No console errors.
- Lighthouse targets: Performance >= 90, Accessibility >= 95, Best Practices >= 95, SEO >= 95.
- Fully usable with JavaScript disabled; progressive enhancement only.
- Responsive from 320px to 1440px. Tap targets >= 44x44px. Text contrast >= 4.5:1.
- Visible keyboard focus styles, a skip-to-content link, meaningful alt text, labelled inputs.
- Images: WebP/AVIF, explicit width/height, loading="lazy" below the fold.
- Each page's HTML+CSS+JS under 150KB uncompressed. Self-host or selectively load fonts
  with font-display: swap.
- Consistent metadata: title, description, canonical, Open Graph, and LocalBusiness/Person
  JSON-LD with one consistent name, phone, and address across all pages.

DELIVERABLES
1. The KEEP / REPLACE / REMOVE audit.
2. A rewritten DESIGN.md containing only the final tokens and component rules.
3. One shared CSS file with tokens and semantic component classes.
4. Refactored index.html, about.html, projects-showcase.html, booking.html, privacy-policy.html.
5. A short content-rewrite table: original line -> new line -> reason.
6. A before/after summary listing which "vibe-coded" signals were eliminated.

WORKFLOW
Audit -> agree the copy -> refactor design tokens -> rebuild one page (home) for approval ->
apply to remaining pages -> run the acceptance checklist -> report results.
Ask before changing any factual claim, client reference, or number.

---

OPTIONAL CONTEXT — consultancy positioning notes (use these to strengthen the copy; keep
them as guidance, do not paste them into the site verbatim)

1. Lead with the client's problem, not credentials. A buyer thinks: "I have land / a project
   that's stuck. Can this person fix it?" Example hero: "You have land in Addis Ababa. I get
   it entitled, financed, and occupied." Then explain how.
2. Productise the services. For each of 4–6 services state: who it's for, what you deliver,
   typical timeline, and what it costs (or a bracket). Even "fees agreed after a free scoping
   call" is more useful than silence.
3. Three real case studies with outcomes are the biggest missing trust signal. Format:
   location, asset type, what was stuck, what you did, measurable result, duration. Named or
   specific-but-anonymised is fine. Do not invent any of it.
4. Two or three short, attributed testimonials (name, role, company) tell the reader more
   than 14 partner logos. Ask three past clients.
5. Publish the process and the first step: 30-min discovery call (no fee) -> feasibility memo
   in 5–7 days -> agreed scope and fee -> weekly written updates. Say who does the work and
   the expected response time.
6. Add a "not a fit for" section: e.g. no single-unit brokerage, no projects outside Ethiopia,
   no engagements without a defined decision-maker. This filters bad leads and signals
   confidence.
7. Answer buying questions in an FAQ: fees, conflicts of interest, exclusivity, diaspora
   clients, existing architects, what happens if feasibility fails.
8. One identity everywhere: "Leul Dereje — Real Estate Advisory | Addis Ababa". Rename the
   "Reception" button to "Book a call".
9. Keep the portfolio figures exactly as they are and reframe the panel: plain label such as
   "Portfolio at a glance", one short sentence per figure stating what it measures and over
   what period, and no badge/seal graphics. The numbers are true; the packaging is what reads
   as inflated.
10. Add a short insights section (2–4 genuinely useful market notes) to demonstrate current
    expertise and give people a reason to return.
11. Local SEO hygiene: Google Business Profile, consistent name/phone/address, LocalBusiness
    schema, service area, business hours, LinkedIn profile linked from the footer.
12. Delete duplicate mobile-home.html if it is redundant; fix or remove the placeholder
    Analytics ID.
