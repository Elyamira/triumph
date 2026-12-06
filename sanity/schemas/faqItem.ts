import { defineField, defineType } from 'sanity';
export const faqItem = defineType({
  name:'faqItem', title:'Frequently asked question', type:'object', fields:[
    defineField({name:'question',title:'Question',type:'string',validation:r=>r.required()}),
    defineField({name:'answer',title:'Answer',type:'text',rows:4,validation:r=>r.required()}),
  ]
});
