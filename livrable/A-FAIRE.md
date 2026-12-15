# OCCITANICA : à faire avant la livraison

Qui fait quoi : **Thomas**, **Claude**, ou **?** (à décider).

## Éléments graphiques à reprendre

| # | Quoi | Problème | Qui |
|---|---|---|---|
| 1 | Bandeaux larges des espaces (dès 768 px), 6 fichiers | Ils font 1024 px de large alors qu'ils s'affichent jusqu'à 1920 px et plus : flous sur desktop. Il faut viser 2880 px de large. | ? |
| 1a | Culture vivante, Figures d'oc, Plein cadre | ✅ Refaits nets, même cadrage. Culture vivante refait par Thomas en 2880 × 480 (15 déc.). Figures d'oc 2601 px et Plein cadre 2280 px : limite de leurs sources, suffisant en filigrane. | ✅ |
| 1b | Musiques, Histoires de…, Littérature | ✅ Refaits en 2880 × 480 par Thomas (15 déc.). | Thomas |
| 2 | O en filigrane des affiches desktop (accueil) | ✅ Refaits sur #F7E9CF par Thomas (15 déc.), en place dans le prototype et les ressources. | Thomas |
| 5 | Bandeaux mobiles (3:1) | 1024 px : nets sur téléphone. Pas d'action. | — |
| 3 | Favicon Occitanica | ✅ Le signe en rouille #B83A26, sans fond. Lisible sur onglet clair et sombre. | Claude |
| 4 | Logos partenaires (pied de page) | ✅ CIRDOC (bandeau, agrandi), BnF (vectoriel), Ethnopôle, Collex noir (15 déc.). | Thomas |

## Contenus d'exemple (pas bloquant, pour info)

Ces photos sont des exemples et viendront du CMS. Certaines sont trop petites pour leur emplacement et paraissent floues sur desktop : `une-d` (552 px), photo Boha (550 px), `col-1` (720 px), `une-a`, `une-b`, `une-c`. D'autres sont beaucoup trop lourdes (photos de 4000 px en PNG, 5 à 8 Mo) : `col-2` à `col-7`, `intro-musiques`, `intro-figures`, `intro-cadre`.

## Dossier d'intégration

- [x] Formats d'images dans le dossier : 16/9 et 10/11 pour les photos d'articles, diaporama au format libre (cadre 3/2), bandeaux. | Claude
- [ ] Mettre à jour `SYNTHESE.md` et `RAPPORT.md` avec les derniers changements. | Claude
- [ ] Contrôle final : accessibilité à 390 et 1440, comparaison des captures. | Claude

## À garder en tête

- Le menu Intégration existe en deux exemplaires : dans le prototype (`src/components/features/IntegrationMenu.tsx`) et dans l'outil Mesures (`public/revue/index.html`). Toute modification se fait aux deux endroits.

## Décisions en attente

- [x] ✅ 15 déc. Lien « Afficher la barre » retiré du pied de page. Lien développeur : /integration ouvre la barre pour toute la visite (?barre marche aussi sur n'importe quelle page).
- [x] ✅ 15 déc. `/sitemap` et `/home-ancienne` supprimées (redirigent vers l'accueil). Le formulaire article et ses règles, corrigés, sont gardés hors du site dans `livrable/regles-article/` (pas livrés : Thomas voit avec le développeur).
- [ ] Mise en ligne (fusion dans `main`). | Thomas
