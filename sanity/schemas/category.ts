export default {
  name: 'category',
  title: 'Catégorie',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Nom' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
  ],
};
