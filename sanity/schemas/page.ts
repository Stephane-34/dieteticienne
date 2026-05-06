export default {
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Titre' },
    { name: 'slug', type: 'slug', title: 'Slug URL', options: { source: 'title' } },
    { name: 'seoTitle', type: 'string', title: 'Titre SEO' },
    { name: 'seoDescription', type: 'text', rows: 2, title: 'Meta description' },
    { name: 'sections', type: 'array', title: 'Sections', of: [{ type: 'pageSection' }] },
  ],
};
