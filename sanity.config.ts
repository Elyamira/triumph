import 'dotenv/config';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas';
export default defineConfig({
  name:'triumph-studio', title:'Triumph Chiropractic',
  projectId:process.env.SANITY_STUDIO_PROJECT_ID || 'replace-with-project-id',
  dataset:process.env.SANITY_STUDIO_DATASET || 'production',
  plugins:[structureTool()], schema:{types:schemaTypes},
});
