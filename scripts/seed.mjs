/**
 * Script de seed — crée tout le contenu initial dans Sanity.
 * Usage : node scripts/seed.mjs
 * Prérequis : SANITY_WRITE_TOKEN dans .env.local
 */
import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Charger .env.local
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  fs.readFileSync(envPath, 'utf-8')
    .split('\n')
    .forEach((line) => {
      const [k, ...v] = line.split('=');
      if (k?.trim() && v.length) process.env[k.trim()] = v.join('=').trim();
    });
}

const token = process.env.SANITY_WRITE_TOKEN;
if (!token) {
  console.error('❌  SANITY_WRITE_TOKEN manquant dans .env.local');
  console.error('    → https://www.sanity.io/manage → projet gusdgs88 → API → Tokens → Add API token (Editor)');
  process.exit(1);
}

const client = createClient({
  projectId: 'gusdgs88',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
});

// ─── Helpers Portable Text ────────────────────────────────────────────────────

let _k = 0;
const k = () => `k${++_k}`;

const p = (text) => ({
  _type: 'block', _key: k(), style: 'normal', markDefs: [],
  children: [{ _type: 'span', _key: k(), text, marks: [] }],
});

const bullet = (children) => ({
  _type: 'block', _key: k(), style: 'normal', listItem: 'bullet', level: 1, markDefs: [],
  children: Array.isArray(children)
    ? children
    : [{ _type: 'span', _key: k(), text: children, marks: [] }],
});

const bold = (text) => ({ _type: 'span', _key: k(), text, marks: ['strong'] });
const span = (text) => ({ _type: 'span', _key: k(), text, marks: [] });

const section = (heading, body, opts = {}) => ({
  _type: 'pageSection', _key: k(),
  heading,
  body,
  imagePosition: opts.imagePosition ?? 'none',
  ...(opts.cta ? { cta: { _type: 'cta', ...opts.cta } } : {}),
});

// ─── Documents ────────────────────────────────────────────────────────────────

const documents = [

  // ── Paramètres du site ──────────────────────────────────────────────────────
  {
    _id: 'siteSettings',
    _type: 'siteSettings',
    phone: '07 66 10 82 70',
    email: 'laury.diet@gmail.com',
    address: "19 allée de la liberté, 34160 Saint-Drézéry\n(cabinet d'ostéopathie, 2ème porte)",
    hours: [
      { _key: k(), day: 'Jeudi',    time: '14h - 19h30' },
      { _key: k(), day: 'Vendredi', time: '8h30 - 19h30' },
      { _key: k(), day: 'Samedi',   time: '8h30 - 12h' },
      { _key: k(), day: '',         time: 'Sur rendez-vous uniquement' },
    ],
    calComLink: 'laury-dernoncourt/consultation',
    formspreeId: 'xpwzabcd',
  },

  // ── Page : Accueil ──────────────────────────────────────────────────────────
  {
    _id: 'page-accueil',
    _type: 'page',
    title: 'Accueil',
    slug: { _type: 'slug', current: 'accueil' },
    seoTitle: 'Laury Dernoncourt | Diététicienne nutritionniste — Saint-Drézéry (34)',
    seoDescription:
      'Laury Dernoncourt, diététicienne nutritionniste à Saint-Drézéry (34). Suivi nutritionnel personnalisé, perte de poids, TCA, pathologies chroniques. Consultations cabinet, en ligne ou à domicile.',
    sections: [
      section(
        'Diététicienne nutritionniste',
        [p("Professionnelle de santé inscrite à l'Agence Régionale de Santé. Consultations à Saint-Drézéry, en ligne ou à domicile.")],
        { cta: { label: 'Prendre rendez-vous', href: '/honoraires' } },
      ),
      section(
        'À propos',
        [p("Après 10 années dans la formation professionnelle, Laury a souhaité remettre l'humain au cœur de son métier. Pas de régimes restrictifs — le plaisir de manger avant tout.")],
        { cta: { label: 'En savoir plus', href: '/qui-suis-je' } },
      ),
    ],
  },

  // ── Page : Consultations ────────────────────────────────────────────────────
  {
    _id: 'page-consultations',
    _type: 'page',
    title: 'Consultations',
    slug: { _type: 'slug', current: 'consultations' },
    seoTitle: 'Consultations diététiques | Laury Dernoncourt',
    seoDescription: 'Consultations diététiques individuelles à Saint-Drézéry, en ligne ou à domicile. Première consultation et suivi personnalisé.',
    sections: [
      section(
        'Déroulement des consultations',
        [p("Les consultations ont lieu au cabinet à Saint-Drézéry (19 allée de la liberté), en ligne ou à domicile dans un rayon de 10 km environ.")],
        { cta: { label: 'Prendre rendez-vous', href: '/honoraires' } },
      ),
      section('Consultation initiale', [
        p("Lors du premier rendez-vous, un bilan nutritionnel est réalisé. Évaluation des besoins, discussion des habitudes alimentaires sans tabou, définition des objectifs."),
      ]),
      section('Consultations de suivi', [
        bullet("Accompagnement aux courses ou organisation au quotidien"),
        bullet("Travail sur l'alimentation émotionnelle"),
        bullet("Travail sur les sensations corporelles de faim et rassasiement"),
        bullet("Accompagnement pour mieux gérer les repas (sorties, fêtes, pathologies...)"),
        bullet("Nombre de séances et périodicité définis ensemble"),
      ]),
      section(
        'Mon approche',
        [p("Partager son alimentation n'est pas anodin. Chaque séance se déroule en toute bienveillance, sans jugement. L'objectif est de trouver une alimentation qui allie plaisir et santé, et de mener à une autonomie dans les choix alimentaires. Disponibilité entre les séances pour les questions pratiques.")],
        { imagePosition: 'right' },
      ),
    ],
  },

  // ── Page : Prévention ───────────────────────────────────────────────────────
  {
    _id: 'page-prevention',
    _type: 'page',
    title: 'Actions de prévention',
    slug: { _type: 'slug', current: 'prevention' },
    seoTitle: 'Actions de prévention en nutrition | Laury Dernoncourt',
    seoDescription: 'Ateliers nutrition, interventions en entreprise, collectivités et EHPAD. Laury Dernoncourt, diététicienne à Saint-Drézéry.',
    sections: [
      section(
        'Vous êtes professionnel ?',
        [
          p('Différentes actions de prévention selon vos besoins, public et budget :'),
          bullet("Ateliers collectifs thématiques : idées reçues sur l'alimentation, manger avec un petit budget, réduire sa consommation de viande"),
          bullet("Animation collective nutrition"),
          bullet("Consultations individuelles pour les membres de l'équipe"),
        ],
        { cta: { label: 'Me contacter pour un devis', href: '/contact' } },
      ),
      section('Collectivités', [
        p("Création de plans alimentaires et menus, éducation nutritionnelle auprès de différents publics."),
      ]),
      section('EHPAD', [
        p("Interventions auprès des résidents (dépistage dénutrition, ateliers culinaires), réalisation de menus, éducation nutritionnelle."),
      ]),
    ],
  },

  // ── Page : Qui suis-je ──────────────────────────────────────────────────────
  {
    _id: 'page-qui-suis-je',
    _type: 'page',
    title: 'Qui suis-je ?',
    slug: { _type: 'slug', current: 'qui-suis-je' },
    seoTitle: 'Qui suis-je ? | Laury Dernoncourt — Diététicienne',
    seoDescription: "Diététicienne nutritionniste inscrite à l'ARS, numéro ADELI 349505487. Reconversion professionnelle, approche bienveillante et sans régimes.",
    sections: [
      section(
        'Laury Dernoncourt — Diététicienne nutritionniste',
        [p("Reconversion après 10 ans dans la formation professionnelle. Prise en charge personnalisée, rééquilibrage autour des sensations corporelles, plaisir de manger. Accompagnement TCA en collaboration avec d'autres professionnels de santé.")],
        { imagePosition: 'right' },
      ),
      section("Diététicienne ou nutritionniste ?", [
        p("Le diététicien est un professionnel de santé ayant obligatoirement obtenu un BTS en diététique, inscrit auprès de l'ARS (numéro ADELI 349505487). Le terme \"nutritionniste\" n'est soumis à aucune réglementation."),
      ]),
      section('Diplômes et formations', [
        bullet('BTS diététique'),
        bullet('Diplôme Universitaire Troubles du Comportement Alimentaire (DIU TCA 2024-25)'),
        bullet('Certificat ETP — Éducation Thérapeutique du Patient'),
        bullet('Formation alimentation en pleine conscience'),
        bullet("Formation régime pauvre en FODMAPs (Syndrome de l'Intestin Irritable)"),
        bullet("Formation thérapie d'acceptation et d'engagement (ACT) — gestion du poids"),
      ]),
      section('Professionnelle de santé', [
        bullet("Inscrite à l'Agence Régionale de Santé — numéro ADELI 349505487"),
        bullet("Coordinatrice des actions de prévention — Médecine préventive, Université de Montpellier"),
        bullet("Membre de l'association MIAMUSE (interventions nutrition en milieu scolaire et collectivités)"),
      ]),
    ],
  },

  // ── Articles de blog ────────────────────────────────────────────────────────
  {
    _id: 'post-detox-rentree',
    _type: 'post',
    title: 'Une détox pour la rentrée ?',
    slug: { _type: 'slug', current: 'detox-rentree' },
    publishedAt: '2024-09-02T08:00:00Z',
    excerpt: 'Et si on se lançait dans une détox en ces temps de rentrée ? Avant de vous lancer, voici ce que dit vraiment la science sur ces cures.',
    body: [
      p("Chaque année à la rentrée, les promesses de « détox » fleurissent partout. Jus verts, cures de 3 jours, jeûnes intermittents… Mais votre corps a-t-il vraiment besoin d'aide pour « se détoxifier » ?"),
      p("La réponse est non. Votre foie, vos reins et votre système lymphatique s'en chargent en permanence, efficacement et gratuitement. Aucun jus de céleri ne fait mieux qu'un foie en bonne santé."),
      p("Ce qui est utile en revanche, c'est de profiter de la rentrée pour reprendre de bonnes habitudes : plus de légumes, moins d'alcool, des repas structurés. Pas de magie, juste du quotidien."),
    ],
    seoTitle: 'Détox pour la rentrée : mythe ou réalité ? | Blog nutrition',
    seoDescription: "Les cures détox sont-elles vraiment utiles ? Une diététicienne vous explique ce que dit la science et ce qui fonctionne vraiment pour la rentrée.",
  },
  {
    _id: 'post-10-idees-recues',
    _type: 'post',
    title: '10 idées reçues sur l\'alimentation',
    slug: { _type: 'slug', current: '10-idees-recues-alimentation' },
    publishedAt: '2024-10-15T08:00:00Z',
    excerpt: 'Les glucides font grossir, les produits light sont bons pour la santé, le petit-déjeuner est indispensable… Démêlons le vrai du faux.',
    body: [
      p("L'alimentation est un domaine où circulent beaucoup d'idées reçues. En voici dix parmi les plus répandues."),
      p("1. « Les glucides font grossir » — Faux. Ce sont les excès caloriques globaux qui font grossir, pas les glucides en particulier. Le riz, les pâtes ou le pain complet ont tout à fait leur place dans une alimentation équilibrée."),
      p("2. « Manger le soir fait grossir » — Faux. Ce qui compte c'est le total sur la journée, pas l'heure à laquelle vous mangez."),
      p("3. « Les produits light sont recommandés pour maigrir » — Mitigé. Ils contiennent moins de sucre ou de matières grasses, mais peuvent entretenir le goût du sucre et ne pas rassasier autant."),
      p("La liste est longue. L'essentiel : méfiez-vous des affirmations absolues en nutrition, et consultez un professionnel de santé pour des conseils adaptés à votre situation."),
    ],
    seoTitle: '10 idées reçues sur l\'alimentation | Blog nutrition diététique',
    seoDescription: "Glucides, repas le soir, produits light… une diététicienne démêle le vrai du faux sur 10 idées reçues très répandues en nutrition.",
  },
  {
    _id: 'post-alimentation-bebe',
    _type: 'post',
    title: 'Diversification alimentaire : par où commencer ?',
    slug: { _type: 'slug', current: 'diversification-alimentaire-bebe' },
    publishedAt: '2024-11-05T08:00:00Z',
    excerpt: 'Votre bébé approche des 6 mois et vous vous interrogez sur la diversification alimentaire ? Voici les bases pour démarrer sereinement.',
    body: [
      p("La diversification alimentaire est une étape clé dans le développement de votre enfant. Elle peut commencer entre 4 et 6 mois révolus, idéalement vers 6 mois selon les recommandations actuelles de l'OMS."),
      p("Par quoi commencer ? Les légumes puis les fruits sont traditionnellement introduits en premier. Chaque nouvel aliment est proposé seul pendant 2 à 3 jours pour détecter une éventuelle allergie."),
      p("La diversification menée par l'enfant (DME) est une alternative qui permet à bébé de manger des morceaux dès le départ, sous surveillance. Elle favorise l'autonomie et l'exploration sensorielle."),
      p("Dans tous les cas, pas de sel, pas de sucre ajouté, pas de miel avant un an. Et surtout, restez à l'écoute de votre enfant — chaque bébé a son rythme."),
    ],
    seoTitle: 'Diversification alimentaire bébé : guide pour bien démarrer',
    seoDescription: "Comment démarrer la diversification alimentaire de bébé ? Âge, aliments, DME… une diététicienne vous guide pas à pas.",
  },

  // ── Page : Honoraires ───────────────────────────────────────────────────────
  {
    _id: 'page-honoraires',
    _type: 'page',
    title: 'Honoraires',
    slug: { _type: 'slug', current: 'honoraires' },
    seoTitle: 'Honoraires | Laury Dernoncourt — Diététicienne',
    seoDescription: 'Tarifs des consultations diététiques. Prise de rendez-vous en ligne.',
    sections: [
      section('Honoraires', [
        p('[À renseigner par Laury — tarifs consultation initiale et suivi]'),
        p('Moyens de paiement acceptés : CB, espèces, chèques'),
      ]),
    ],
  },

  // ─── Section « Pour qui ? » (home) ─────────────────────────
  {
    _id: 'pourQuiSection',
    _type: 'pourQuiSection',
    heading: 'Pour qui ?',
    intro: "Je vous accompagne quelle que soit votre situation. Voici quelques motifs fréquents de consultation.",
    items: [
      { _key: 'tca', title: 'Troubles du Comportement Alimentaire', description: 'Anorexie, boulimie, hyperphagie, orthorexie — accompagnement doux et sans jugement.', icon: 'lightbulb' },
      { _key: 'poids', title: 'Perte et prise de poids', description: 'Retrouver un poids de forme durable, sans régimes restrictifs ni frustration.', icon: 'arrow-up' },
      { _key: 'patho', title: 'Pathologies chroniques', description: 'Diabète, maladies cardio-vasculaires, insuffisance rénale, cancer, hypertension.', icon: 'activity' },
      { _key: 'enfants', title: 'Alimentation des jeunes enfants', description: 'Diversification alimentaire, allergies, sélectivité et néophobie alimentaire.', icon: 'child' },
      { _key: 'enceinte', title: 'Femme enceinte et allaitante', description: "Nutrition adaptée pendant la grossesse et l'allaitement pour maman et bébé.", icon: 'pregnant' },
      { _key: 'gastro', title: 'Troubles gastro-intestinaux', description: "Syndrome de l'intestin irritable, MICI, reflux gastrique, constipation.", icon: 'location' },
    ],
    footerText: "Vous ne vous reconnaissez pas dans ces situations&nbsp;?",
    footerLinkLabel: 'Contactez-moi',
    footerLinkHref: '/contact',
  },
];

// ─── Exécution ────────────────────────────────────────────────────────────────

async function seed() {
  console.log('🌱 Seed Sanity en cours...\n');

  const transaction = client.transaction();
  for (const doc of documents) {
    transaction.createOrReplace(doc);
  }

  const result = await transaction.commit();
  const count = result.results?.length ?? documents.length;

  console.log(`✅ ${count} documents créés/mis à jour :\n`);
  for (const doc of documents) {
    console.log(`   ✓ ${doc._id}`);
  }
  console.log('\n🎉 Rafraîchis http://localhost:4321 pour voir le résultat.');
}

seed().catch((err) => {
  console.error('\n❌ Erreur :', err.message);
  process.exit(1);
});
