# CIRDOC-Occitanica, prototype

Le projet est travaillé avec Cursor et avec Claude Code. Les règles communes vivent dans `.cursor/rules/` et sont importées ici : on les modifie là-bas, pas ici.

@.cursor/rules/projet-cirdoc-occitanica.mdc
@.cursor/rules/nouveau-projet.mdc

Thomas est designer, pas développeur : répondre en français, sans jargon inutile.

# Version « lumière » (desktop, décembre 2026)

- La version « lumière » (ex-essai B) est la version principale en desktop sur tout le site : classe `site-b` sur `<main>` (`src/pages/Prototype.tsx`), `home-b` sur la home. Les styles sont dans `src/styles/theme.css`, sous `@container page (min-width: 1024px)`.
- L'ancienne home reste en ligne sur `/home-ancienne` (sans `site-b`). Les anciennes adresses d'essai (`/home-b|c|d`, `/espaces/…-b`, `/territoires/…-c`…) redirigent vers les pages principales.
- Tokens de la version : fond de page `--site-b-ground` #FDFBF7 (presque blanc, décembre 2026 ; avant #FAF6EE), crème chaud `--site-b-intro` #F7E9CF (headers, bandeaux d'intro), header 112 px, logo 56 px.
- Les O en filigrane au repos sont des simulations recolorées (`src/assets/home/filigrane/chaud/`). Il reste à les refaire sur #F7E9CF dans Photoshop. Les sources PNG sont dans `livrable/filigranes-espaces/`.

# Règles qui ne se discutent pas

- **Le mobile ne bouge pas.** Tout changement desktop laisse le téléphone (390 px) identique au pixel près. Le prouver en comparant des captures avant/après. Les polices qui chargent en retard donnent de faux écarts : refaire la capture avant de conclure.
- **Pas de fond blanc pur** sans le demander à Thomas : il tient à l'identité sable/terre.
- **Accessibilité (RGAA, organisme public)** : texte rouille ≥ 4,5:1. Le rouille de la charte #B83A26 échoue sur le sable #E8DCC4 (4,21) et passe sur #F7E9CF (4,77). Lancer axe (wcag2a/aa, 21a/aa) à 1440 et 390 px après chaque changement visuel.

# Mise en ligne

- Le client regarde https://cirdoc-occitanica.irisdesigner.fr/.
- Pousser `main` sur GitHub (ThomasIrisDesigner/cirdoc-occitanica) déploie en production sur Vercel. Les aperçus Vercel des autres branches sont protégés par connexion : le client ne peut pas les ouvrir.
- Ne pousser sur `main` qu'avec l'accord de Thomas.
- Vérifier avant de pousser : `pnpm build`, puis `pnpm preview`.

# Fichiers à ne pas toucher

- `public/inspirations/` : dossier personnel de Thomas, non suivi.
- `livrable/comparaison-fond/` : captures envoyées au client, non suivies.
