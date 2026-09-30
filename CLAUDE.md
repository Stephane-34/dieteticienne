# CLAUDE.md — dieteticienne

Instructions spécifiques à ce projet pour Claude Code.

## Stack technique

- **Astro 6** — `output: 'static'`, adapter `@astrojs/vercel`
- **Sanity v5** — CMS headless, studio intégré sur `/studio`
- **React 19** — uniquement pour `CalComEmbed.tsx` (embed Cal.com)
- **Pas de Tailwind** — CSS pur avec custom properties et BEM

## Architecture CSS

Les styles sont dans `src/styles/` et importés dans cet ordre via `global.css` :

```
tokens.css      → variables CSS (:root) — couleurs, espacements, typo, ombres
base.css        → reset + html/body/liens
layout.css      → .container, .section (+ modifiers), .hero
components.css  → .btn, .card, .pill, .icon-box, .eyebrow, .nav__*, .cta-banner…
forms.css       → .form, .form-field, .form-label, .form-input, .form-success…
blog.css        → .post-card, .category-tag, .prose
```

**Règles :**
- Styles globaux → fichiers `src/styles/`
- Styles de layout propres à une page → bloc `<style>` scopé dans le fichier `.astro`
- Nommage BEM strict : `.block`, `.block__element`, `.block--modifier`
- Si un groupe de styles apparaît 2× à l'identique, il devient une classe globale

## Palette de couleurs

| Token | Valeur | Usage |
|---|---|---|
| `--color-vert` | `#8A9E9E` | Vert-gris eucalyptus — boutons primaires, liens, icônes (texte blanc dessus) |
| `--color-vert-survol` | `#728787` | Vert assombri — hover boutons/liens |
| `--color-vert-pale` | `#D9EAE9` | Turquoise très pâle — fonds secondaires (section--pale, hero, hover outline, form success, tags, pills…) |
| `--color-vert-fonce` | `#1F373B` | Bleu-vert nuit — titres, fonds sombres (cta-banner, section--dark) |
| `--color-creme` | `#faf9f6` | Fond body, section--creme |
| `--color-accent` | `#E89B9E` | Rose terracotta doux — touches (eyebrow, numéros, dots, bordures accent) |
| `--color-accent-pale` | `#f9e4e5` | Fond des blocs accent (citations, alertes douces) |
| `--color-jaune` | `#EDCE6F` | Jaune moutarde — accent tertiaire, touches uniquement |
| `--color-jaune-pale` | `#fbeecb` | Fond doux jaune — badges, tags |
| `--color-pierre` | `#6b7568` | Texte secondaire |
| `--color-bordure` | `#e5eeed` | Bordures, séparateurs |
| `--color-texte` | `#1F373B` | Texte courant (= vert-fonce, contraste WCAG AA) |

**Règle accent** : `--color-accent` et `--color-jaune` s'utilisent **en touche uniquement** — jamais en fond de section, jamais sur des blocs larges. Le fond doit rester sur `--color-creme`, `--color-vert-pale`, `--color-vert-fonce` ou blanc.

## Typographie

| Token | Valeur | Usage |
|---|---|---|
| `--font-serif` | `'Fraunces', Georgia, serif` | Titres (h1-h4, section-heading), touches éditoriales |
| `--font-sans` | `'Instrument Sans', system-ui, sans-serif` | Body, boutons, formulaires, UI |

Chargées via Google Fonts dans `BaseLayout.astro` (preconnect + `display=swap`).

## Composants notables

- `src/components/ui/ContactForm.astro` — formulaire Formspree **en Astro natif** (pas React). Soumet via `fetch`, gère succès/erreur en JS vanilla. Ne pas remplacer par `@formspree/react` (incompatible React 19).
- `src/components/interactive/CalComEmbed.tsx` — le seul composant React du projet, pour l'embed Cal.com.
- `src/components/ui/Container.astro` — max-width centré, props `size="sm|md"`.
- `src/components/ui/Button.astro` — rendu `<a>` ou `<button>` selon prop `href`.

## Pages

Toutes les pages sont administrables via Sanity Studio (`/studio`). Chaque page a un schéma dédié (`consultationsPage`, `monApprochePage`, `quiSuisJePage`, `preventionPage`, `pourQuiSection`) qui expose ses textes, listes et icônes à Laury. Le layout visuel reste maîtrisé côté code (fichier `.astro`) — Sanity ne modélise que le contenu, pas la structure.

**Pattern à respecter pour tout nouveau contenu :**
1. Schéma dans `sanity/schemas/xxxPage.ts` (singleton via `__experimental_actions: ['update', 'publish']`)
2. Enregistré dans `sanity/schemas/index.ts`
3. Query dans `src/lib/sanity.queries.ts`
4. Type dans `src/lib/types.ts`
5. Page/composant : `const data = { ...FALLBACK, ...(raw ?? {}) }` — les fallbacks en dur garantissent que la page rend correctement même si Sanity est vide ou en cours d'édition.

**Icônes :** centralisées dans `src/lib/icons.ts` (`ICONS`, `ICON_OPTIONS`, `resolveIcon`). Ajouter une nouvelle icône → l'ajouter à `ICONS`, `ICON_OPTIONS`, et proposer sa clé dans le dropdown du schéma qui l'utilise.

## Déploiement et mise en ligne

Le site est déployé sur Vercel, connecté au dépôt GitHub. **Il n'est pas encore
sur son domaine définitif** : `consultation-dieteticienne.com` sert toujours
l'ancien site Wix. La phase actuelle est une préproduction sur `*.vercel.app`.

**Contenu statique = rebuild obligatoire.** `output: 'static'` : les pages sont
générées au build. Une modification de Laury dans le Studio n'apparaît sur le
site qu'après un nouveau déploiement. C'est le rôle du Deploy Hook Vercel
(Settings → Git) appelé par un webhook Sanity. Si Laury signale que « ça ne se
met pas à jour », vérifier ce chaînage avant tout le reste.

**Non-indexation pendant les tests.** Deux garde-fous, à retirer *ensemble* le
jour de la bascule :
1. la variable d'environnement `PUBLIC_NOINDEX=true` sur Vercel — elle force
   `<meta name="robots" content="noindex, nofollow">` sur toutes les pages
   (cf. `src/components/layout/SEO.astro`) ;
2. le header `X-Robots-Tag` dans `vercel.json` — supprimer le bloc `headers`.

Les URLs canoniques pointent déjà vers `https://www.consultation-dieteticienne.com`,
y compris en préproduction : c'est volontaire, ça évite toute fuite de référencement
vers l'URL de test.

**Checklist de bascule** (le jour J, dans cet ordre) : retirer `PUBLIC_NOINDEX` →
retirer le bloc `headers` de `vercel.json` → ajouter le domaine dans Vercel →
basculer les DNS → vérifier `curl -I` (plus de `X-Robots-Tag`) et le rendu de
`/sitemap.xml` → résilier Wix une fois le nouveau site confirmé en ligne.

## Sanity

- Project ID : `gusdgs88`, dataset : `production`
- Seed initial : `node scripts/seed.mjs` (nécessite `SANITY_WRITE_TOKEN` dans `.env.local`)
- `.env.local` contient les tokens — **ne jamais committer**

## Pièges connus

- **Apostrophes françaises en JS** : utiliser des guillemets doubles. `"l'alimentation"` ✓ — `'l\'alimentation'` ✗ (erreur de parsing Astro).
- **React dans Astro** : ne pas ajouter de packages qui embarquent leur propre instance React (conflit avec React 19 → "Invalid hook call").
- **Formulaire invisible** : les `.form-input` ont `background: var(--color-creme)`. Sur une carte blanche (`.card`), le contraste est correct. Ne pas repasser à `background: white`.
- **Dossier `y/`** à la racine : projet Sanity créé par erreur, ignoré dans `.gitignore`. Ne pas modifier ni supprimer.
