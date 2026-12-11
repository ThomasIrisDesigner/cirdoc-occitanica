# OCCITANICA : revue avant livraison à l'intégrateur

Nuit du 12 décembre 2026. Tout est sur la branche `nettoyage-integration`. Rien n'est poussé et rien ne touche `main`.

Les captures avant/après sont dans ce dossier : à gauche le site avant la revue, à droite après.

## En bref

- **Polices :** à graisse fixe, servies par le site, sans Google Fonts. Il y a une coupe par taille optique. Le rendu est le même que la police variable : aucune ligne ne change de place, sauf une légende de tuile à 1280 (voir plus bas).
- **Accessibilité :** 0 erreur axe (WCAG 2.0, 2.1 et 2.2, niveaux A et AA). Le test couvre les 21 pages aux 6 largeurs (390, 768, 1024, 1280, 1440, 1920), plus les états ouverts : menu, recherche, bandeaux Espaces et Territoires. Au départ, axe trouvait 55 erreurs.
- **Livrable intégrateur refait :**
  - la feuille `occitanica.css` v2, qui couvre mobile, tablette et desktop ;
  - un spécimen ;
  - la page `/integration` ;
  - le zip ;
  - un **outil de revue responsive** sur le modèle de celui d'Yroise : `/revue/`.
- **Le mobile ne bouge presque pas.** Aucune hauteur de page ne change à 390. Les seuls changements visibles sont deux couleurs, détaillées plus bas.

## Les commits, dans l'ordre

| Commit | Contenu |
|---|---|
| `5794188` | Polices à graisse fixe : 15 fichiers woff2 et une coupe par taille optique |
| `a3acd19` | Accessibilité : contrastes sur le sable, pictogrammes du pied de page, noms accessibles |
| `0203b41` | Design system : cartouche de la Une, champ Collections sur son rôle, specs en px et en rem |
| `e31955e` | Grille : Collections et le rail d'article suivent la grille de 1600 au-delà de 1440 |
| `98e3cb5` | Livrable : feuille v2, spécimen, outil de revue, page `/integration`, script des polices |

## Ce que j'ai corrigé

### Visible sur le mobile : à valider

1. **Pictogrammes du pied de page** (`01-pied-pictogrammes-390.png`)
   - Avant, ils étaient bordeaux #96301F sur leur disque sombre, à 2,1:1. C'était presque invisible et sous le seuil de 3:1 pour une icône.
   - Ils sont maintenant sable fort #E2C295, comme les petits titres du pied de page, à 9,5:1. C'est ton choix du 12 décembre. Le changement vaut à toutes les largeurs.
   - La capture `01` montre encore l'essai intermédiaire en argile.
2. **Rouille et gris sur le sable #E8DCC4** (`02-bandeau-espace-390.png`, `03-tuiles-espaces-390.png`)
   - Le rouille de la charte n'y fait que 4,21:1. Il est passé à **#A8341F** (4,9:1) et le gris à **#635850** (5,1:1).
   - Cela ne concerne que les blocs sable : en-têtes, bandeaux, tuiles d'espace, bandeau de recherche, sous 1024.
   - Dès 1024, ces blocs sont crème et la couleur de la charte revient. L'écart est à peine perceptible.

### Invisible ou presque

- **Texte de substitution (placeholder) des champs sur fond sombre** (Collections) : il faisait 2,7:1, il est maintenant au contraste requis.
- **Boutons vidéo :** leur nom accessible reprend désormais le texte affiché.
- **« Visuel »** sur les images en attente : il n'est plus lu par les lecteurs d'écran.
- **Navigation** de l'en-tête et chevron ouvert : ils prennent le rouille de texte, et non plus le rouille d'action.
- **Champ de recherche Collections :** il utilise le rôle `type-field` au lieu de réglages à la main. Le rendu est identique.

### Desktop

- **Une de l'accueil** (`06-une-accueil-1440.png`) : les marges latérales du cartouche passent de 28 à 24 px, pour un blanc optique de 24 px tout autour. Le titre garde la même césure.
- **Les espaces à 1280** (`04-espaces-accueil-1280.png`) : avec la coupe de titrage, « Parcours, portraits, engagements » tient sur une ligne. La section perd 16 px et les six légendes sont alignées.
- **Collections à 1920** (`05-collections-1920.png`) : le contenu commençait à 320 px du bord alors que le logo est à 160. Il suit maintenant la grille de 1600, comme le reste du site. C'est vérifié à 1440, 1600 et 1920.

## Contrôles faits

- **Captures avant/après :** 21 pages × 6 largeurs. Les écarts restent sous 1 %, ce qui correspond au lissage des polices, sauf les trois cas desktop ci-dessus.
- **Accessibilité :**
  - axe à 6 largeurs, sans erreur ;
  - un seul titre de niveau 1 par page, sans niveau sauté ;
  - focus clavier visible partout ;
  - « Qué de nòu ? » balisé en occitan.
- **Débordements et textes coupés :** vérifiés de 360 à 2560 px, sans problème. Le seul signal est un faux positif sur des liens dans le texte.
- **Grille de 8 :**
  - les valeurs hors grille restantes sont voulues : les paddings de 20 et 28 px compensent l'interligne des titres ;
  - le décalage de 11 px de la marque Collections et le retrait de 17 px des légendes sont des mesures de pièce ;
  - les marges de centrage à 768 sont calculées ;
  - tout cela est documenté dans la feuille.
- **Couleurs :** toutes les couleurs affichées correspondent à un jeton.

## Le livrable intégrateur

- **`public/integration/occitanica.css` v2**
  - Polices statiques avec des chemins relatifs, et jetons : couleurs en hex, espacements en px, textes en rem avec la valeur en px en commentaire.
  - Paliers en media queries sur la fenêtre (768, 1024, 1280, 1440), avec le palier écrit sur chaque règle.
  - Les rôles de texte portent les mêmes noms que dans le prototype. J'ai vérifié par machine que la feuille donne les mêmes tailles, interlignes, graisses et coupes que le prototype, à 390, 768, 1024 et 1440.
- **`/integration/specimen.html`** : la feuille seule, rendue avec ses polices.
- **`/integration`** : la page explique quelle classe poser sur quel bloc. Elle contient aussi le tableau des paliers, le tableau des polices et la règle « couleurs sur le sable ».
- **`/revue/`** : les 21 pages aux 6 largeurs, sur le modèle de l'outil Yroise.
  - Calques **Marges** (rouge) et **Écarts** (bleu) avec leurs valeurs en px.
  - Notes par page : gouttière, colonne, blocs avec padding et écart, rôles de texte en px et en rem.
  - Bouton **Comparer** : l'intégrateur dépose sa capture à côté du prototype. Elle reste sur son ordinateur.
  - Le lien direct a la forme `/revue/#1440-home`.
  - Les captures pèsent 40 Mo dans le dépôt.
- **`occitanica.zip`** : la feuille, le spécimen, les 15 polices et les licences OFL.
- **`scripts/polices-statiques.py`** : refabrique les polices si on change de graisse ou de jeu de caractères.

## Proposé mais pas appliqué

1. **Corps d'article en blanc pur #FFFFFF** (`bg-surface`, voir `07-article-blanc.png`). Ce blanc est le fond sous le texte des pages de texte et de la liste des résultats. C'est la seule surface blanche du site. Faut-il la garder, ou passer à #FAF6EE comme le fond desktop ? Cela touche tous les articles : à toi de choisir.
2. **Écrans orphelins : supprimés à ta demande.**
   - `/menu` et `/espaces/scene` étaient en wireframe ; `/collections/presentation` n'avait pas de version desktop.
   - `/espaces/scene` était encore atteinte depuis le rail « La Scène » des Territoires 2 et 4. Ce rail est retiré.
   - Les anciennes adresses renvoient vers l'accueil ou vers Collections.
3. **« Afficher la barre »** dans le pied de page : c'est un outil du prototype. C'est noté pour l'intégrateur, mais le lien reste visible pour le client.
4. **Logos partenaires :** ce sont encore des emplacements vides, il faut les vrais fichiers.
5. **Crédit à 10 px** (`type-ui-credit`) : il est lisible et contrasté, mais petit. 12 px serait plus confortable.

## Ce que je n'ai pas pu vérifier

- **Les O en filigrane** à refaire sur #F7E9CF dans Photoshop, toujours à faire de ton côté.
- **Vrais appareils** (iPhone, Android, tablette) : uniquement en émulation Chrome.
- **Lecteurs d'écran** (VoiceOver, NVDA) : axe et contrôle du balisage seulement, pas d'écoute réelle.
- **Le site du MEAE** : je ne l'ai pas étudié en détail. La feuille reste neutre (classes `occ-*` et `type-*`) pour s'adapter à leur thème Drupal.

## Estimation révisée

La revue elle-même est faite. Il reste :

- **ton passage** sur les captures et les cinq propositions : environ 30 min ;
- **mes retouches** selon tes réponses : environ 1 h ;
- **ensuite, avant de pousser :** fusion dans `main`, `pnpm build`, `pnpm preview`, puis mise en ligne avec ton accord.

## Pour regarder

```bash
pnpm build && pnpm preview
```

Puis ouvrir `/revue/`, `/integration` et `/integration/specimen.html`.
