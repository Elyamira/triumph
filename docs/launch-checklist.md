# Launch checklist

## Content and brand
- [ ] Replace all temporary stock imagery with approved, correctly sized Triumph clinic/practitioner photographs.
- [ ] Confirm Maria-Helena Farah's preferred biography, professional title, qualifications and registration details.
- [ ] Confirm whether other practitioners/staff should appear on the team page.
- [ ] Confirm all treatment descriptions, techniques and clinical FAQs with the practitioner.
- [ ] Confirm current prices, appointment types and durations.
- [ ] Confirm reception phone, WhatsApp, email, opening hours and clinic address.
- [ ] Add the real Google review profile URL and approved social profile URLs.
- [ ] Confirm all page copy and patient testimonial usage permissions.

## Route and SEO migration
- [ ] Export the complete URL list from the existing Wix website before DNS/domain cutover.
- [ ] Confirm every old route. The current Wix navigation has been followed and the rebuild preserves `/your-chiropractic-journey`, `/what-is-chiropractic-ladbrokegrove`, `/chiropractic-team-ladbrokegrove`, `/postural-biostructural-correction-chiropractor-ladbrokegrove`, `/dry-needling-chiropractic-ladbrokegrove`, `/chronic-conditions-chiropractic-ladbrokegrove`, `/acute-complaints-chiropractic-ladbrokegrove`, `/rehabilitation-chiropractic-ladbrokegrove`, `/concierge-chiropractic-w10`, `/corporate-chiropractic`, `/headaches-london`, `/tmj-pain`, `/neck-pain`, `/lower-back-pain-london`, `/pregnancy-maternity`, `/womens-health-ladbroke-grove`, `/chiropractic-faqs`, `/blog-1`, `/copy-of-lower-back-pain-1`, `/copy-of-chiropractic` and `/disclaimer`.
- [ ] Add permanent 301 redirects for any additional old paths not represented in this project.
- [ ] Confirm canonical hostname, sitemap and robots.txt in production.
- [ ] Verify page titles, descriptions, canonical URLs, Open Graph metadata and structured data.
- [ ] Connect Google Search Console and submit the new sitemap after launch.

## Booking and conversion tracking
- [ ] The current Jane App booking URL is retained as the working default. Confirm whether the practice is migrating to Cliniko; if yes, set the exact Cliniko online booking URL in `VITE_CLINIKO_BOOKING_URL`.
- [ ] Test all booking CTAs on desktop and mobile; verify they open the confirmed booking platform in a new tab.
- [ ] Add HMDG's header tracking snippet in the marked head insertion point in `src/routes/__root.tsx`.
- [ ] Add HMDG's body/noscript snippet in the marked body insertion point in `src/routes/__root.tsx`.
- [ ] Add the separate conversion snippet/configuration to Cliniko if/when the practice moves to Cliniko, using HMDG's instructions. If Jane App remains in use, confirm the available tracking integration with HMDG.
- [ ] Test booking, phone, WhatsApp and email click events in the analytics/debug tools.
- [ ] Check consent requirements and configure a compliant consent banner if the tracking stack requires it.

## Legal and privacy
- [ ] Have the clinic's data controller/legal adviser approve the privacy policy; the current page is a migration summary, not a final legal notice.
- [ ] Approve the disclaimer and cookie/tracking wording.
- [ ] Confirm consent handling for analytics and advertising tags before adding HMDG scripts.

## Quality and accessibility
- [ ] Test all routes by direct URL, refresh and internal navigation.
- [ ] Test responsive layouts at common phone, tablet and desktop widths.
- [ ] Check keyboard navigation, visible focus, headings, link names, image alt text and colour contrast.
- [ ] Check reduced-motion behaviour.
- [ ] Optimise final images (responsive sizes, WebP/AVIF where possible, sensible compression).
- [ ] Run `npm run typecheck` and `npm run build` in a network-enabled environment after dependency installation.
- [ ] Run Lighthouse and Core Web Vitals checks on the deployed site.
- [ ] Confirm 404 handling and all redirects on the actual hosting platform.
