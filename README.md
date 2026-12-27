# Jeux de soirée
Site statique : tout est dans `index.html` (généré par `python3 build.py` depuis `src/`).
- `src/data.js` : mots, lieux et questions, faciles à compléter.
- `src/games.js` : règles, exécutées sur le téléphone de l'hôte.
- `src/net.js` : relais MQTT publics (EMQX et HiveMQ) avec messages chiffrés.
- `src/app.js` : écrans.
Bibliothèque incluse : qrcode-generator 1.4.4 (licence MIT, Kazuhiko Arase).
