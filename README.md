# Su-34 « 24 Red » — Site d'exposition (RF-81879)

Page explicative pour un fragment authentique de Sukhoï Su-34 abattu à Tchernihiv le 5 mars 2022.

## Structure
```
su34-expo/
├── index.html          ← la page
├── css/style.css       ← styles + polices (@font-face)
├── js/main.js          ← animations / barre de progression
├── fonts/              ← polices locales (.woff2) — hors-ligne
├── img/                ← les deux plans techniques
├── crash.mp4           ← À CRÉER PAR TOI (la vidéo)
└── README.md
```

## La vidéo
Place ton fichier vidéo à la racine du dossier et nomme-le **crash.mp4**
(format MP4 / H.264 + AAC pour une compatibilité maximale, iPhone inclus).
Tant qu'il s'appelle `crash.mp4` et qu'il est à côté de `index.html`, il se lit
hors-ligne. Le bouton « Vidéo OSINT sur X » reste en secours si le fichier manque.

## Ouvrir dans VS Code
Ouvre le dossier `su34-expo`. Pour tester : extension "Live Server"
(clic droit sur index.html → "Open with Live Server"), ou ouvre simplement
index.html dans un navigateur.

## Hébergement (pour le QR code)
Uploade TOUT le dossier (en gardant l'arborescence) sur ton hébergeur
(Netlify, GitHub Pages, ton VPS…). Le QR pointera vers l'URL de index.html.

## Entièrement hors-ligne ?
Oui, sauf si tu n'ajoutes pas crash.mp4. Polices, images, styles et scripts
sont tous locaux. Aucune dépendance externe.
