import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas';

export default defineConfig({
  name: 'laury-dieteticienne',
  title: 'Laury Dernoncourt — Diététicienne',
  projectId: 'gusdgs88',
  dataset: 'production',
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
