# Triumph Chiropractic LDN

A responsive, SEO-oriented website rebuild for Triumph Chiropractic LDN. Built with React, TypeScript, TanStack Start/Router, Tailwind CSS 4 and Sanity CMS.

## What is included

- Server-rendered pages and per-route SEO metadata through TanStack Start.
- Responsive navigation, mobile menu, shared page layouts and footer.
- Home, chiropractic, team, first appointment, conditions index, pricing, reviews and contact pages.
- Dedicated condition pages for lower back pain, neck pain, headaches, pregnancy & maternity, women's health and TMJ/jaw pain.
- Corporate chiropractic landing page.
- Original indexed condition URLs retained: `/your-chiropractic-journey`, `/what-is-chiropractic-ladbrokegrove`, `/chiropractic-team-ladbrokegrove`, `/postural-biostructural-correction-chiropractor-ladbrokegrove`, `/dry-needling-chiropractic-ladbrokegrove`, `/chronic-conditions-chiropractic-ladbrokegrove`, `/acute-complaints-chiropractic-ladbrokegrove`, `/rehabilitation-chiropractic-ladbrokegrove`, `/concierge-chiropractic-w10`, `/chiropractic-faqs`, `/blog-1`, `/copy-of-lower-back-pain-1`, `/copy-of-chiropractic`, `/disclaimer`, `/lower-back-pain-london`, `/neck-pain`, `/headaches-london`, `/pregnancy-maternity`, `/womens-health-ladbroke-grove`, `/tmj-pain` and `/corporate-chiropractic`.
- Short aliases redirect to the preserved legacy slugs for the condition pages.
- Sanity schemas for page content, image/alt text, FAQs and SEO title/description; a seed script creates editable CMS documents for all local pages.
- LocalBusiness/Chiropractor and FAQ structured data, canonical URLs, sitemap and robots.txt.
- Clickable phone, email, WhatsApp and map links. Booking CTAs open a new tab. The current Jane App booking URL is retained as the working default; setting `VITE_CLINIKO_BOOKING_URL` switches all booking CTAs to Cliniko.
- HMDG header/body tracking insertion points and analytics-friendly click attributes.

## Share a free preview

The project is configured for Netlify using the official TanStack Start adapter. Follow [`docs/FREE-DEPLOYMENT.md`](docs/FREE-DEPLOYMENT.md) to connect GitHub and get a public `*.netlify.app` preview URL. Netlify Free currently has a monthly usage-credit limit, so check its current pricing before using it for a live clinic website.

## Run locally

Requires Node.js 22.12+.

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment variables

Set these in `.env` before testing the booking and CMS integrations:

```dotenv
VITE_CLINIKO_BOOKING_URL=https://YOUR-CLINIKO-BOOKING-URL
VITE_GOOGLE_REVIEWS_URL=https://YOUR-GOOGLE-REVIEWS-URL
VITE_INSTAGRAM_URL=https://www.instagram.com/YOUR-PROFILE
VITE_FACEBOOK_URL=https://www.facebook.com/YOUR-PAGE
VITE_SANITY_PROJECT_ID=yourSanityProjectId
VITE_SANITY_DATASET=production
SANITY_STUDIO_PROJECT_ID=yourSanityProjectId
SANITY_STUDIO_DATASET=production
SANITY_API_TOKEN=your-private-write-token
```

Do not prefix the Sanity write token with `VITE_`: it must never be shipped to the browser.

## Sanity CMS

1. Create a Sanity project and add its project ID to the environment variables.
2. Run `npm run studio` to open Sanity Studio.
3. Create a Sanity API token with write access and set `SANITY_API_TOKEN` locally.
4. Run `npm run cms:seed` once to create editable documents for all website pages.
5. In Studio, add the correct clinic photography and descriptive alt text, review the copy, then publish each page.
6. The frontend reads published page documents by their existing slug. Local content remains as a fallback if Sanity is not configured or a page has not been published.

Page editors can update headings, introductions, section paragraphs, bullet points, FAQs, hero images, image alt text, SEO titles and SEO descriptions. Keep each page's slug unchanged unless a deliberate redirect and SEO migration is planned.

See [`docs/route-inventory.md`](docs/route-inventory.md) for the complete original URL map and redirects.

## Preserved legacy routes

The following paths were verified from the current Wix navigation and linked pages and are retained: `/your-chiropractic-journey`, `/what-is-chiropractic-ladbrokegrove`, `/chiropractic-team-ladbrokegrove`, `/postural-biostructural-correction-chiropractor-ladbrokegrove`, `/dry-needling-chiropractic-ladbrokegrove`, `/chronic-conditions-chiropractic-ladbrokegrove`, `/acute-complaints-chiropractic-ladbrokegrove`, `/rehabilitation-chiropractic-ladbrokegrove`, `/concierge-chiropractic-w10`, `/corporate-chiropractic`, `/headaches-london`, `/tmj-pain`, `/neck-pain`, `/lower-back-pain-london`, `/pregnancy-maternity`, `/womens-health-ladbroke-grove`, `/chiropractic-faqs`, `/blog-1`, `/copy-of-lower-back-pain-1`, `/copy-of-chiropractic` and `/disclaimer`. The earlier indexed `/chiropractic` page is also retained.

The `/conditions`, `/pricing` and `/reviews` pages are additions requested for the rebuild. Shorter aliases such as `/team`, `/first-appointment`, `/contact`, `/faqs` and `/privacy-policy` redirect to the verified legacy paths.

## Routing and SEO

The existing, indexed slugs are preserved where confirmed from the live site. New supporting pages include `/conditions`, `/pricing` and `/reviews`. Before launch, compare the route list against a full URL export from the current Wix site and add 301 redirects for any further legacy URLs. Do not replace an indexed route with a new slug just for neatness.

The sitemap is at `public/sitemap.xml`. Update it whenever public routes change. The `www` hostname is used for canonical URLs; configure the hosting provider to redirect the non-www host to `https://www.triumphchiro-ldn.com`.

## Tracking and Cliniko

- Gabi/HMDG should paste the supplied header snippet into the marked head insertion point in `src/routes/__root.tsx`.
- Paste the supplied body/noscript snippet into the marked body insertion point in the same file.
- Add the separate conversion-tracking code to Cliniko using HMDG's instructions.
- Configure Google Tag Manager/Ads conversion events against the `data-analytics-event` attributes on booking, phone, WhatsApp and email links, or ask HMDG to map the equivalent events.
- Verify that booking links open a new tab and that the destination is the confirmed clinic booking platform (Jane App by default; Cliniko when configured).

## Before launch

See `docs/launch-checklist.md`. The confirmed booking-platform decision and Cliniko URL (if migrating), social profile URLs, final clinic photography, final pricing, approved biographies and tracking snippets still need to be supplied by the practice. The Google Business Profile link is prefilled and can be overridden in `.env`. Medical copy should be reviewed and signed off by the registered practitioner before publication.
