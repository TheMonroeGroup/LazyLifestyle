# Implementation status

## Committed foundation
- Next.js 14 App Router, TypeScript, Tailwind theme, font and metadata setup.
- Supabase browser/server clients and session-refresh middleware.
- SQL schema with profiles, posts, products, forums, likes, bookmarks, newsletter, affiliate tracking, reports, and social embeds.
- Public editorial, category, article, store, community, and about routes.
- Newsletter form, affiliate redirect tracking, Square hosted payment-link endpoint, and reusable AdUnit/SocialEmbed components.
- Initial admin page with live database counts and RLS-gated access.
- Privacy and accessibility starter pages.

## Required before production
- Run the SQL in a new Supabase project and configure Auth redirect URLs and Google OAuth credentials.
- Build and test complete admin CRUD, post editor, subscriber CSV export, moderation actions, and community thread/reply creation, nested replies, likes, and reports.
- Add bookmark controls and social embed administration UI.
- Add abuse controls/rate limits/CAPTCHA for newsletter signup and public endpoints.
- Verify Square SDK version/API behavior in a clean install; configure item catalog mapping, taxes, shipping/digital fulfillment, webhooks, refunds, and idempotent order reconciliation before accepting payments.
- Add AdSense publisher/slot IDs and complete required consent/privacy disclosures.
- Add automated tests, CI, accessibility review, security review, and real end-to-end validation.
- Replace starter privacy copy with reviewed legal disclosures and real contact details.

No credentials or live payment capabilities are committed. Do not add secrets to Git.
