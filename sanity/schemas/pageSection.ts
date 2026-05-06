export default {
  name: 'pageSection',
  title: 'Section',
  type: 'object',
  fields: [
    { name: 'heading', type: 'string', title: 'Titre de section' },
    { name: 'body', type: 'array', title: 'Contenu', of: [{ type: 'block' }] },
    {
      name: 'image',
      type: 'image',
      title: 'Image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Texte alternatif' }],
    },
    {
      name: 'imagePosition',
      type: 'string',
      title: "Position de l'image",
      options: {
        list: [
          { title: 'Gauche', value: 'left' },
          { title: 'Droite', value: 'right' },
          { title: 'Haut', value: 'top' },
          { title: 'Aucune', value: 'none' },
        ],
      },
      initialValue: 'none',
    },
    { name: 'cta', type: 'cta', title: "Bouton d'action (optionnel)" },
  ],
  preview: {
    select: { title: 'heading' },
    prepare: ({ title }: { title?: string }) => ({ title: title ?? 'Section sans titre' }),
  },
};
