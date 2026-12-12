# OCCITANICA : synthèse de la revue avant livraison

12 décembre 2026. Branche `nettoyage-integration`, 11 commits. Rien n'est poussé et `main` n'a pas bougé.

Les images citées entre parenthèses sont dans ce dossier. Sur chacune, la gauche montre l'avant et la droite l'après.

---

## 1. L'essentiel

| | |
|---|---|
| **Maquettes** | Mise en page et graphisme validés conservés. Pas de hauteur de page modifiée sur mobile. |
| **Polices** | Graisses fixes, une coupe par taille optique, hébergées sur le site. Google Fonts n'est plus utilisé. |
| **Accessibilité** | axe ne trouve plus aucune erreur sur les 21 pages aux 6 largeurs (390 → 1920). Il en trouvait 55 au départ. |
| **Intégrateur** | Il reçoit une feuille CSS complète (mobile, tablette, desktop), un spécimen, une page de consignes, un zip et un outil de revue responsive. |
| **Nettoyage** | Les trois écrans en wireframe qui restaient sont supprimés, avec le rail « La Scène » des Territoires 2 et 4. |

---

## 2. Ce que le client verra de différent

### Sur tous les écrans

- **Pictogrammes du pied de page** ([01-pied-pictogrammes-390.png](01-pied-pictogrammes-390.png))
  - Avant : bordeaux sur disque noir, presque invisibles (2,1:1).
  - Après : **sable fort #E2C295**, la couleur des petits titres du pied de page (9,5:1).

### Sur téléphone et tablette (moins de 1024 px)

- **Rouille et gris un cran plus foncés sur le sable #E8DCC4**, pour atteindre le contraste minimal ([02-bandeau-espace-390.png](02-bandeau-espace-390.png), [03-tuiles-espaces-390.png](03-tuiles-espaces-390.png)).
  - Rouille : #B83A26 devient **#A8341F**.
  - Gris : #6E6258 devient **#635850**.
  - Cela concerne les en-têtes et bandeaux d'espace et de territoire, l'en-tête d'article, les tuiles d'espace de l'accueil et le bandeau de recherche.
  - À 1024 et plus, ces blocs passent au crème et les couleurs de la charte reviennent.

### Sur desktop

- **Une de l'accueil** ([06-une-accueil-1440.png](06-une-accueil-1440.png)) : le cartouche a 24 px de marge sur les côtés au lieu de 28. Le titre est coupé au même endroit.
- **Les espaces, à 1280 px** ([04-espaces-accueil-1280.png](04-espaces-accueil-1280.png)) : « Parcours, portraits, engagements » tient sur une ligne. Les six légendes sont alignées et la section gagne 16 px.
- **Collections, au-delà de 1440 px** ([05-collections-1920.png](05-collections-1920.png)) : le contenu est aligné sur le logo, sur la grille de 1600 comme le reste du site. Avant, il commençait 160 px plus à droite.

### Pages retirées

- **Écrans supprimés :**
  - `/menu`, ancien menu en wireframe. Le vrai menu reste le panneau qui s'ouvre depuis l'en-tête.
  - `/espaces/scene`, l'espace « La Scène occitane » en wireframe.
  - `/collections/presentation`, une page jamais dessinée en desktop. La vraie présentation reste `/articles/presentation-des-collections`.
- **Territoires 2 et 4 :** le rail « La Scène » est retiré, puisqu'il menait à cet espace.
- **Anciennes adresses :** elles renvoient vers l'accueil ou vers Collections. Personne ne tombe sur une page vide.

---

## 3. Ce qui ne se voit pas

### Polices

- Les polices variables sont remplacées par 15 fichiers à graisse fixe : 6 coupes de Bricolage Grotesque et Source Serif 4, une par taille optique (14pt, 36pt ; 13pt, 18pt, 24pt, 30pt).
- **Les grands titres** utilisent la coupe de titrage, plus serrée, comme le faisait la police variable. Le rendu est le même.
- **Préchargement :** les trois coupes les plus lues sont chargées dès l'ouverture de la page.
- **Faux gras et faux italique :** le navigateur ne les fabrique plus.

### Accessibilité

- **Placeholders :** sur fond sombre (Collections), le texte de substitution des champs est remis au contraste requis.
- **Boutons vidéo :** leur nom pour les lecteurs d'écran reprend le texte affiché.
- **Images en attente :** le mot « Visuel » n'est plus lu par les lecteurs d'écran.
- **Navigation de l'en-tête :** la page en cours et le chevron ouvert utilisent le rouille de texte.
- **Contrôles validés :**
  - un seul titre de niveau 1 par page, sans niveau sauté ;
  - focus clavier visible partout ;
  - « Qué de nòu ? » balisé en occitan.

### Design system

- **Deux nouveaux jetons :** « rouille sur sable » et « gris sur sable », visibles sur la page Design system.
- **Fiches typographiques :** chaque fiche donne la coupe, la taille en px et en rem, et l'interligne.
- **Champ de recherche Collections :** il utilise le rôle de texte commun au lieu de réglages faits à la main.

### Nettoyage du code

- Le code qui ne servait qu'aux écrans supprimés est retiré. Le prototype est plus court et plus facile à lire.

---

## 4. Ce que reçoit l'intégrateur

| Où | Quoi |
|---|---|
| `/integration` | La page de consignes : paliers, polices, couleurs sur le sable, classes à poser page par page, et ce qu'il faut ignorer. |
| `/integration/occitanica.css` | La feuille complète. Elle part du mobile et ajoute une media query par palier (768, 1024, 1280, 1440), chaque règle avec son palier. Espacements en px, tailles de texte en rem, avec la valeur en px en commentaire. |
| `/integration/specimen.html` | La feuille seule, sans le prototype : rôles de texte, boutons, pastilles, champ, couleurs. |
| `/integration/occitanica.zip` | La feuille, le spécimen, les 15 polices et leurs licences. |
| `/revue/` | Les 21 pages aux 6 largeurs. Calques marges (rouge) et écarts (bleu) avec les valeurs. Notes par page : gouttière, colonne, blocs, textes en px et en rem. Bouton **Comparer** pour poser sa capture à côté du prototype. |
| `scripts/polices-statiques.py` | Pour refabriquer les polices si besoin. |

**Grille, résumée pour l'intégrateur :**

| Largeur de fenêtre | Gouttière | Contenu |
|---|---|---|
| moins de 768 | 16 px | pleine largeur |
| 768 | 24 px | pleine largeur |
| 1024 | 40 px | pleine largeur, en-tête 112 px, fonds crème |
| 1280 | 40 px au moins | colonne de 1280 centrée |
| 1440 | 80 px au moins | colonne de 1600 centrée |

Pour les articles, la colonne fait 960 px pour le titre et la photo d'ouverture, et 664 px pour le texte.

---

## 5. Tes décisions

| Sujet | Décision |
|---|---|
| Pictogrammes du pied de page | Sable fort #E2C295 |
| Fond sous le texte des articles ([07-article-blanc.png](07-article-blanc.png)) | Blanc #FFFFFF gardé (la feuille indique qu'il est voulu) |
| Écrans en wireframe | Supprimés |
| Rail « La Scène » des territoires | Retiré |
| Crédit du pied de page | Gardé à 10 px |
| Mise en ligne | Pas encore |

---

## 6. Ce qui reste

**De ton côté :**

- Refaire les O en filigrane sur le crème #F7E9CF dans Photoshop.
- Fournir les vrais logos des partenaires : les emplacements sont vides.
- Décider du lien « Afficher la barre » du pied de page. C'est un outil du prototype, le client le voit encore.
- Donner le feu vert pour la mise en ligne.

**Pas vérifié :**

- Sur de vrais téléphones et tablettes : seulement en émulation dans Chrome.
- Avec un vrai lecteur d'écran (VoiceOver, NVDA) : seulement par contrôle automatique.

**Mise en ligne, le jour où tu le décides :**

1. Fusion de la branche dans `main`.
2. Contrôle avec `pnpm build` puis `pnpm preview`.
3. Push. Le client voit le résultat sur cirdoc-occitanica.irisdesigner.fr.

---

## 7. L'historique, pour mémoire

| Commit | Contenu |
|---|---|
| `5794188` | Polices à graisse fixe |
| `a3acd19` | Accessibilité : contrastes sur le sable, pied de page, noms accessibles |
| `0203b41` | Design system : Une de l'accueil, champ Collections, fiches en px et en rem |
| `e31955e` | Grille de 1600 pour Collections et le rail d'article |
| `98e3cb5` | Livrable intégrateur et outil de revue |
| `b63bb95` | Spécimen : couleur du logo texte |
| `ac9e634` | Pictogrammes en sable fort, suppression des écrans en wireframe et du rail « La Scène » |
| `b011d90` | Zip régénéré |
| `f9faf2b` | Fond d'article blanc validé |
| `7e9d7c8` | Captures de l'outil de revue refaites, crédit gardé à 10 px |

Le compte rendu détaillé, avec les chiffres de chaque contrôle, est dans [RAPPORT.md](RAPPORT.md), dans ce même dossier.
