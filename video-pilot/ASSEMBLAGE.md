# Assemblage du pilote sans API payante

Le script `assemble.py` crée un MP4 1080p à partir de **cinq vidéos réelles sous licence vérifiée** et d'une narration française féminine. Il ne télécharge rien et ne déclenche aucune dépense.

## Entrées attendues
- `narration.wav` : narration féminine validée à l'écoute (Piper TTS local ou voix humaine enregistrée).
- `manifest.json` : tableau JSON de cinq objets, chacun contenant `file`, `source_url`, `license`, `license_url`.
- Les cinq fichiers vidéo cités dans le manifeste, placés à côté de celui-ci.

Exemple d'entrée (remplacer par un fichier réellement licencié) :
```json
{"file":"studio01.mp4","source_url":"https://example.org/clip","license":"License name","license_url":"https://example.org/license"}
```

## Exécution
```bash
python3 assemble.py --manifest manifest.json --narration narration.wav --output pilote.mp4
```

Le montage répartit les cinq plans sur la durée de la voix, normalise l'audio et exporte un MP4 H.264/AAC. Les sous-titres, les titres animés et la validation humaine restent à ajouter avant livraison finale. Le script ne doit pas être déployé sur la branche principale tant que le pilote n'est pas validé.

**État :** code d'assemblage créé, mais aucun média ni voix n'a encore été fourni ou généré. Aucun MP4 n'a été produit.
