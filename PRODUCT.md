# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no build tooling — confirmed in project docs (`CLAUDE.md`, `План_Реализации.md`): "простой HTML/CSS/JS", POST на backend-эндпоинт (added in a later phase, out of scope here).

## Users

Primary: a resident of Warsaw whose home needs repair or maintenance work (plumbing, electrical, renovation, painting) and who lands on this page to submit a request — sometimes calmly planning routine work, sometimes mid-emergency (burst pipe, no power) and in a hurry. They fill a short form with contact details and a description of the problem.

Secondary (context, not a page audience): this whole project is a portfolio demo case built by the site owner (Tim) for Upwork clients evaluating his AI-automation work. The landing page itself must read as a credible small-business site, not as a portfolio artifact.

## Product Purpose

Capture home-repair leads from Warsaw clients through a simple web form so they can be triaged automatically (by a separate AI/backend system, built in another branch) into emergency vs. standard, and routed to the right people. This surface's job is specifically to make submitting a request fast and low-friction for a possibly stressed/rushed visitor, while looking professional enough to build first-contact trust.

## Positioning

Unlike calling around or messaging a WhatsApp group and hoping someone notices, a request submitted here is picked up by an automated triage step (elsewhere in the system) that tells emergencies (burst pipe, no power) apart from routine requests (repaint a room) — so urgent problems don't sit in a queue behind non-urgent ones. The landing page itself just needs to make that submission effortless and trustworthy; it does not implement the triage.

## Operating Context

- Two intake channels exist for the overall product: this website form, and a Telegram bot (built in a separate branch/worktree). This surface only needs to own the website form.
- Backend (FastAPI + Claude classification + Airtable storage) is built in parallel in another branch and is out of scope here. `submit` on this page is currently a stub (no real network call) — it will be wired to a real endpoint in a later phase, not by this work.
- Fictional business: "FixHome Warszawa" — small home-repair/maintenance company (plumbing, electrical, renovation, painting) operating in Warsaw.

## Capabilities and Constraints

- Form fields: name, contact (phone/Telegram username), service type (Plumbing / Electrical / Renovation / Painting / Other), problem description, and an optional urgency flag the visitor can set themselves.
- Must support two languages, Russian and English, via a client-side toggle (no build step, no i18n library) — all page text must switch together, no mixed-language state. Default language on load is undecided; left to be resolved as a UX decision.
- Deliberately excluded from this project (per `CLAUDE.md`): no daily digest/cron, no auth/multi-user access, no email channel.
- No real backend integration in this phase — do not make the stub submit handler silently imply a request was actually sent anywhere.
- `mesh-background.js` is a vendored, hand-ported (React/TSX → vanilla JS) WebGL background shader originally exported from a 21st.dev "Static Mesh Gradient" (Paper Shaders, Apache-2.0 — attribution comment kept at the top of the file). Recolored to the site's own palette (steel/charcoal + muted `--led-green`, no red, no cream). Static by default (`timeScale: 0`, `cursorEnabled: false` — renders once, doesn't animate or track the pointer), owner-approved on 2026-08-11 to try even though it's a different visual register (soft/organic) than the rest of the flat/graphic panel world; still an open question whether it stays.

## Brand Commitments

- Name: "FixHome Warszawa" (fictional, invented for this demo).
- Logo: a real icon mark now exists (AI-generated, owner-approved) — a toggle-switch-on-panel icon matching the site's own circuit-breaker-panel visual world, with a green LED. Source files live in `assets/` (`logo-icon.png` 512px, `apple-touch-icon.png` 180px, `favicon-64.png`/`favicon-32.png`). Used as a small icon next to the live-text "FixHome Warszawa" wordmark (not as a replacement for the text) and as the browser favicon. No separate wordmark image — the text stays live/real webfont for crispness.
- No real photography exists — the design deliberately has no photo slots (the breaker-panel concept doesn't need them). Undecided whether real photos get added later; if so, that is new-section design work, not a placeholder swap.
- Service names and prices shown on the page are invented for this draft (owner explicitly approved making these up, since this is a portfolio demo, not a real business) — should read as plausible for a Warsaw repair company, not as verified real pricing.

## Evidence on Hand

None. No real testimonials, reviews, case studies, or customer photos exist for this fictional business. Invented service names/prices are fine (explicitly approved), but do not fabricate specific attributed customer quotes, review counts, or star ratings — those would read as false proof rather than as generic placeholder content.

## Product Principles

1. Emergency requests must never be harder to send than routine ones — the fastest path through the form should never require hunting for how to flag urgency.
2. Tone is calm, local, and professional ("деловой") — explicitly not neon/flashy (contrast with a sibling project, Nexora); this is a trades business, not a startup.
3. Language switching (RU/EN) must be complete and clean — no half-translated states.
4. Placeholder content stays plausible-but-generic; it must never masquerade as verified proof (real reviews, specific case studies).
5. This phase ships a static, self-contained page — no coupling to a backend that doesn't exist yet.
