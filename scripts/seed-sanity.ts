import 'dotenv/config';
import { createClient } from '@sanity/client';
import { pages } from '../src/content/site';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';
const token = process.env.SANITY_API_TOKEN;
if (!projectId || !token) throw new Error('Set SANITY_STUDIO_PROJECT_ID and SANITY_API_TOKEN before seeding.');
const client = createClient({ projectId, dataset, apiVersion:'2025-01-01', token, useCdn:false });

const documents = pages.map(page => ({
  _id:`page-${page.slug}`,
  _type:'page',
  title:page.title,
  slug:{_type:'slug',current:page.slug},
  description:page.description,
  intro:page.intro,
  sections:page.sections.map(section => ({
    _type:'pageSection',
    _key:section.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),
    title:section.title,
    body:section.body || [],
    bullets:section.bullets || [],
  })),
  faqs:(page.faqs || []).map(faq => ({_type:'faqItem',_key:faq.question.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),...faq})),
  seoTitle:page.seoTitle || `${page.title} | Triumph Chiropractic LDN`,
  seoDescription:page.seoDescription || page.description,
  publishedAt:new Date().toISOString(),
}));

const transaction = client.transaction();
for (const document of documents) transaction.createOrReplace(document);
await transaction.commit();
console.log(`Published ${documents.length} Triumph pages to ${projectId}/${dataset}.`);
