# Babe Killa Magazine — pilote vidéo à coût zéro

Branche de développement isolée de main. Aucun déploiement ni publication.

## Objectif
Reportage documentaire 16:9 sur « Suno : révolution musicale ou pillage artistique ? » avec voix féminine française hors écran, séquences réelles sous licence vérifiée, sous-titres et export MP4.

## Contraintes
- Budget strict : 0 CAD. Aucun appel à une API facturable.
- Conserver le moteur DJ, le site et les articles existants inchangés.
- FFmpeg pour montage; Piper TTS local pour essais vocaux; sous-titres SRT préparés à partir du script (Whisper facultatif).
- Sources vidéo : Pexels/Mixkit, licence vérifiée pour chaque fichier avant utilisation.
- Pas de voix clonée ni d'images de personnes présentées comme intervenants réels.
- Vérifier prononciation, rythme, exactitude journalistique et droits avant publication.

## Limites techniques
Render gratuit peut manquer de CPU, mémoire et stockage temporaire; ne pas déployer sans test de capacité. Une voix gratuite peut rester synthétique. Le pipeline doit pouvoir fonctionner hors Render, par exemple dans une exécution GitHub Actions gratuite sous réserve des quotas applicables.

## Étapes
1. Écrire et relire le scénario de 3–5 minutes, avec attribution des sources.
2. Sélectionner des plans vidéo réels et noter URL, licence, crédit et durée.
3. Produire un échantillon de narration féminine; valider intelligibilité avant montage.
4. Générer sous-titres et montage de test 20–30 secondes.
5. Vérifier fichier MP4, audio et lisibilité; soumettre au propriétaire avant toute publication.

Statut : plan de développement uniquement; aucune vidéo produite.
