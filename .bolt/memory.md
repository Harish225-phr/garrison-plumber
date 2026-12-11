# Project memory

## Product intent & audience

- Plumbing services website (service-business marketing site) serving the Pittsboro, NC area.
- Site was de-branded: all brand name ("Garrison"), license numbers, and physical address removed sitewide at user request; generic wording ("Plumbing Services", "we/us") used instead.

## Brand personality & voice

- Neutral, trust-focused local-service tone; avoids identifiable branding in copy.
- Trust signals handled without specifics: "Fully licensed and insured — credentials available on request."

## Visual design & UX direction

- Vite + React SPA with Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`).
- Multi-page structure exists: Home, Contact, Reviews, Service Areas, etc., with a header/footer and SEO metadata (page titles, descriptions, sitemap, robots).
- Contact page shows phone + service area rather than a map embed.

## Decisions, constraints & rationale

- No address, license number, or brand name anywhere in UI copy, page titles, SEO descriptions, sitemap, robots, or domain strings — user wants no trace in search results either.
- Google Maps embed/link removed from contact info; Reviews page link neutralized to point to Google generally (direct reviews URL pending).
- Address-level info replaced by "Pittsboro, NC" plus pointer to Service Areas page.

## Open questions & assumptions

- User may supply a direct Google reviews URL to restore on the Reviews page.
- Assumed service area remains Pittsboro, NC and surrounding areas despite de-branding.