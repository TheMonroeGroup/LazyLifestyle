# Implementation status

## Implemented in the GitHub feature branch
- Next.js 14 App Router, TypeScript, Tailwind theme, metadata, Supabase browser/server clients, and session-refresh middleware.
- Public editorial, category, article, store, community, profile, and about routes.
- Community board filtering, thread creation, nested replies, thread likes, and user reporting.
- Article bookmarks and a profile page showing saved stories.
- Admin dashboard with editorial draft creation/publishing/deletion, product creation/visibility, moderation report status, and newsletter CSV export.
- Affiliate click tracking endpoint and Square hosted payment-link starter endpoint.
- Newsletter endpoint with validation, honeypot, and short-lived duplicate suppression.
- RLS schema with role protection, likes/bookmarks/reports, and database-side count maintenance.
- GitHub Actions lint, typecheck, and build workflow.

## Still required before production
- The Supabase project has not been created or configured. Apply the reviewed SQL schema, configure Auth redirect URLs and OAuth credentials, and run Supabase security/performance advisors.
- Run clean-install CI and fix any lint, type, or build findings; no passing CI claim is made until GitHub reports green.
- Add durable abuse controls/CAPTCHA and double opt-in/unsubscribe lifecycle for newsletter subscriptions.
- Add reply likes, social embed administration, full product editing/image upload, article editing, and richer moderation actions (including content removal and audit history).
- Complete Square checkout with catalog mapping, taxes, shipping/digital fulfillment, webhook signature verification, refunds, and idempotent order reconciliation before accepting payments.
- Add AdSense publisher/slot IDs and consent management.
- Replace starter privacy copy with reviewed legal disclosures and real contact details.
- Complete keyboard/screen-reader and responsive accessibility review plus end-to-end tests.

No credentials or live payment capabilities are committed. Do not add secrets to Git.
