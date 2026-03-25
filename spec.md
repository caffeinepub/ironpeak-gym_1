# CyberStrike BR

## Current State
A cyberpunk battle royale landing page with hero, features, characters, map, roadmap, monetization, and pre-register sections. Backend stores player registrations and contact info. No admin panel or SEO enhancements.

## Requested Changes (Diff)

### Add
- Admin panel accessible via `?admin=1` URL param (buyer link) to edit game title, tagline, social links, developer/contact info
- Backend `SiteConfig` type and `getSiteConfig` / `setSiteConfig` functions to persist admin edits
- SEO improvements: canonical tag, structured data (JSON-LD), og:image, robots meta in index.html
- On-page `?admin=1` panel with editable fields: game title, tagline, Twitter/Discord/YouTube URLs, footer copyright name
- Clear display of both links (player and admin) in footer when in admin mode

### Modify
- Backend: add `siteConfig` stable var and getter/setter
- App.tsx: read siteConfig from backend on mount, apply to rendered content; show admin overlay when `?admin=1`
- index.html: add og:image, canonical, JSON-LD structured data for better Google appearance

### Remove
- Nothing removed

## Implementation Plan
1. Update backend to store and serve `SiteConfig` (title, tagline, twitterUrl, discordUrl, youtubeUrl, copyrightName)
2. Update App.tsx to load siteConfig and apply to nav/hero/footer; add admin panel overlay with save capability
3. Update index.html with og:image, structured data
