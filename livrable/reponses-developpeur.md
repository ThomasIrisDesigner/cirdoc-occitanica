# Réponses au développeur (brouillon, 18 décembre 2026)

Légende pour Thomas : **✅ clair** (vu dans le prototype, à envoyer tel quel) · **❓ à trancher** (proposition de Claude, à valider ou corriger avant envoi).

---

## 1. Sliders, mosaïques et mises en une : automatique ou manuel ?

Principe proposé ❓ : **les mises en une sont manuelles, les rails et les listes sont automatiques.** Les contenus internes se choisissent par **référence** (le titre, l'image et l'adresse suivent l'article). La contribution manuelle complète (titre, image, lien saisis à la main) est réservée aux liens **externes**.

### Accueil

| Bloc | Contenu dans le prototype | Mode proposé |
|---|---|---|
| À la Une (carrousel) | 3 articles | ❓ Manuel, par référence |
| Les espaces | 6 tuiles fixes vers les pages espace | ✅ Fixe (navigation, pas du contenu) |
| Nos territoires | pastilles vers les pages territoire | ✅ Automatique : la liste des territoires qui ont une page |
| Qué de nòu ? | 1 grande photo + liste de 6 articles | ❓ Automatique : les 7 derniers articles publiés |
| Collections ! (mur d'images) | images décoratives + bouton « Explorer » vers /collections | ✅ Seul le bouton est cliquable. ❓ Images : une sélection fixe, choisie à la main |

### Page espace

| Bloc | Contenu dans le prototype | Mode proposé |
|---|---|---|
| À la une | 1 article | ❓ Manuel, par référence, réglé sur la page de l'espace |
| Pastilles de tags | les tags de classement de l'espace | ✅ Automatique (voir §2) |
| Rails (ex. « Fêtes et célébrations », « Savoir-faire & artisanat ») | 6 cartes par rail | ❓ Automatique : chaque rail = un tag de l'espace, les derniers articles qui le portent. Le titre du rail et le tag sont réglés sur la page de l'espace |
| Rail « Sur votre territoire » (Culture vivante, Histoires de…, Plein cadre) | 6 cartes sans tag | ❓ À définir par Thomas : quelle règle ? |
| Bloc « Voir les collections » | visuels qui défilent | ✅ Un seul lien vers /collections, images décoratives, bouton pause pour le défilement |
| Figures d'oc : index A–Z | voir §3 | ✅ Automatique |

### Page territoire

| Bloc | Contenu dans le prototype | Mode proposé |
|---|---|---|
| Pastilles « Tout », « Tag terr. 1 »… | les localisations du territoire | ✅ Filtre sur la page (voir §2) |
| Rails par espace (Musique, Fêtes & Traditions, Personnalités…) | 6 cartes par rail | ❓ Automatique : les articles du territoire dans cet espace |

### Page Collections

| Bloc | Contenu dans le prototype | Mode proposé |
|---|---|---|
| À la une (une principale + liste) | collections mises en avant | ❓ Manuel |
| Rails « Collections phares », thématiques, « En images » | cartes qui ouvrent **Gallica** dans un nouvel onglet | ✅ Liens **externes** : contribution manuelle complète (titre, image, texte, lien) |
| Nos vidéos sur YouTube | visuels qui défilent | ✅ Un seul lien vers la chaîne YouTube du CIRDOC (nouvel onglet), images décoratives, bouton pause |
| Autres fonds d'archives | liste de liens | ❓ Vers où pointent-ils ? (liens vides dans le prototype) |

### Article

| Bloc | Mode |
|---|---|
| Autour de cet article | ✅ Automatique, **8 articles** : d'abord ceux qui ont le ou les mêmes tags ; s'il n'y en a pas d'autres, des articles du même espace. L'article affiché est exclu |
| À lire aussi (encart dans le texte) | ❓ Manuel, par référence |
| Collection liée | ❓ Manuel, lien externe vers Gallica |

**Liens externes au total** : cartes de collections (Gallica), YouTube, et les « autres ressources » de la recherche (nouvel onglet).

---

## 2. Tags des pages espace et territoire

**Espace ✅** : chaque espace a ses propres tags de classement (ex. Musiques : Nova cançon, Œuvres musicales, Chansons actuelles, Organologie / Lutherie, Collectages). Un clic sur une pastille **filtre la page** : À la une et les rails sont remplacés par la liste des articles qui ont ce tag. Une seule pastille active à la fois ; un second clic revient à la page normale. L'adresse reste celle de l'espace avec `?filtre=` (ex. `/espaces/musique?filtre=Collectages`). **C'est la « page liste par tag »** : pas besoin d'une page à part.

**Territoire ❓** : chaque territoire a ses propres pastilles de localisation (« Tout » + des lieux du territoire). Proposition : même fonctionnement que les espaces, le clic filtre les rails de la page sur ce lieu, avec `?filtre=`. (Dans le prototype, la pastille s'active mais les rails ne changent pas encore.)

---

## 3. Index de Figures d'oc ✅

- Une ligne de lettres A à Z. Les lettres sans personne sont grisées, pas cliquables.
- Un clic sur une lettre ouvre la liste des personnes de cette lettre (vignette carrée + nom) ; un second clic la referme.
- Un clic sur une personne ouvre son portrait.
- Liste générée automatiquement à partir des portraits, triée par nom de famille.

❓ À confirmer par Thomas : les portraits sont-ils des contenus du nouveau site, ou renvoient-ils vers Vidas (vidas.occitanica.eu, d'où viennent les vignettes du prototype) ?

---

## 4. Recherche et Derniers articles

- **Derniers articles ✅** : 50 articles, du plus récent au plus ancien. Le bouton « Articles plus anciens » **ajoute les 50 suivants sous la liste**, sur la même page. Pas de pagination numérotée.
- **Recherche ❓** : même principe proposé, 50 résultats puis un bouton pour afficher la suite.
- Une recherche lancée sans mot mène à Derniers articles.

---

## 5. Les deux champs de recherche Gallica (identifiants en double) ✅

Dans le prototype, aucun des deux champs n'utilise de module Gallica : chacun est un simple formulaire qui **ouvre la page de résultats de Gallica dans un nouvel onglet**, avec le mot saisi dans l'adresse :

```
https://gallica.bnf.fr/services/engine/search/sru?operation=searchRetrieve&version=1.2&exactSearch=false&collapsing=true&query=(gallica all "MOT")&keywords=MOT
```

Chaque champ peut donc avoir son propre identifiant (ex. `gallica-page` et `gallica-modale`) : rien ne dépend d'un identifiant fixe. Le lien « Recherche avancée » pointe vers `https://gallica.bnf.fr/html/und/recherche-avancee`.

---

## 6. Mur d'images du bloc Collections (accueil) ❓

Proposition : d'accord pour une liste d'images qui s'empilent en colonnes. Les images sont **décoratives** : l'ordre peut différer entre le téléphone et le desktop. Seul le bouton « Explorer » est cliquable.

---

## 7. Familles de tags ❓

D'après le prototype :

1. **L'espace** : un seul par article. Il fixe l'adresse, le fil d'Ariane et le menu.
2. **Les tags de classement** : ceux de l'espace de l'article, plusieurs possibles. Le même libellé n'existe pas dans deux espaces.
3. **Le territoire et la localisation** : un champ à part, pas un tag de classement. Ce sont les pastilles des pages territoire.
4. **Les rebonds** : en pied d'article. Les tags de l'article (rebonds naturels) + des tags d'**autres espaces** ajoutés à la main. C'est la « subtilité » dont vous vous souvenez.

À confirmer par Thomas : peut-on aussi ajouter en rebond un **territoire** ?

---

## 8. Les tags en haut et en bas d'un article ✅

- **En haut, en rouge** : ce n'est pas un tag, c'est le **fil d'Ariane** : le nom de l'espace (cliquable, vers la page de l'espace) › le titre de l'article.
- **En bas, « Tags »** : les tags de classement de l'article, puis les rebonds. Tous cliquables : chacun ouvre la page de l'espace concerné filtrée sur ce tag (voir §2).
- **Dans les cartes** : sur les rails d'un espace, la ligne rouge sous le titre est le **tag de classement** (l'espace est déjà connu). Dans les listes qui mélangent les espaces (Recherche, Derniers articles), c'est le **nom de l'espace**. Le haut d'un article (l'espace) ne correspond donc aux cartes que dans les listes mélangées.

---

## 9. Ce qui doit être indexé par la recherche ❓

Le prototype cherche dans le titre, l'auteur et l'espace. Proposition : titre, chapô, texte de l'article, auteur, tags, espace, territoire. Pas les collections Gallica, qui ont leur propre champ.

---

## 10. « Voir les collections » et « Nos vidéos sur YouTube » ✅

Dans les deux cas, **un seul lien pour tout le bloc** : les images sont décoratives et défilent toutes seules, avec un bouton pause (obligatoire pour l'accessibilité). « Voir les collections » mène à /collections ; YouTube ouvre la chaîne du CIRDOC dans un nouvel onglet.

---

## Décisions de Thomas (au fil des échanges)

### Question 1 : rails (18 déc.)
- Un titre de rail n'est pas un tag. Les rails sont créés à la main (titre, ordre), sur les pages espace **et** territoire.
- Le contributeur range chaque article dans un rail. Filtrer par tag peut montrer des articles de plusieurs rails : c'est voulu (rail = place sur la page, tag = sujet).
- Validé : un seul rail par article et par page ; du plus récent au plus ancien ; pas de limite fixe, le rail défile ; rail vide masqué ; article sans rail trouvé par tags, recherche et derniers articles ; l'article à la une de l'espace n'est pas répété dans son rail.
- « Sur votre territoire » est un rail comme les autres.
- Formulaire de l'article : un champ « Rail dans l'espace » (rails de son espace) et, s'il est lié à un territoire, un champ « Rail dans le territoire » (rails de ce territoire). Un article peut être lié à plusieurs territoires : un rail à choisir pour chacun.
- Rails de la page Collections : chaque carte mène soit à une page Gallica (lien externe), soit à une page du site (ex. présentation d'une collection, /collections/lutte-du-larzac).
- Tags en pied d'article : les tags de l'article (automatiques) + des tags ajoutés à la main.
- Référence ou saisie complète : préférence pour la référence vers les pages du site (titre, image, adresse suivent tout seuls) ; saisie complète seulement pour les liens externes. Laisser le développeur juger ce qui est le plus pratique dans Drupal.
- Validés sans remarque : À la Une à la main (accueil, espaces, Collections) ; Qué de nòu ? automatique (7 derniers) ; mur d'images fixe, seul « Explorer » est un lien ; Autour de cet article automatique (8) ; À lire aussi à la main.

### Question 2 : tags des pages territoire et espace (18 déc.)
- Chaque espace et chaque territoire a ses propres tags (territoire : « Tout » + des lieux du territoire).
- Même fonctionnement partout : un clic filtre la page (liste des articles qui ont ce tag, tous rails confondus), un seul tag actif, second clic = page normale, adresse de la page + `?filtre=`. C'est la page liste par tag.

### Question 3 : index de Figures d'oc (18 déc.)
- Fonctionnement du prototype validé : lettres A–Z (lettres vides grisées, pas cliquables), clic = liste des personnes (vignette carrée + nom), second clic = referme, clic sur une personne = son portrait.
- Liste automatique, classée par initiale du nom de famille.
- Les portraits sont des pages du nouveau site (pas des liens vers Vidas).

### Question 4 : Recherche et Derniers articles (18 déc.)
- 50 par 50 sur les deux pages, sans pagination numérotée. Derniers articles : bouton « Articles plus anciens » ; Recherche : bouton « Plus de résultats ». Chaque bouton ajoute les 50 suivants sous la liste, sur la même page, et disparaît quand il n'y a plus rien.
- Derniers articles : du plus récent au plus ancien. Recherche sans mot = Derniers articles.

### Question 5 : deux barres de recherche Gallica (18 déc.)
Réponse retenue :
> Dans la maquette, les deux barres ouvrent simplement la page de résultats de Gallica dans un nouvel onglet, sans module Gallica (adresse ci-dessous). Si vous devez utiliser un module Gallica qui impose son identifiant, une seule barre peut l'utiliser par page. Nous proposons que la barre de la page Collections utilise le module, et que celle de la fenêtre de recherche reste un simple lien vers la page de résultats Gallica, avec le mot saisi. Visuellement, rien ne change.
> Pouvez-vous nous dire quel outil Gallica vous comptez utiliser ?
> Adresse utilisée dans la maquette : `https://gallica.bnf.fr/services/engine/search/sru?operation=searchRetrieve&version=1.2&exactSearch=false&collapsing=true&query=(gallica all "MOT")&keywords=MOT`

### Question 6 : mur d'images Collections de l'accueil (18 déc.)
- Solution du développeur acceptée : liste d'images qui s'empilent en colonnes ; l'ordre peut différer entre téléphone et desktop (images décoratives, seul « Explorer » est un lien).
- Précaution : garder des hauteurs d'images variées (proportions du prototype), pour un effet de mur et non de grille régulière.

### Question 7 : tags ajoutés à la main (18 déc.)
- En pied d'article : les tags de l'article + des tags ajoutés à la main (rebonds).
- Les tags ajoutés à la main peuvent venir de n'importe quel espace, y compris celui de l'article.
- On peut aussi ajouter un tag de territoire (un lieu) : il ouvre la page du territoire filtrée sur ce lieu.
- Un tag ajouté à la main ne fait pas entrer l'article dans la liste de ce tag : c'est un rebond, pas un classement.

### Question 8 : familles de tags (18 déc., validé)
1. L'espace : un seul par article (la rubrique : adresse, fil d'Ariane, menu).
2. Les tags de l'espace : liste propre à chaque espace, plusieurs par article, libellés uniques entre espaces. Pastilles des pages espace.
3. Les territoires et leurs lieux : liste de lieux propre à chaque territoire ; un article est lié à un ou plusieurs territoires et porte des lieux de ces territoires. Pastilles des pages territoire.
4. Les rebonds : tags de n'importe quel espace ou lieux de n'importe quel territoire, ajoutés à la main en pied d'article ; ils ne rangent pas l'article dans la liste correspondante.
- À part (pas des tags) : les rails, un par page (espace, et chaque territoire lié).

### Question 9 : tags en haut et en bas d'un article (18 déc.)
- En haut en rouge : le fil d'Ariane (espace cliquable › titre), pas un tag.
- En bas « Tags » : tags de l'espace, lieux, tags ajoutés à la main ; tous cliquables vers la page espace/territoire filtrée (`?filtre=`) = la page liste par tag.
- Cartes d'article : elles affichent un tag, pas le nom de l'espace, y compris sur les rails des pages territoire. Si plusieurs tags : le premier, dans l'ordre choisi par le contributeur.
- Rails des pages territoire : la carte affiche le tag du territoire (le lieu), comme une page espace affiche le tag de l'espace. Si plusieurs lieux : le premier.
- Recherche et Derniers articles : nom de l'espace + premier tag, avec un séparateur discret (ex. « CULTURE VIVANTE · FÊTES »). Le prototype n'affiche aujourd'hui que l'espace.

### Question 10 : indexation de la recherche (20 déc., validé)
- Indexées : Article (portraits de Figures d'oc compris), Dossier, Collection éditoriale, Présentation des collections. Champs : titre, chapô, texte, auteur, espace, tags, territoires et lieux.
- Non indexées : les pages qui listent (Accueil, Espaces, Territoires, Collections, Recherche, Derniers articles), les pages du pied de page, Gallica.
- Résultats 50 par 50, du plus pertinent au moins pertinent ; le titre « N articles » reste.

### Question 11 : blocs « Voir les collections » et YouTube (20 déc., validé)
- Un seul lien par bloc, images décoratives, bouton pause. Collections → /collections ; YouTube → chaîne du CIRDOC, nouvel onglet.

Email final : livrable/email-reponses-developpeur.md
