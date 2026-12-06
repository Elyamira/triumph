import { createClient } from '@sanity/client';
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
export const sanity = projectId ? createClient({ projectId, dataset: import.meta.env.VITE_SANITY_DATASET || 'production', apiVersion: '2025-01-01', useCdn: true }) : null;
export async function getPage(slug: string) {
  if (!sanity) return null;
  return sanity.fetch(`*[_type == "page" && slug.current == $slug && !(_id in path("drafts.**"))][0]{
    title, description, intro, seoTitle, seoDescription,
    "image": heroImage.asset->url, "imageAlt": heroImage.alt,
    sections[]{title, body, bullets}, faqs[]{question, answer}
  }`, { slug });
}
