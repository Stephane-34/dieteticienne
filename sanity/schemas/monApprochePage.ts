const iconOptions = [
  { title: 'ℹ️ Info (écoute)', value: 'info-circle' },
  { title: '🍽️ Couverts (plaisir)', value: 'utensils' },
  { title: '❌ Croix (sans régime)', value: 'x-cross' },
  { title: '👥 Utilisateurs (collab)', value: 'users' },
  { title: '❤️ Cœur', value: 'heart' },
  { title: '⭐ Étoile', value: 'star' },
  { title: '🌱 Feuille', value: 'leaf' },
];

export default {
  name: 'monApprochePage',
  title: 'Page « Mon approche »',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fieldsets: [
    { name: 'seo', title: 'SEO', options: { collapsible: true, collapsed: true } },
    { name: 'intro', title: 'Introduction (hero)' },
    { name: 'principes', title: 'Ce en quoi je crois' },
    { name: 'etapes', title: 'Comment ça se passe ?' },
    { name: 'citation', title: 'Citation' },
    { name: 'cta', title: 'CTA final' },
  ],
  fields: [
    { name: 'seoTitle', type: 'string', title: 'Balise <title>', fieldset: 'seo' },
    { name: 'seoDescription', type: 'text', rows: 2, title: 'Meta description', fieldset: 'seo' },

    { name: 'introEyebrow', type: 'string', title: 'Suptitre', fieldset: 'intro' },
    { name: 'introTitle', type: 'string', title: 'Titre (retour ligne = <br/>)', fieldset: 'intro' },
    { name: 'introBody', type: 'text', rows: 3, title: 'Paragraphe', fieldset: 'intro' },

    { name: 'principesTitle', type: 'string', title: 'Titre section', fieldset: 'principes' },
    {
      name: 'principes',
      type: 'array',
      title: 'Principes',
      fieldset: 'principes',
      of: [{
        type: 'object',
        fields: [
          { name: 'titre', type: 'string', title: 'Titre' },
          { name: 'texte', type: 'text', rows: 3, title: 'Texte' },
          { name: 'icon', type: 'string', title: 'Icône', options: { list: iconOptions } },
        ],
        preview: { select: { title: 'titre' } },
      }],
    },

    { name: 'etapesTitle', type: 'string', title: 'Titre section', fieldset: 'etapes' },
    {
      name: 'etapes',
      type: 'array',
      title: 'Étapes',
      fieldset: 'etapes',
      of: [{
        type: 'object',
        fields: [
          { name: 'num', type: 'string', title: 'Numéro (ex : 01)' },
          { name: 'titre', type: 'string', title: 'Titre' },
          { name: 'texte', type: 'text', rows: 3, title: 'Texte' },
        ],
        preview: { select: { title: 'titre', subtitle: 'num' } },
      }],
    },

    { name: 'citation', type: 'text', rows: 3, title: 'Texte de citation', fieldset: 'citation' },
    { name: 'citationAuteur', type: 'string', title: 'Auteur', fieldset: 'citation' },

    { name: 'ctaSubtitle', type: 'string', title: 'Suptitre', fieldset: 'cta' },
    { name: 'ctaTitle', type: 'string', title: 'Titre', fieldset: 'cta' },
    { name: 'ctaButton1Label', type: 'string', title: 'Libellé bouton 1', fieldset: 'cta' },
    { name: 'ctaButton1Href', type: 'string', title: 'Cible bouton 1', fieldset: 'cta' },
    { name: 'ctaButton2Label', type: 'string', title: 'Libellé bouton 2', fieldset: 'cta' },
    { name: 'ctaButton2Href', type: 'string', title: 'Cible bouton 2', fieldset: 'cta' },
  ],
};
