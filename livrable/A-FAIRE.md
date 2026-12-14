# OCCITANICA : à faire avant la livraison

Qui fait quoi : **Thomas**, **Claude**, ou **?** (à décider).

## Éléments graphiques à reprendre

| # | Quoi | Problème | Qui |
|---|---|---|---|
| 1 | Bandeaux larges des espaces (dès 768 px), 6 fichiers | Ils font 1024 px de large alors qu'ils s'affichent jusqu'à 1920 px et plus : flous sur desktop. Il faut viser 2880 px de large. | ? |
| 1a | Culture vivante, Figures d'oc, Plein cadre | ✅ Refaits nets, même cadrage (Figures d'oc 2601 px, Plein cadre 2280 px). Reste : Culture vivante plafonne à 1354 px, sa photo d'origine est trop petite : fournir une source plus grande. | Claude / Thomas (source) |
| 1b | Musiques, Histoires de…, Littérature | La photo a été agrandie sur les côtés (remplissage génératif). Les parties ajoutées n'existent qu'en 1024 px : à refaire dans Photoshop sur la photo pleine définition. Pour Littérature, la photo d'origine (1178 px) est aussi trop petite. | ? |
| 2 | O en filigrane des affiches desktop (accueil) | Simulations recolorées : à refaire sur #F7E9CF. Sources dans `livrable/filigranes-espaces/`. | Thomas |
| 5 | Bandeaux mobiles (3:1) | 1024 px : nets sur téléphone. Pas d'action. | — |
| 3 | Favicon Occitanica | ✅ Le signe en rouille #B83A26, sans fond. Lisible sur onglet clair et sombre. | Claude |
| 4 | Logos partenaires (pied de page) | Emplacements vides. | ? |

## Contenus d'exemple (pas bloquant, pour info)

Ces photos sont des exemples et viendront du CMS. Certaines sont trop petites pour leur emplacement et paraissent floues sur desktop : `une-d` (552 px), photo Boha (550 px), `col-1` (720 px), `une-a`, `une-b`, `une-c`. D'autres sont beaucoup trop lourdes (photos de 4000 px en PNG, 5 à 8 Mo) : `col-2` à `col-7`, `intro-musiques`, `intro-figures`, `intro-cadre`.

## Dossier d'intégration

- [x] Formats d'images dans le dossier : 16/9 et 10/11 pour les photos d'articles, diaporama au format libre (cadre 3/2), bandeaux. | Claude
- [ ] Mettre à jour `SYNTHESE.md` et `RAPPORT.md` avec les derniers changements. | Claude
- [ ] Contrôle final : accessibilité à 390 et 1440, comparaison des captures. | Claude

## À garder en tête

- Le menu Intégration existe en deux exemplaires : dans le prototype (`src/components/features/IntegrationMenu.tsx`) et dans l'outil Mesures (`public/revue/index.html`). Toute modification se fait aux deux endroits.

## Décisions en attente

- [ ] Le lien « Afficher la barre » visible par le client dans le pied de page. | Thomas
- [ ] Supprimer la page `/sitemap`, périmée (anciens noms d'espaces). | Thomas
- [ ] Mise en ligne (fusion dans `main`). | Thomas
