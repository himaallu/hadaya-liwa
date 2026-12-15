# Changelog

All notable changes to this project are recorded here, newest first.

## 15 Dec 2026

### Fixed
- **Guided demo autoplay failed with "Sorry, something went wrong".** Vercel suspended the Blob store after the Hobby plan's monthly operations ran out, so every save failed. Storage moved to Neon Postgres (`DATABASE_URL`), with an in-memory fallback if the store fails.
- Gemini returned 503 (overloaded) on `gemini-3.5-flash-lite`. The main model is now `gemini-3.1-flash-lite`, with backup models tried in turn; the demo and chat retry a failed message.

### Changed
- **Pivoted from Wasl to Hadaya Liwa (هدايا ليوا).** Al Dhafra producers jointly fill corporate gift orders as a cooperative, instead of a visitor-to-vendor reorder link. See `docs/pivot.md`. `docs/plan.md` is kept as the Round 2 record.

### Added
- Demo mode with no keys: scripted assistant (English/Arabic), simulated producer phones at `/phones`, Vercel Blob storage, 4 sample members with demo numbers.
- Ordering agent runs on Google Gemini (`gemini-3.5-flash-lite`, set `GEMINI_MODEL` to change), with retries and a 25-second timeout.
- Working core for Milestone 3: Next.js app with pricing and allocation rules (`lib/rules.ts`), Gemini ordering agent, web chat, Twilio WhatsApp webhook, producer accept/decline, `/admin` dashboard and `/test-log` form.

## 10 Dec 2026

### Changed
- **Product renamed to Wasl (وصل, "connection").** The team renamed the product and its NFC card from "SouqLink" and "Al Dhafra Community Card" to **Wasl** and the **Wasl card**. The product, features and plan are unchanged. The repository name (`al-dhafra-souqlink`) is kept for now.

### Added
- README with product summary, plan of action and team.
- `docs/plan.md`: plan of action, architecture, test plan and metrics for Check-in 2.
- `meeting-notes/` folder for team meeting notes.
