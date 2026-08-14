export default {
  name: 'siteSettings',
  title: 'Paramètres du site',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fieldsets: [
    { name: 'contact', title: 'Coordonnées' },
    { name: 'integrations', title: 'Intégrations (Cal.com, Formspree)' },
    { name: 'zones', title: 'Zones de déplacement' },
    { name: 'footer', title: 'Pied de page' },
  ],
  fields: [
    { name: 'phone', type: 'string', title: 'Téléphone', fieldset: 'contact' },
    { name: 'email', type: 'string', title: 'Email', fieldset: 'contact' },
    { name: 'address', type: 'text', rows: 3, title: 'Adresse cabinet', fieldset: 'contact' },
    {
      name: 'hours',
      type: 'array',
      title: 'Horaires',
      fieldset: 'contact',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'day', type: 'string', title: 'Jour' },
            { name: 'time', type: 'string', title: 'Horaire' },
          ],
          preview: { select: { title: 'day', subtitle: 'time' } },
        },
      ],
    },
    { name: 'calComLink', type: 'string', title: 'Lien Cal.com', description: 'Ex: laury-dernoncourt/consultation', fieldset: 'integrations' },
    { name: 'formspreeId', type: 'string', title: 'ID Formspree', description: 'Ex: xpwzabcd', fieldset: 'integrations' },

    { name: 'zonesTitle', type: 'string', title: 'Titre du bloc', fieldset: 'zones' },
    { name: 'zonesDesc', type: 'text', rows: 2, title: 'Description', fieldset: 'zones' },
    { name: 'zonesList', type: 'array', title: 'Communes desservies', fieldset: 'zones', of: [{ type: 'string' }] },

    { name: 'footerBrand', type: 'string', title: 'Nom affiché', fieldset: 'footer' },
    { name: 'footerBrandTitle', type: 'string', title: 'Sous-titre', fieldset: 'footer' },
    { name: 'footerNotes', type: 'array', title: 'Notes complémentaires', fieldset: 'footer', of: [{ type: 'string' }] },
    { name: 'footerLegal', type: 'string', title: 'Ligne légale (bas)', description: 'Ex: © 2026 Laury Dernoncourt — …', fieldset: 'footer' },
  ],
};
