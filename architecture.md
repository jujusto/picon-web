# Architecture PICON

## Architecture conservée

Frontend React 19, TypeScript, Vite et Wouter ; styles Tailwind 4. Distribution statique hébergée chez Hostinger. Les formats, FAQ et fonctionnalités de l’accueil se mettent à jour par lecture seule de l’API REST WordPress existante, avec repli local. Pas de changement de framework, d’API applicative, de DNS ni d’infrastructure.

## Pages et génération HTML

Les pages service, tarifs et application partagent une présentation éditoriale et leurs composants de navigation ; leur contenu reste distinct. Les routes et métadonnées publiques sont centralisées dans `client/src/lib/seo.ts`. Le composant `PageMetadata` synchronise les tags lors de la navigation navigateur.

Le script `scripts/generate-static.mjs` utilise esbuild et `react-dom/server` déjà installés pour générer les six pages publiques et une page 404 à partir des mêmes composants React. Il injecte corps et métadonnées dans le template Vite compilé. Chaque route sans slash final est enregistrée comme fichier HTML et servie par réécriture interne Apache. Aucun navigateur de prérendu ni dépendance à un processus Node en production. Les médias précédemment fournis par l’utilisateur sont conservés sous `client/public/media` pour une livraison portable.

Le serveur Vite sert les mêmes métadonnées et le contenu HTML par route via un middleware SSR de développement ; le build reste entièrement statique. Le serveur Express optionnel local sert les fichiers générés et renvoie 404 pour les chemins inconnus. Le sitemap, robots.txt et le manifeste de routes sont explicites. Les erreurs sont exclues du sitemap. Les prix ont un repli partagé entre accueil et page tarifs ; après modification du CMS, un nouveau build actualise les pages HTML initiales.

`getPageMetaTags` et `getCanonicalUrl` centralisent les balises utilisées par le rendu et `PageMetadata`. Les images sociales sont des JPEG 1200 × 630 versionnés, dérivés des médias locaux avec préservation de la photo intégrale et matte bleu nuit ; `scripts/prepare-share-images.py` permet de les reproduire mais ne tourne pas sur l’hébergeur. `scripts/generate-seo.mjs` produit sitemap, robots.txt et manifeste avant Vite : les titres et routes ne sont plus maintenus en double. Les fichiers SEO générés restent versionnés pour l’aperçu et sont copiés dans la distribution statique.

## Direction visuelle

Conserver la charte installée : Fraunces pour les titres, DM Sans pour les textes ; crème et bleu nuit avec accents turquoise/jaune du diaphragme PICON. Les nouvelles pages utilisent une mise en page éditoriale aérée : titres affirmés, photographies originales larges, numéros de sections et séparateurs fins. Les visuels montrent les tirages et le laboratoire, sans fausse preuve sociale ni illustration générée présentée comme réelle.

Navigation mobile simple, liens explicites, FAQ natives accessibles, boutons Google Play et ancrages avec espace sous l’en-tête. Pas d’animation supplémentaire ou d’effet qui masque le contenu initial. Les couleurs s’adaptent au thème existant. Les pages ne vendent pas directement : la conversion attendue reste l’ouverture de Google Play, puis l’usage de l’application PICON.
