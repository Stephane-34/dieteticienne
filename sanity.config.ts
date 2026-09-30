import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas';

// Types dont il ne doit exister qu'un seul document : on les sort de la liste
// racine pour qu'ils ne soient éditables que via l'entrée dédiée ci-dessous.
// Sans ça, le Studio propose « + Créer » et des doublons apparaissent
// (cas rencontré en août 2026 : deux « Paramètres du site » concurrents).
const SINGLETONS = [
  'siteSettings',
  'consultationsPage',
  'monApprochePage',
  'quiSuisJePage',
  'preventionPage',
  'pourQuiSection',
  'testimonialsSection',
] as const;

// Chaque singleton est ouvert sur un _id fixe. siteSettings fait exception :
// son document a été recréé depuis le Studio et porte un _id généré, conservé
// tel quel pour ne pas perdre le contenu saisi par Laury.
const SINGLETON_IDS: Record<string, string> = {
  siteSettings: '97922b08-a892-4e61-b195-1b80e46915ec',
};

const singletonId = (type: string) => SINGLETON_IDS[type] ?? type;

export default defineConfig({
  name: 'laury-dieteticienne',
  title: 'Laury Dernoncourt — Diététicienne',
  projectId: 'gusdgs88',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenu')
          .items([
            S.listItem()
              .title('Paramètres du site')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId(singletonId('siteSettings'))
                  .title('Paramètres du site')
              ),
            S.divider(),
            S.listItem()
              .title('Pages')
              .child(
                S.list()
                  .title('Pages')
                  .items([
                    S.documentTypeListItem('page').title('Pages génériques'),
                    S.divider(),
                    ...(
                      [
                        ['consultationsPage', 'Page « Consultations »'],
                        ['monApprochePage', 'Page « Mon approche »'],
                        ['quiSuisJePage', 'Page « Qui suis-je »'],
                        ['preventionPage', 'Page « Prévention »'],
                      ] as const
                    ).map(([type, title]) =>
                      S.listItem()
                        .title(title)
                        .id(type)
                        .child(
                          S.document().schemaType(type).documentId(singletonId(type)).title(title)
                        )
                    ),
                  ])
              ),
            S.listItem()
              .title('Sections de l’accueil')
              .child(
                S.list()
                  .title('Sections de l’accueil')
                  .items(
                    (
                      [
                        ['pourQuiSection', 'Section « Pour qui ? »'],
                        ['testimonialsSection', 'Section « Témoignages »'],
                      ] as const
                    ).map(([type, title]) =>
                      S.listItem()
                        .title(title)
                        .id(type)
                        .child(
                          S.document().schemaType(type).documentId(singletonId(type)).title(title)
                        )
                    )
                  )
              ),
            S.divider(),
            S.documentTypeListItem('post').title('Articles de blog'),
            S.documentTypeListItem('category').title('Catégories'),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    // Filet de sécurité : même en passant par une URL directe, le Studio ne
    // propose pas de créer un second document pour ces types.
    templates: (prev) => prev.filter((t) => !SINGLETONS.includes(t.schemaType as never)),
  },
});
