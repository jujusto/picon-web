# Exigences du site PICON

## Mission et périmètre

Le site photopicon.com est une vitrine de PICON, laboratoire photo implanté à Lomé au Togo. Il informe sur les tirages et dirige vers l’application Android officielle sur Google Play. Il ne prend pas de commandes web. Le parcours existant de l’accueil, la vidéo, les collections WordPress et les pages légales doivent être conservés.

## Pages SEO — décembre 2026

Créer trois pages françaises distinctes, sans duplication artificielle d’intentions :

- `/tirage-photo-togo` : présentation du service de tirage papier, ancrage Lomé/Togo, préparation des photos, formats et modalités de réception.
- `/tarifs-formats-photo` : comparaison des 11 formats publiés, prix par tirage en FCFA, cadre et livraison séparés, conseils de choix et accès aux options de l’application.
- `/application-impression-photo` : parcours Android, sélection depuis la galerie, format/quantité, aperçu/recadrage, récapitulatif et livraison selon options.

Lier ces pages depuis l’accueil, la navigation et le pied de page, et entre elles. Reprendre l’identité existante (Fraunces, DM Sans, palette PICON) et les photos fournies par l’utilisateur. Priorité à la lisibilité sur mobile et aux liens accessibles.

Les prix proviennent de la grille déjà publiée et restent partagés avec le composant de l’accueil et la lecture REST WordPress. Les frais de livraison et options sont affichés dans l’application. Ne pas promettre la couverture de toutes les localités du Togo, des délais garantis ou une première place Google. Ne pas inventer d’avis, labels ou procédés techniques.

## Référencement et livraison technique

Chaque URL publique doit avoir son contenu principal dans le HTML initial, un titre et une description uniques, un canonical et `og:url` propres, des métadonnées de partage et des liens explorables. Le sitemap utilise uniquement `https://photopicon.com`. L’URL inconnue doit produire un vrai 404 dans la distribution Hostinger. La distribution reste statique et compatible avec Hostinger/Apache ; aucun serveur payant ni service supplémentaire n’est activé.

Les métadonnées restent cohérentes après navigation côté navigateur. Les pages nouvelles comprennent une FAQ visible et des liens vers les pages légales. Ne pas publier les pages ni modifier Hostinger, les DNS Cloudflare, la fiche Google, l’API `api.photopicon.com`, le tunnel PICON-SERVER ou les contenus CMS à cette étape. Enregistrer un checkpoint de travail vérifié ; la mise en ligne est une étape distincte.
