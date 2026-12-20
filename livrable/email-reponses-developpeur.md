Bonjour,

Merci pour vos questions. Voici nos réponses, sous chacune d'elles.

---

> -il y a beaucoup de slider et de mosaiques dans les differentes page. les quel sont des remonté automatique et lesquel son des contribution manuel?
> pour les remonté auto il me faut la regle qui selection ce ce qui doit remonter
> pour les manuel y en a t il qui renvois vers l'exterieur
> idem pour les mise en une
> por les page interne je peut le faire via reference ou via contribution manuel complete

**Mises en une (manuelles)** : À la Une de l'accueil (carrousel), À la une de chaque page espace, À la une de la page Collections. Le contributeur les choisit.

**Rails des pages espace et territoire (manuels)** :
- Les titres des rails sont créés à la main, sur chaque page espace et chaque page territoire. Un titre de rail n'est pas un tag.
- Le contributeur range chaque article dans un rail. Dans le formulaire de l'article : un champ « Rail dans l'espace » (les rails de son espace) et, pour chaque territoire lié, un champ « Rail dans le territoire » (les rails de ce territoire). Un seul rail par article et par page.
- Dans un rail : du plus récent au plus ancien, sans limite fixe (le rail défile). Un rail vide est masqué.
- L'article à la une d'un espace n'est pas répété dans son rail.
- Un article sans rail se trouve par les tags, la recherche et Derniers articles.

**Remontées automatiques** :
- Accueil, « Qué de nòu ? » : les 7 derniers articles publiés (1 en grand, 6 en liste).
- Article, « Autour de cet article » : 8 articles. D'abord ceux qui ont le ou les mêmes tags ; s'il n'y en a pas d'autres, des articles du même espace. L'article affiché est exclu.
- L'index de Figures d'oc, les listes filtrées par tag, la Recherche et Derniers articles.

**Autres blocs manuels** : « À lire aussi » (encart dans le texte d'un article) ; les images du mur Collections de l'accueil (une sélection fixe) ; les rails de la page Collections.

**Liens vers l'extérieur** : sur la page Collections, chaque carte mène soit vers une page Gallica (nouvel onglet), soit vers une page du site (par exemple la présentation d'une collection). Sont aussi externes : la chaîne YouTube et les « autres ressources » de la fenêtre de recherche.

**Référence ou contribution complète** : nous préférons la référence pour les pages du site (le titre, l'image et l'adresse suivent l'article), et la contribution complète seulement pour les liens externes. Mais vous connaissez Drupal mieux que nous : choisissez ce qui sera le plus pratique pour les contributeurs.

---

> chaque page territoire a t elle ses propre tag? comment fonctionne les bouton de tag (filtre sur la page?)
> idem pour les page espace

Oui. Chaque espace a ses propres tags (par exemple Musiques : Nova cançon, Œuvres musicales, Chansons actuelles, Organologie / Lutherie, Collectages). Chaque territoire a les siens : « Tout », puis des lieux du territoire.

Le fonctionnement est le même sur les deux types de pages : un clic sur un tag **filtre la page**. À la une et les rails sont remplacés par la liste des articles qui portent ce tag, tous rails confondus. Un seul tag actif à la fois ; un second clic revient à la page normale. L'adresse reste celle de la page, avec `?filtre=` (par exemple `/espaces/musique?filtre=Collectages`).

---

> comment voyer vous le fonctionnement de l'index dans figure d'oc?

- Une ligne de lettres de A à Z. Les lettres sans personne sont grisées et ne sont pas cliquables.
- Un clic sur une lettre ouvre la liste des personnes de cette lettre (vignette carrée et nom) ; un second clic la referme.
- Un clic sur une personne ouvre son portrait. Les portraits sont des pages du site.
- La liste se remplit automatiquement à partir des portraits, classés par l'initiale du nom de famille.

---

> pour recherche et dernier article, combien de resultat par pages , y a til une pagination? vers quoi point "article plus ancien"?

50 résultats, sans pagination numérotée, sur les deux pages. « Articles plus anciens » (Derniers articles) et « Plus de résultats » (Recherche) ajoutent les 50 suivants **sous la liste, sur la même page**. Le bouton disparaît quand il n'y a plus rien à afficher.

Derniers articles va du plus récent au plus ancien. Une recherche lancée sans mot mène à Derniers articles.

---

> sur la page collection il y a un champs de recherche gallica. hors il y en a deja un dans la modal de recherche. cela va pposer un probleme car la recherche gallica s'appuie sur un
> identifiant et en html5 on ne peut pas avoir 2 fois le meme id dans uen meme page.

Dans la maquette, les deux barres ouvrent simplement la page de résultats de Gallica dans un nouvel onglet, sans module Gallica (adresse ci-dessous). Si vous devez utiliser un module Gallica qui impose son identifiant, une seule barre peut l'utiliser par page. Nous proposons que la barre de la page Collections utilise le module, et que celle de la fenêtre de recherche reste un simple lien vers la page de résultats Gallica, avec le mot saisi. Visuellement, rien ne change.

Pouvez-vous nous dire quel outil Gallica vous comptez utiliser ?

Adresse utilisée dans la maquette :
`https://gallica.bnf.fr/services/engine/search/sru?operation=searchRetrieve&version=1.2&exactSearch=false&collapsing=true&query=(gallica all "MOT")&keywords=MOT`

---

> en page d'accueil  bloc collection il ya une sorte de mur d'image au vu des differente maquette je vais devoir le gerer comme une liste d'image qui s'empile verticalement et change de colonne au fur et  a mesure
> je ne pourrait pas conserver l'ordre afficher en 320 car il est totalement different de celui des autre page

D'accord pour votre solution. Les images sont décoratives (seul le bouton « Explorer » est un lien) : l'ordre peut changer entre le téléphone et les grands écrans. Une seule précaution : gardez des hauteurs d'images variées, comme dans la maquette, pour obtenir un mur et non une grille régulière.

---

> je croit me souvenir qu'il ya une subtilité avec les tag (on pouvait choisir d'ajouter les tag d'autre espace/territoire)

Oui. En pied d'article, on affiche les tags de l'article, puis des tags ajoutés à la main (les rebonds) :
- un tag de **n'importe quel espace**, y compris celui de l'article ;
- ou un **lieu de n'importe quel territoire**.

Un clic ouvre la page de l'espace ou du territoire filtrée sur ce tag. Un tag ajouté à la main **ne fait pas entrer l'article** dans la liste de ce tag : c'est un rebond vers un autre sujet, pas un classement.

---

> quel sont les differente famille de tag?

1. **L'espace** : un seul par article. C'est la rubrique plutôt qu'un tag : il fixe l'adresse, le fil d'Ariane et le menu.
2. **Les tags de l'espace** : une liste par espace, plusieurs par article. Le même libellé n'existe pas dans deux espaces. Ce sont les pastilles des pages espace.
3. **Les territoires et leurs lieux** : une liste de lieux par territoire. Un article est lié à un ou plusieurs territoires et porte des lieux de ces territoires. Ce sont les pastilles des pages territoire.
4. **Les rebonds** : tags d'espace ou lieux de territoire ajoutés à la main en pied d'article (voir la question précédente).

À part, et ce ne sont pas des tags : **les rails**, dans lesquels le contributeur range l'article (voir la première question).

---

> les articles on un tag rouge en haut et plusieur en bas quels sont leur role? sont il clicable ? si oui il n'y a actuellement pas de page liste par tag (mais on peut s'inspirer de la recherche)
> le tag du haut est il bien celui repris dans les cards

- **En haut, en rouge** : ce n'est pas un tag, c'est le **fil d'Ariane**. Le nom de l'espace, cliquable vers la page de l'espace, puis le titre de l'article.
- **En bas, sous « Tags »** : les tags de l'espace, les lieux, puis les tags ajoutés à la main. Tous sont cliquables : chacun ouvre la page de son espace ou de son territoire filtrée sur ce tag.
- **La page liste par tag existe donc** : c'est la page espace ou territoire filtrée (`?filtre=`, voir la deuxième question).

**Dans les cartes**, la ligne rouge sous le titre n'est pas le haut de l'article :
- sur les rails d'une page espace : le premier tag de l'espace porté par l'article ;
- sur les rails d'une page territoire : le premier lieu de ce territoire ;
- dans Recherche et Derniers articles : le nom de l'espace et le premier tag, avec un séparateur discret (par exemple « CULTURE VIVANTE · FÊTES »).

« Premier » : dans l'ordre choisi par le contributeur.

---

> qu'est ce qui doit etre indexé dans la recherche?

- **Indexées** : les articles (portraits de Figures d'oc compris), les dossiers, les collections éditoriales et la présentation des collections. Champs : titre, chapô, texte, auteur, espace, tags, territoires et lieux.
- **Non indexées** : les pages qui listent d'autres pages (accueil, espaces, territoires, Collections, Recherche, Derniers articles), les pages du pied de page, et Gallica, qui a sa propre recherche.
- Résultats du plus pertinent au moins pertinent, 50 par 50.

---

> le bloc "voir les collection est il un simple lien avec  des image decorative ou chaque image est elle clicable ?
> idem pour nos video sur youtube.

Un simple lien dans les deux cas : les images sont décoratives.
- **« Voir les collections »** : tout le bloc mène à la page Collections.
- **« Nos vidéos sur YouTube »** : tout le bloc mène à la chaîne YouTube du CIRDOC, dans un nouvel onglet. Aucune image n'ouvre une vidéo précise. Dans la maquette, le bloc contient plusieurs liens vers la chaîne : un seul suffit.
- Les images défilent toutes seules : gardez le bouton pause, obligatoire pour l'accessibilité.

---

Je reste disponible si un point n'est pas clair.

Bien à vous,
Thomas
