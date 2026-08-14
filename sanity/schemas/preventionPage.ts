const iconOptions = [
  { title: '💼 Mallette (entreprise)', value: 'briefcase' },
  { title: '👥 Utilisateurs (collectivités)', value: 'users' },
  { title: '💓 Battement (santé)', value: 'activity' },
  { title: '🏠 Bâtiment', value: 'building' },
  { title: '❤️ Cœur', value: 'heart' },
  { title: '⭐ Étoile', value: 'star' },
];

export default {
  name: 'preventionPage',
  title: 'Page « Prévention »',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fieldsets: [
    { name: 'seo', title: 'SEO', options: { collapsible: true, collapsed: true } },
    { name: 'hero', title: 'Hero (bandeau du haut)' },
    { name: 'publics', title: "À qui je m'adresse" },
    { name: 'pourquoi', title: 'Pourquoi une diététicienne ?' },
    { name: 'cta', title: 'CTA final' },
  ],
  fields: [
    { name: 'seoTitle', type: 'string', title: 'Balise <title>', fieldset: 'seo' },
    { name: 'seoDescription', type: 'text', rows: 2, title: 'Meta description', fieldset: 'seo' },

    { name: 'heroEyebrow', type: 'string', title: 'Suptitre', fieldset: 'hero' },
    { name: 'heroTitle', type: 'string', title: 'Titre (retour ligne = <br/>)', fieldset: 'hero' },
    { name: 'heroBody', type: 'text', rows: 3, title: 'Paragraphe', fieldset: 'hero' },
    { name: 'heroCtaLabel', type: 'string', title: 'Libellé bouton', fieldset: 'hero' },
    { name: 'heroCtaHref', type: 'string', title: 'Cible bouton', fieldset: 'hero' },

    { name: 'publicsTitle', type: 'string', title: 'Titre section', fieldset: 'publics' },
    {
      name: 'publics',
      type: 'array',
      title: 'Publics ciblés',
      fieldset: 'publics',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string', title: 'Label' },
          { name: 'desc', type: 'text', rows: 3, title: 'Description' },
          { name: 'services', type: 'array', title: 'Services proposés', of: [{ type: 'string' }] },
          { name: 'icon', type: 'string', title: 'Icône', options: { list: iconOptions } },
          {
            name: 'color',
            type: 'string',
            title: 'Couleur de fond',
            options: { list: [{ title: 'Vert (mis en avant)', value: 'vert' }, { title: 'Neutre', value: 'neutre' }] },
            initialValue: 'neutre',
          },
        ],
        preview: { select: { title: 'label', subtitle: 'desc' } },
      }],
    },

    { name: 'pourquoiEyebrow', type: 'string', title: 'Suptitre', fieldset: 'pourquoi' },
    { name: 'pourquoiTitle', type: 'string', title: 'Titre (retour ligne = <br/>)', fieldset: 'pourquoi' },
    { name: 'pourquoiBody', type: 'text', rows: 4, title: 'Paragraphe', fieldset: 'pourquoi' },
    { name: 'pourquoiCtaLabel', type: 'string', title: 'Libellé bouton', fieldset: 'pourquoi' },
    { name: 'pourquoiCtaHref', type: 'string', title: 'Cible bouton', fieldset: 'pourquoi' },
    { name: 'pourquoiAvantages', type: 'array', title: 'Puces avantages', fieldset: 'pourquoi', of: [{ type: 'string' }] },

    { name: 'ctaSubtitle', type: 'string', title: 'Suptitre', fieldset: 'cta' },
    { name: 'ctaTitle', type: 'string', title: 'Titre', fieldset: 'cta' },
    { name: 'ctaButton1Label', type: 'string', title: 'Libellé bouton 1', fieldset: 'cta' },
    { name: 'ctaButton1Href', type: 'string', title: 'Cible bouton 1', fieldset: 'cta' },
    { name: 'ctaButton2Label', type: 'string', title: 'Libellé bouton 2', fieldset: 'cta' },
    { name: 'ctaButton2Href', type: 'string', title: 'Cible bouton 2', fieldset: 'cta' },
  ],
};
