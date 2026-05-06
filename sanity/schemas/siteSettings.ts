export default {
  name: 'siteSettings',
  title: 'Paramètres du site',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    { name: 'phone', type: 'string', title: 'Téléphone' },
    { name: 'email', type: 'string', title: 'Email' },
    { name: 'address', type: 'text', rows: 3, title: 'Adresse cabinet' },
    {
      name: 'hours',
      type: 'array',
      title: 'Horaires',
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
    {
      name: 'calComLink',
      type: 'string',
      title: 'Lien Cal.com',
      description: 'Ex: laury-dernoncourt/consultation',
    },
    {
      name: 'formspreeId',
      type: 'string',
      title: 'ID Formspree',
      description: 'Ex: xpwzabcd (la partie après formspree.io/f/)',
    },
  ],
};
