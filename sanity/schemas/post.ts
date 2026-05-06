export default {
  name: 'post',
  title: 'Article de blog',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Titre' },
    { name: 'slug', type: 'slug', title: 'Slug URL', options: { source: 'title' } },
    { name: 'publishedAt', type: 'datetime', title: 'Date de publication' },
    { name: 'excerpt', type: 'text', rows: 3, title: 'Résumé (liste blog)' },
    {
      name: 'mainImage',
      type: 'image',
      title: 'Image principale',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Texte alternatif' }],
    },
    {
      name: 'categories',
      type: 'array',
      title: 'Catégories',
      of: [{ type: 'reference', to: [{ type: 'category' }] }],
    },
    {
      name: 'body',
      type: 'array',
      title: "Contenu de l'article",
      of: [{ type: 'block' }, { type: 'image' }],
    },
    { name: 'seoTitle', type: 'string', title: 'Titre SEO' },
    { name: 'seoDescription', type: 'text', rows: 2, title: 'Meta description' },
  ],
  orderings: [{ title: 'Date (récent)', by: [{ field: 'publishedAt', direction: 'desc' }] }],
};
