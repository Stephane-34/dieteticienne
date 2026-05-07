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
| `--color-vert` | `#4a7c59` | Principal — boutons, liens, icônes |
| `--color-vert-fonce` | `#1a3326` | Titres, fonds sombres (cta-banner) |
| `--color-vert-pale` | `#edf4ef` | Fonds de sections (section--pale) |
| `--color-creme` | `#faf9f6` | Fond body, section--creme |
| `--color-accent` | `#c06b50` | Terracotta — touches uniquement (eyebrow, numéros, dots) |
| `--color-accent-pale` | `#fdf0ed` | Fond des blocs accent (citations) |
| `--color-pierre` | `#6b7568` | Texte secondaire |
| `--color-bordure` | `#dde8df` | Bordures, séparateurs |

**Règle accent** : `--color-accent` s'utilise en touche uniquement — jamais en fond de section, jamais sur des blocs larges.

## Composants notables

- `src/components/ui/ContactForm.astro` — formulaire Formspree **en Astro natif** (pas React). Soumet via `fetch`, gère succès/erreur en JS vanilla. Ne pas remplacer par `@formspree/react` (incompatible React 19).
- `src/components/interactive/CalComEmbed.tsx` — le seul composant React du projet, pour l'embed Cal.com.
- `src/components/ui/Container.astro` — max-width centré, props `size="sm|md"`.
- `src/components/ui/Button.astro` — rendu `<a>` ou `<button>` selon prop `href`.

## Pages

- **Consultations** (`/consultations`) et **Prévention** (`/prevention`) : layouts bespoke statiques. Ne pas revenir à un rendu générique `PageSection` depuis Sanity — le contenu est connu et le layout visuel est intentionnel.
- Les autres pages (`/consultations`, `/honoraires`, `/qui-suis-je`, etc.) combinent données Sanity + sections statiques.

## Sanity

- Project ID : `gusdgs88`, dataset : `production`
- Seed initial : `node scripts/seed.mjs` (nécessite `SANITY_WRITE_TOKEN` dans `.env.local`)
- `.env.local` contient les tokens — **ne jamais committer**

## Pièges connus

- **Apostrophes françaises en JS** : utiliser des guillemets doubles. `"l'alimentation"` ✓ — `'l\'alimentation'` ✗ (erreur de parsing Astro).
- **React dans Astro** : ne pas ajouter de packages qui embarquent leur propre instance React (conflit avec React 19 → "Invalid hook call").
- **Formulaire invisible** : les `.form-input` ont `background: var(--color-creme)`. Sur une carte blanche (`.card`), le contraste est correct. Ne pas repasser à `background: white`.
- **Dossier `y/`** à la racine : projet Sanity créé par erreur, ignoré dans `.gitignore`. Ne pas modifier ni supprimer.
