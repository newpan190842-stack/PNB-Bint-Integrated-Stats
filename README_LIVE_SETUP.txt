PNB SCHEDULE — LIVE DASHBOARD PACKAGE
====================================

WHAT IS INCLUDED
- Social counts are integrated into the existing artist profile/channel rows (no separate statistics section).
- The 24-account directory includes artist, shop/brand, agency, and family-linked accounts. All six Bint business/agency accounts are stored in Supabase (not only in the browser fallback).
- 60-second database polling fallback when the realtime socket is unavailable.
- Per-account status labels, source-observed timestamp when available, database-recorded timestamp for screenshot baselines, last successful fetch timestamp, and growth delta only for exact numeric counts.
- Existing owner-supplied profile photos and posters are preserved.
- No generated profile photos and no API secrets embedded in the website files.

SUPABASE WORK ALREADY APPLIED TO PROJECT jevvjiiofalvfqqptzps
- Added numeric follower_count and previous_count fields.
- Added data_status, last_attempt_at, last_success_at, last_error, source_label, and count_precision fields.
- Added pnb_follower_history and pnb_follower_refresh_runs tables.
- Enabled RLS on both new tables; history is public read-only, refresh run log has no public policy.
- Added pnb_followers and pnb_follower_history to supabase_realtime publication.
- Existing screenshot baselines remain labelled as reference counts; Bint business baselines were added from the supplied screenshots. They were NOT converted from K/M shorthand into invented exact numbers.
- Current directory: 24 accounts total. 22 accounts require provider API credentials/approved access; 2 Shopee shop accounts have no verified public follower-count API connected. Counts supplied by screenshots remain reference baselines until a successful provider fetch is recorded.

IMPORTANT LIMITATION
This package does NOT yet fetch fresh social-platform counts by itself. The website can receive database changes immediately, but counts only change after a verified backend fetch succeeds. No Edge Function, platform credentials, or Supabase Cron worker has been configured yet. Screenshot counts are explicitly labelled as reference values; the timestamp shown for them is the time they were recorded in the database, not the unknown screenshot capture time. Do not describe screenshot baseline counts as live.

PLATFORM ACCESS NEEDED FOR AUTOMATIC FETCHES
- YouTube: Google Cloud project with YouTube Data API v3 enabled and an API key. Public channel data can be queried by handle, but subscriberCount is rounded down to three significant figures by YouTube's API.
- X: X API v2 Bearer token / developer access. X currently charges per user resource fetched; check the current developer console before enabling automatic polling.
- Instagram: Meta Developer app and the required Graph API access. Business Discovery is limited to eligible professional accounts and an authorized professional account/token.
- Facebook: Meta Graph API access. Public Page follower metadata may require Page Public Metadata/Content Access approval; Page-owned data needs the corresponding Page permissions.
- TikTok: TikTok API v2 with user.info.stats. The target account owner must authorize the app for follower_count; public profile URLs alone are not enough for this API.
- Shopee: no verified public follower-count API has been connected. Keep this account marked unsupported unless an authorized partner/seller API is available.
- Weibo: requires developer verification, OAuth authorization, an enabled service, and may require credits. Add the exact account handle before tracking it.

SECURITY
- Never put provider tokens or private API keys in index.html, followers.js, config.js, or any public ZIP.
- Provider secrets must be stored server-side (Supabase Edge Function secrets / Vault), never in browser code.
- The existing publishable Supabase key in config.js is intended for public client access; do not replace it with a service_role key.

NETLIFY
- This is a deploy package only. It has not been uploaded to the live Netlify site by this build.
- The supplied Netlify screenshot showed the site visibility as "Private · only you". To share the website publicly, change Manage > Who can see it to Public, then deploy the ZIP contents to the existing site.

REAL-TIME MEANING
- Supabase Realtime: pushes database row changes to the website immediately.
- Browser fallback polling: checks the Supabase tables every 60 seconds when the Realtime socket is unavailable.
- Social count collection: should run on a schedule (the requested cadence is every 3 hours) using approved provider APIs. This is periodic polling, not second-by-second live counts; most social platforms do not provide follower-count webhooks.
- Each profile row distinguishes the platform-observed/fetched time from the time the screenshot baseline was entered into the database. If the original screenshot has no visible timestamp, the site says so instead of inventing one.
