const iconOptions = [
  { title: '😊 Sourire (sans régime)', value: 'smile' },
  { title: '❤️ Cœur (bienveillance)', value: 'heart' },
  { title: '⭐ Étoile (autonomie)', value: 'star' },
  { title: '🛡️ Bouclier validé (ARS)', value: 'shield-check' },
  { title: '🎓 Diplôme (université)', value: 'graduation' },
  { title: '👥 Utilisateurs (miamuse)', value: 'users' },
  { title: '💓 Battement', value: 'activity' },
  { title: '🌱 Feuille', value: 'leaf' },
];

export default {
  name: 'quiSuisJePage',
  title: 'Page « Qui suis-je »',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fieldsets: [
    { name: 'seo', title: 'SEO', options: { collapsible: true, collapsed: true } },
    { name: 'intro', title: 'Introduction (photo + bio)' },
    { name: 'valeurs', title: 'Mon approche (valeurs)' },
    { name: 'comparison', title: 'Diététicienne vs nutritionniste' },
    { name: 'formations', title: 'Diplômes & formations' },
    { name: 'engagements', title: 'Engagements professionnels' },
  ],
  fields: [
    { name: 'seoTitle', type: 'string', title: 'Balise <title>', fieldset: 'seo' },
    { name: 'seoDescription', type: 'text', rows: 2, title: 'Meta description', fieldset: 'seo' },

    { name: 'introEyebrow', type: 'string', title: 'Suptitre', fieldset: 'intro' },
    { name: 'introName', type: 'string', title: 'Nom (H1)', fieldset: 'intro' },
    { name: 'introRole', type: 'string', title: 'Rôle / titre', fieldset: 'intro' },
    { name: 'introBio', type: 'text', rows: 5, title: 'Bio', fieldset: 'intro' },
    { name: 'introBadge', type: 'string', title: 'Badge (ex : ADELI)', fieldset: 'intro' },
    { name: 'introPhoto', type: 'image', title: 'Photo de Laury', fieldset: 'intro', options: { hotspot: true } },

    { name: 'valeursTitle', type: 'string', title: 'Titre section', fieldset: 'valeurs' },
    {
      name: 'valeurs',
      type: 'array',
      title: 'Valeurs',
      fieldset: 'valeurs',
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

    { name: 'comparisonTitle', type: 'string', title: 'Titre section', fieldset: 'comparison' },
    { name: 'comparisonDietTitle', type: 'string', title: 'Titre bloc « Diététicienne »', fieldset: 'comparison' },
    { name: 'comparisonDietText', type: 'text', rows: 3, title: 'Texte bloc « Diététicienne »', fieldset: 'comparison' },
    { name: 'comparisonNutriTitle', type: 'string', title: 'Titre bloc « Nutritionniste »', fieldset: 'comparison' },
    { name: 'comparisonNutriText', type: 'text', rows: 3, title: 'Texte bloc « Nutritionniste »', fieldset: 'comparison' },

    { name: 'formationsTitle', type: 'string', title: 'Titre section', fieldset: 'formations' },
    { name: 'formations', type: 'array', title: 'Diplômes & formations', fieldset: 'formations', of: [{ type: 'string' }] },

    { name: 'engagementsTitle', type: 'string', title: 'Titre section', fieldset: 'engagements' },
    {
      name: 'engagements',
      type: 'array',
      title: 'Engagements',
      fieldset: 'engagements',
      of: [{
        type: 'object',
        fields: [
          { name: 'titre', type: 'string', title: 'Titre' },
          { name: 'detail', type: 'text', rows: 2, title: 'Détail' },
          { name: 'icon', type: 'string', title: 'Icône', options: { list: iconOptions } },
        ],
        preview: { select: { title: 'titre', subtitle: 'detail' } },
      }],
    },
    { name: 'engagementsCtaLabel', type: 'string', title: 'Libellé bouton final', fieldset: 'engagements' },
    { name: 'engagementsCtaHref', type: 'string', title: 'Cible bouton final', fieldset: 'engagements' },
  ],
};
