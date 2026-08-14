const iconOptions = [
  { title: '🏠 Bâtiment (cabinet)', value: 'building' },
  { title: '📹 Vidéo (en ligne)', value: 'video' },
  { title: '📍 Point sur carte (domicile)', value: 'map-pin' },
  { title: '💡 Ampoule', value: 'lightbulb' },
  { title: '❤️ Cœur', value: 'heart' },
  { title: '⭐ Étoile', value: 'star' },
];

export default {
  name: 'consultationsPage',
  title: 'Page « Consultations »',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fieldsets: [
    { name: 'seo', title: 'SEO', options: { collapsible: true, collapsed: true } },
    { name: 'hero', title: 'Hero (bandeau du haut)' },
    { name: 'formats', title: '3 façons de consulter' },
    { name: 'deroulement', title: 'Comment se déroulent les consultations ?' },
    { name: 'engagement', title: "Encadré « Bienveillance & disponibilité »" },
  ],
  fields: [
    { name: 'seoTitle', type: 'string', title: 'Balise <title>', fieldset: 'seo' },
    { name: 'seoDescription', type: 'text', rows: 2, title: 'Meta description', fieldset: 'seo' },

    { name: 'heroEyebrow', type: 'string', title: 'Suptitre', fieldset: 'hero' },
    { name: 'heroTitle', type: 'string', title: 'Titre principal (retour ligne = <br/>)', fieldset: 'hero' },
    { name: 'heroBody', type: 'text', rows: 3, title: 'Paragraphe', fieldset: 'hero' },
    { name: 'heroCta1Label', type: 'string', title: 'Libellé bouton 1 (rose)', fieldset: 'hero' },
    { name: 'heroCta1Href', type: 'string', title: 'Cible bouton 1', fieldset: 'hero' },
    { name: 'heroCta2Label', type: 'string', title: 'Libellé bouton 2 (contour)', fieldset: 'hero' },
    { name: 'heroCta2Href', type: 'string', title: 'Cible bouton 2', fieldset: 'hero' },

    { name: 'formatsTitle', type: 'string', title: 'Titre de la section', fieldset: 'formats' },
    {
      name: 'formats',
      type: 'array',
      title: 'Formats',
      fieldset: 'formats',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string', title: 'Nom (ex : Au cabinet)' },
          { name: 'lieu', type: 'string', title: 'Lieu' },
          { name: 'detail', type: 'string', title: 'Détail' },
          { name: 'icon', type: 'string', title: 'Icône', options: { list: iconOptions } },
        ],
        preview: { select: { title: 'label', subtitle: 'lieu' } },
      }],
    },

    { name: 'deroulementTitle', type: 'string', title: 'Titre de la section', fieldset: 'deroulement' },
    {
      name: 'consultInitiale',
      type: 'object',
      title: 'Consultation initiale (bloc 01)',
      fieldset: 'deroulement',
      fields: [
        { name: 'num', type: 'string', title: 'Numéro' },
        { name: 'title', type: 'string', title: 'Titre' },
        { name: 'subtitle', type: 'string', title: 'Sous-titre (durée)' },
        { name: 'description', type: 'text', rows: 3, title: 'Description' },
        { name: 'items', type: 'array', title: 'Points-clés', of: [{ type: 'string' }] },
      ],
    },
    {
      name: 'consultSuivi',
      type: 'object',
      title: 'Consultations de suivi (bloc 02)',
      fieldset: 'deroulement',
      fields: [
        { name: 'num', type: 'string', title: 'Numéro' },
        { name: 'title', type: 'string', title: 'Titre' },
        { name: 'subtitle', type: 'string', title: 'Sous-titre (durée)' },
        { name: 'description', type: 'text', rows: 3, title: 'Description' },
        { name: 'items', type: 'array', title: 'Points-clés', of: [{ type: 'string' }] },
      ],
    },

    { name: 'approcheEyebrow', type: 'string', title: 'Suptitre', fieldset: 'engagement' },
    { name: 'approcheTitle', type: 'string', title: 'Titre', fieldset: 'engagement' },
    { name: 'approcheBody', type: 'text', rows: 4, title: 'Paragraphe', fieldset: 'engagement' },
    { name: 'approcheNote', type: 'text', rows: 2, title: 'Note complémentaire', fieldset: 'engagement' },
    { name: 'approcheQuote', type: 'text', rows: 2, title: 'Citation', fieldset: 'engagement' },
  ],
};
