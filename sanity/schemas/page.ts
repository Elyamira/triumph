import { defineField, defineType } from 'sanity';
export const page = defineType({
  name: 'page', title: 'Website page', type: 'document',
  fields: [
    defineField({ name:'title', title:'Page title', type:'string', validation:r=>r.required() }),
    defineField({ name:'slug', title:'URL slug', type:'slug', options:{source:'title'}, validation:r=>r.required() }),
    defineField({ name:'description', title:'Short introduction / card description', type:'text', rows:3 }),
    defineField({ name:'intro', title:'Main introduction', type:'text', rows:5 }),
    defineField({ name:'heroImage', title:'Hero image', type:'image', options:{hotspot:true}, fields:[defineField({name:'alt',title:'Alternative text',type:'string',validation:r=>r.required()})] }),
    defineField({ name:'sections', title:'Page sections', type:'array', of:[{type:'pageSection'}] }),
    defineField({ name:'faqs', title:'Frequently asked questions', type:'array', of:[{type:'faqItem'}] }),
    defineField({ name:'seoTitle', title:'SEO title', type:'string', description:'Aim for around 50–60 characters.' }),
    defineField({ name:'seoDescription', title:'SEO meta description', type:'text', rows:3, description:'Write a useful summary, usually around 140–160 characters.' }),
    defineField({ name:'publishedAt', title:'Published', type:'datetime', description:'Only published pages appear on the public website.' }),
  ]
});
