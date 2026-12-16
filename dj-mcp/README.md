# Babe Killa DJ MCP — moteur audio

Ce service est le moteur audio côté serveur pour le studio Babe Killa. Il expose des outils MCP pour lister les fichiers, analyser les morceaux et produire un premier blend tempo-synchronisé.

## Ce que fait cette version
- Analyse BPM estimé, tonalité probable, beats et énergie.
- Blend de deux pistes avec time-stretch modéré et fondu equal-power.
- Export WAV 24-bit / 44,1 kHz.

## Ce qui n'est pas encore inclus
Ce n'est pas encore un DJ autonome complet : pas de beatgrid corrigé à la main, stems, scratch, mix harmonique garanti, mastering commercial ou export MP3 final. Les analyses automatiques doivent être contrôlées à l'écoute.

## Installation locale
1. Installer Docker Desktop.
2. Déposer les MP3/WAV dans un dossier local destiné au studio.
3. Depuis ce dossier, construire et lancer le service :

```bash
docker build -t babe-killa-dj-mcp .
docker run --rm -p 8000:8000 -v /chemin/vers/tes/audio:/data babe-killa-dj-mcp
```

Le serveur MCP Streamable HTTP écoute sur `http://localhost:8000/mcp`.

## Connexion à ChatGPT
La présence de ce code dans GitHub ne connecte pas automatiquement le serveur à cette conversation. Il faut exposer le serveur à une adresse HTTPS sécurisée et ajouter cette adresse comme connecteur MCP personnalisé dans un environnement ChatGPT qui autorise les serveurs MCP. Ne publie jamais un serveur audio sans authentification ni protection des fichiers.

## Sécurité
Le service ne donne accès qu'aux fichiers directement présents dans `DJ_DATA_DIR`. Utiliser une authentification et TLS avant toute exposition sur Internet.
