# Article : fonctionnement prévu (notes de travail)

Document de travail de Thomas, à revoir avec le développeur. Il n'est pas livré : il a été retiré du dossier d'intégration le 15 décembre 2026.

## Espace et tags

- Un article a un seul espace. Il fixe l'adresse, le fil d'Ariane et le menu.
- Les tags de classement sont ceux de cet espace. Un article peut en avoir plusieurs.
- Le même libellé de tag n'existe pas dans deux espaces.

## Page d'un tag

- Le clic sur un tag remplace À la une et les carrousels par la liste des articles qui ont ce tag.
- Une pastille à la fois. Un second clic sur la pastille active revient à la page de l'espace.
- L'adresse reste celle de l'espace, avec `?filtre=`. Le fil d'Ariane ne descend pas d'un niveau.
- Sur cette liste : pas de tag sous le titre, pas de seconde À la une.

## Rebonds (pied d'article)

- Les rebonds sont des pastilles en pied d'article. Chacune ouvre la page d'un tag.
- **Rebonds naturels** : les tags de l'article affiché.
- **Rebonds ajoutés à la main** : d'autres tags, ajoutés en plus dans le back-office.
- La pastille affiche le nom du tag, sans le nom de l'espace.

## Autour de cet article

- Remontée **automatique** uniquement : pas d'article choisi à la main.
- **8 articles.**
- D'abord les articles qui ont le ou les mêmes tags. S'il n'y en a pas d'autres, des articles du même espace.
- L'article affiché est exclu.

À préciser avec le développeur :
- s'il y a moins de 8 articles avec les mêmes tags, complète-t-on avec des articles du même espace ?
- les tags ajoutés à la main en rebond comptent-ils pour la remontée ?

## Ce que le formulaire article ne demande pas

- Les carrousels et À la une se règlent sur la page de l'espace.
- Le territoire est un champ à part. Ce n'est pas un tag, et il n'a pas de pastille à côté des tags.
- « À lire aussi » est l'encart dans le corps. Ce n'est pas le rail « Autour de cet article ».

## Écarts connus avec le prototype

- Le prototype remonte encore d'abord des articles liés à la main dans « Autour de cet article » (`suggestions` dans `src/data/editorialArticle.ts`). Visuellement, rien ne le montre.
- La maquette du formulaire (`ArticleForm.tsx`, dans ce dossier) a encore un champ « articles liés à la main » : il ne correspond plus aux règles ci-dessus.
