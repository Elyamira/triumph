# Sanity CMS setup

The frontend uses Sanity as a hosted, headless CMS. The free tier is suitable for a small clinic site; check Sanity's current plan limits before launch.

## Create the project

1. Create a project in Sanity.
2. Set `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET`, `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` in `.env`.
3. Create a private API token with write permissions and set `SANITY_API_TOKEN`. Never expose this token to the browser or commit it.
4. Run `npm run studio` to launch the editor.
5. Run `npm run cms:seed` to create documents for the current page set.

## Editing pages

Each page document includes:

- Title and existing URL slug
- Short description and page introduction
- Ordered content sections with paragraphs and optional bullet points
- Optional FAQ items
- Hero image and required alternative text
- SEO title and meta description
- Publication date

Only published documents are fetched by the public website. If a page has no published CMS document, the local TypeScript content is used as a fallback.

## Safe editing rules

- Do not change an existing slug without planning a 301 redirect.
- Keep SEO titles and descriptions unique and relevant to the page.
- Write alt text that describes the actual image, not a list of keywords.
- Use genuine clinic/team photography wherever possible. Do not imply that stock photography depicts the practitioner or clinic.
- Have the practitioner review clinical content and FAQ answers before publishing.
