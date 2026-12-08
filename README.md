# Blades Runners 92 · site d'équipe FTC

Site de l'équipe FIRST Tech Challenge Blades Runners 92 (Levallois-Perret, accueillie par le lycée Léonard de Vinci), avec sa base de connaissances FTC ouverte à toutes les équipes. Français et anglais.

Site publié : https://bladesrunners25022.github.io/website/

```bash
pip install -r requirements.txt
python web/build.py                    # construit _site/ (même commande que la CI)
python -m http.server -d _site 8000    # aperçu local sur http://localhost:8000
```

- Réglages de l'équipe (nom, numéro, contact, partenaires, réseaux, photos, statistiques, prochain match, FAQ) : objet `SITE` en haut du script de `web/index.src.html`. Les champs vides affichent des emplacements « à compléter ».
- Textes des pages Accueil, Équipe, Robot et Nous soutenir : `web/js/content.js` (FR + EN).
- Base de connaissances : `docs/fr/kb/` et `docs/en/kb/` (mêmes noms de fichiers), convertie par `web/build_kb.py`. Pour contribuer : page « Contribuer » du site (`docs/fr/kb/contribuer.md`).
- Images (logo, partenaires) : `docs/assets/images/`, copiées par `web/build.py`.
- Le site tient en une page (`_site/index.html`) : navigation par ancres (`#team`, `#kb`, `#kb-github-equipe`…).
