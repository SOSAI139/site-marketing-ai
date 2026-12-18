# Babe Killa — bilan technique du 18 décembre 2026

## Périmètre

Ouvrir atelier.html à la racine d'une prévisualisation HTTP de la branche. Le fichier utilise blog.html et sitemap.xml sur la même origine. Aucun lien ajouté aux menus. La directive noindex ne protège pas un accès privé. Garder cet atelier hors du site public si son accès doit être réservé.

## Relevé

| Fonction | État | Limite |
|---|---|---|
| Recherche publique | open-source.html référence Fuse.js 7.5.0. oss-tools.js tente Pagefind. pagefind/pagefind.js et pagefind/pagefind-entry.json présents | Vérifier la fraîcheur de l’index et le chargement réseau |
| Vidéo et galerie | open-source.html référence Video.js 8.23.4 et GLightbox 3.3.1 | Dépendances CDN existantes, fonctionnement en ligne à vérifier |
| Atelier | HTML, JavaScript, Web Audio et Canvas natifs | Aucun paquet tiers ajouté. Le spectre montre les fréquences pendant la lecture, sans montage ni enregistrement |
| Recherche éditoriale | Titres, rubriques et chemins du blog, accents ignorés, une insertion, suppression ou substitution par mot de 5 à 48 caractères | Aucun parcours du texte intégral. Traductions selon les champs présents |
| Articles | Import Markdown local jusqu’à 2 Mo, export du titre et du texte | Aucune persistance après fermeture, aucune publication automatique |
| Mesures | Décompte des pages, liens répétés et écarts au sitemap | Aucune mesure de fréquentation ni preuve d’indexation Google |
| SEO | 80 liens d’articles distincts, 6 URL canoniques ajoutées, 88 URL uniques dans le sitemap de développement | Vérifier de nouveau avant fusion |
| Serveur | Contrôle authentifié FFprobe dans dj-mcp/server.py | Pas de déploiement dans cette étape |

La recherche GitHub n’a pas retrouvé Pagefind malgré la présence des fichiers. Elle ne permet donc pas de conclure sur Swiper, WaveSurfer ou Howler.

## Décisions avant intégration

- VidIQ et YouTube — les statistiques d’audience exigent des données du compte. Évaluer un import local des exports.
- Canva et OpenArt — galerie locale et prévisualisation disponibles. Évaluer séparément les éditeurs graphiques et les modèles vidéo.
- Suno et ElevenLabs — vérifier ressources mémoire, processeur, licences des modèles et voix et droits commerciaux avant tout essai de génération.
- Shopify, CRM, stockage et CMS partagé — prévoir authentification, sauvegardes et stockage durable. Éviter de conserver des données métier dans le répertoire temporaire du moteur DJ.
- Documents et PDF — tester l’impression navigateur avant d’envisager un service de conversion.
- Recherche web et outils SEO — séparer les recherches sur le site des requêtes externes. Aucun secret dans les pages statiques.

## Vérifications avant publication

Syntaxe JavaScript et huit assertions Node passées sur les fonctions de recherche et d’import. Tests navigateur à effectuer sur ordinateur et mobile.

1. Saisir un titre accentué avec une faute et vérifier le lien. Tester les deux filtres.
2. Exporter puis rouvrir un brouillon. Vérifier les sauts de ligne et annuler un remplacement.
3. Charger un fichier audio, activer le spectre et lancer la lecture. Tester pause, reprise, masquage et changement de fichier. Vérifier que le volume reste stable.
4. Ouvrir une image, fermer avec Échap et lire une vidéo. Vérifier dans le panneau réseau qu’aucun fichier local ne part vers le serveur.
5. Revoir séparément chaque changement avant publication. La branche contient aussi le serveur et le sitemap.
