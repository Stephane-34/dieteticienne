export default {
  name: 'testimonialsSection',
  title: 'Section « Témoignages »',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    { name: 'heading', type: 'string', title: 'Titre de la section' },
    { name: 'intro', type: 'text', rows: 2, title: 'Introduction' },
    {
      name: 'items',
      type: 'array',
      title: 'Témoignages',
      of: [{
        type: 'object',
        fields: [
          { name: 'texte', type: 'text', rows: 5, title: 'Témoignage' },
          { name: 'nom', type: 'string', title: 'Prénom / Nom' },
          { name: 'detail', type: 'string', title: 'Motif de consultation' },
        ],
        preview: { select: { title: 'nom', subtitle: 'detail' } },
      }],
    },
  ],
};
