# Free shareable preview / deployment

This project uses **TanStack Start**, so deploy it as a full-stack app rather than uploading a static `dist` folder. The repository is configured for Netlify's official TanStack Start adapter.

## Option A — Netlify (recommended)

Netlify's Free plan is $0 and permits commercial projects. It currently has a 300-credit monthly hard limit; if the limit is reached, sites pause until the next monthly cycle. Check the current limits before using it for a live clinic website.

1. Create a GitHub repository for this project.
2. Unzip the project and push the contents of `triumph-chiropractic/` to the repository root. Do not commit `.env`, API tokens, or other secrets.
3. Create a free account at https://app.netlify.com/ and choose **Add new project → Import an existing project**.
4. Connect GitHub and select the repository. Netlify should read `netlify.toml`; confirm build command `npm run build` and publish directory `dist/client`.
5. In **Site configuration → Environment variables**, add only the values you actually use (see `.env.example`). For the public site, set `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` only after the Sanity project is created. Never add `SANITY_API_TOKEN` as a `VITE_` variable.
6. Deploy. Netlify will provide a shareable `*.netlify.app` URL. Send that URL to reviewers.
7. Every push to the connected production branch will trigger a new deployment. Pull requests can get separate Deploy Previews.

### Environment variables

| Variable | Needed? | Notes |
|---|---|---|
| `VITE_CLINIKO_BOOKING_URL` | Only if switching booking provider | Leave empty to keep the current Jane App booking link. Confirm the exact Cliniko URL before changing it. |
| `VITE_GOOGLE_REVIEWS_URL` | Optional | Override the existing Google reviews link. |
| `VITE_INSTAGRAM_URL` / `VITE_FACEBOOK_URL` | Optional | Add the clinic's real social profile URLs. |
| `VITE_SANITY_PROJECT_ID` | When CMS is configured | Public project ID; safe for browser use. |
| `VITE_SANITY_DATASET` | When CMS is configured | Usually `production`. |

The Studio seeding token is for local content seeding only. Keep `SANITY_API_TOKEN` private and out of the public website's browser environment.

## Option B — temporary local preview

If you only need to show the current build to someone on the same network:

```bash
npm install
npm run dev -- --host 0.0.0.0
```

For someone outside your network, use the Netlify deployment above; a local address is not a public share link.

## Before treating it as the clinic's live website

- Confirm the clinic owns/controls the domain and approves the new site.
- Have the practitioner review all clinical copy and the clinic verify contact details, opening hours, fees, biographies, photos and booking links.
- Confirm privacy policy, cookie/analytics consent, data handling and any tracking snippets with the clinic.
- Test every preserved URL and redirect, phone/WhatsApp/email link, booking CTA, mobile menu and direct page refresh.
- Configure the custom domain only after approval; keep the existing Wix site live until the replacement is checked.

## References

- Netlify TanStack Start deployment guide: https://docs.netlify.com/build/frameworks/framework-setup-guides/tanstack-start/
- Netlify Free plan and current usage limits: https://www.netlify.com/pricing/
- Vite deployment overview: https://vite.dev/guide/static-deploy
