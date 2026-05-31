# 🤖 ChipTok

Le TikTok des microcontrôleurs. Scroll vertical "infini", double-tap pour liker, et à
la place des vidéos : des dizaines de boards (ESP32 sous toutes ses variantes, Arduino,
Raspberry Pi, Flipper Zero, STM32, Teensy…) avec un fact aléatoire et leurs specs.

Easter egg pour nerds de l'électronique. 100 % HTML / CSS / JS vanilla, zéro dépendance.

Les photos viennent de **Wikimedia Commons** (via `Special:FilePath`, autorisé au hotlink
et stable). Pour les variantes sans photo libre, un dessin SVG est généré à la volée en
secours — et si une photo ne charge pas, on bascule aussi sur le SVG. Donc jamais d'image
cassée. Pour mettre une photo sur un board, ajoute `img: "Nom_Du_Fichier.jpg"` (le nom
exact du fichier sur Commons) dans son objet dans `data.js`.

## Lancer en local
Ouvre simplement `index.html` dans un navigateur. C'est tout.

## Héberger sur GitHub Pages
1. Crée un repo et pousse ces fichiers (`index.html`, `style.css`, `app.js`, `data.js`).
2. Repo → **Settings → Pages** → Source : `Deploy from a branch` → branche `main`, dossier `/root`.
3. Attends ~1 min, ton site est en ligne sur `https://<user>.github.io/<repo>/`.

## Ajouter un board
Tout est dans `data.js`. Copie un objet du tableau `BOARDS` et change les champs
(`name`, `maker`, `cat`, `color`, `specs`, `facts`). L'illustration et les likes sont
générés automatiquement.
