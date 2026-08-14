// Icônes disponibles pour les items (mappées côté composant vers du SVG)
const iconOptions = [
  { title: '💡 Ampoule (TCA)', value: 'lightbulb' },
  { title: '⬆️ Flèche haut (poids)', value: 'arrow-up' },
  { title: '💓 Battement (pathologies)', value: 'activity' },
  { title: '👶 Enfant', value: 'child' },
  { title: '🤰 Femme enceinte', value: 'pregnant' },
  { title: '📍 Localisation (intestin)', value: 'location' },
  { title: '🥗 Salade', value: 'salad' },
  { title: '🌱 Feuille', value: 'leaf' },
  { title: '❤️ Cœur', value: 'heart' },
  { title: '⭐ Étoile', value: 'star' },
];

export default {
  name: 'pourQuiSection',
  title: 'Section « Pour qui ? »',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    {
      name: 'heading',
      type: 'string',
      title: 'Titre de la section',
      description: "Ex : « Pour qui ? »",
    },
    {
      name: 'intro',
      type: 'text',
      rows: 2,
      title: 'Introduction',
      description: 'Court paragraphe affiché sous le titre',
    },
    {
      name: 'items',
      type: 'array',
      title: "Domaines d'expertise",
      description: 'Ajouter, réordonner ou supprimer des blocs',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string', title: 'Titre du bloc' },
            {
              name: 'description',
              type: 'text',
              rows: 3,
              title: 'Description',
            },
            {
              name: 'icon',
              type: 'string',
              title: 'Icône',
              options: { list: iconOptions, layout: 'dropdown' },
            },
          ],
          preview: {
            select: { title: 'title', subtitle: 'description' },
          },
        },
      ],
    },
    {
      name: 'footerText',
      type: 'text',
      rows: 2,
      title: 'Texte de pied de section',
      description: "Ex : « Vous ne vous reconnaissez pas ? Contactez-moi »",
    },
    {
      name: 'footerLinkLabel',
      type: 'string',
      title: 'Libellé du lien dans le footer',
      description: "Ex : « Contactez-moi »",
    },
    {
      name: 'footerLinkHref',
      type: 'string',
      title: 'Cible du lien',
      description: 'Ex : /contact',
    },
  ],
};
