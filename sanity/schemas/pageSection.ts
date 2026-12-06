import { defineField, defineType } from 'sanity';
export const pageSection = defineType({
  name:'pageSection', title:'Page section', type:'object', fields:[
    defineField({name:'title',title:'Section heading',type:'string',validation:r=>r.required()}),
    defineField({name:'body',title:'Paragraphs',type:'array',of:[{type:'text',rows:4}]}),
    defineField({name:'bullets',title:'Bullet points',type:'array',of:[{type:'string'}]}),
  ]
});
