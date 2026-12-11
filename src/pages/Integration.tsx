import { Link } from 'react-router-dom'

import { typography } from '@/styles/typography'

const breakpoints = [
  ['Moins de 768', '16 px', 'Pleine largeur', 'Téléphone. En-tête 88 px, menu en panneau.'],
  ['768', '24 px', 'Pleine largeur', 'Tablette. Navigation dans l’en-tête, logo en ligne. Titre d’article 52 px, chapô 24 px.'],
  ['1024', '40 px', 'Pleine largeur', 'Desktop « lumière ». En-tête 112 px, logo 56 px, bandeaux crème #f7e9cf, fond #faf6ee.'],
  ['1280', 'au moins 40 px', 'Colonne de 1280 centrée', 'Les six espaces passent à 184 px de haut, tuiles en 22 px.'],
  ['1440', 'au moins 80 px', 'Colonne de 1600 centrée', 'Grille large. À 1920 : 160 px de chaque côté.'],
]

const fonts = [
  ['Bricolage Grotesque 14pt', '400, 500, 600, 700', 'Interface jusqu’à 22 px : libellés, boutons, titres de carte, navigation.'],
  ['Bricolage Grotesque 36pt', '600, 700, 800', 'Titres de 24 px et plus : titre de page, d’article, de Une, de bloc.'],
  ['Source Serif 4 13pt', '400', 'Textes de 13 et 14 px.'],
  ['Source Serif 4 18pt', '400, 400 italique, 600, 700', 'Lecture (18 px), chapô mobile (20 px), vers.'],
  ['Source Serif 4 24pt', '400', 'Chapô dès 768 (24 px).'],
  ['Source Serif 4 30pt', '600, 700', 'Citation (30 px) et guillemet (96 px).'],
]

const screens = [
  ['Accueil', 'Page d’accueil', 'occ-home, occ-header, occ-home-une + occ-une-card (desktop), occ-home-espaces + occ-space-card + occ-mark, occ-chip occ-chip-territoire, occ-home-viva-layout, occ-footer. Toute la carte À la Une est le lien. Au survol d’un espace, la seconde image du visuel apparaît en fondu.'],
  ['Espace', 'Page éditoriale', 'occ-header occ-header-sand, occ-intro occ-on-sand, occ-espace-une, occ-chip-row + occ-chip, occ-rail. Un filtre à la fois.'],
  ['Territoire', 'Page éditoriale', 'Même gabarit que l’espace. Le lieu est le libellé de carte, pas une pastille de plus.'],
  ['Article', 'Page de texte', 'occ-article-header occ-on-sand, occ-article-hero, occ-article-body. Titre et photo dans occ-col-opener (960), le reste dans occ-col-measure (664).'],
  ['Dossier', 'Page de texte', 'Même gabarit que l’article.'],
  ['Pied de page', 'Page de texte', 'Même gabarit que l’article. Fil d’Ariane : Accueil. Sans image, le bandeau ne s’affiche pas. Pas d’auteur, pas de rebonds.'],
  ['Collection éditoriale', 'Page de texte', 'Même gabarit que l’article, plus occ-documents-mark sous le titre.'],
  ['Collections', 'Page d’accueil du fonds', 'occ-collections, occ-header-dark, occ-collections-intro, occ-collections-une, mosaïques. Les vignettes ouvrent Gallica, sauf la page éditoriale.'],
  ['Recherche d’articles', 'Page de texte', 'occ-results-page, occ-search-header occ-on-sand, occ-field, type-result (24 px), occ-results + occ-result, occ-results-fill. Pas de filtre.'],
]

export function Integration() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10 text-text">
      <p className="type-ui-category text-[rgb(var(--color-text-brand))]">Intégration</p>
      <h1 className="type-title mt-3">Charte Occitanica</h1>
      <p className="type-editorial-lead mt-4 text-[rgb(var(--color-text-secondary))]">
        Version 2, décembre 2026 : mobile, tablette et desktop. Les chiffres sont dans la feuille CSS et dans l’outil de revue. Ne pas les reprendre à la pipette sur les captures.
      </p>

      <section className="mt-10">
        <h2 className="type-heading">Télécharger</h2>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <a
            className={`${typography.uiAction} inline-flex h-11 items-center bg-action px-4 text-[rgb(var(--color-action-content))] no-underline`}
            href="/integration/occitanica.zip"
          >
            Dossier complet
          </a>
          <a className="type-footer-title text-[rgb(var(--color-text-brand))] underline" href="/integration/occitanica.css">
            La feuille CSS seule
          </a>
          <a className="type-footer-title text-[rgb(var(--color-text-brand))] underline" href="/integration/specimen.html">
            Spécimen
          </a>
          <a className="type-footer-title text-[rgb(var(--color-text-brand))] underline" href="/revue/">
            Outil de revue responsive
          </a>
        </div>
        <p className="type-ui-caption mt-3 text-[rgb(var(--color-text-secondary))]">
          Le dossier contient <span className="font-semibold">occitanica.css</span>, le spécimen, les quinze fichiers de police et leurs licences. Garder <span className="font-semibold">fonts/</span> à côté de la feuille : les chemins sont relatifs.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="type-heading">Comment s’en servir</h2>
        <p className="type-reading mt-4">
          Poser la classe de la feuille sur le bloc Twig. Mobile d’abord, puis une media query sur la fenêtre par palier, en <span className="font-semibold">min-width</span>. Chaque règle porte son palier. Espacements en px, tailles de texte en rem (1 rem = 16 px, la valeur en px est en commentaire).
        </p>
        <p className="type-reading mt-4">
          Dans le prototype, les classes <span className="font-semibold">px-4</span>, <span className="font-semibold">gap-6</span>, <span className="font-semibold">bg-action</span>, <span className="font-semibold">home-*</span> ou <span className="font-semibold">site-b</span> sont internes. Elles ne vont pas dans le thème. Les rôles de texte, eux, gardent le même nom : un texte du prototype de classe <span className="font-semibold">type-card-title</span> se pose avec <span className="font-semibold">type-card-title</span>.
        </p>
        <p className="type-reading mt-4">
          L’outil de revue montre chaque page à 390, 768, 1024, 1280, 1440 et 1920 px. Il affiche les marges et les écarts mesurés, la liste des blocs et des rôles de texte en px et en rem. Il permet aussi de poser une capture de l’intégration à côté du prototype pour les comparer.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="type-heading">Paliers</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="type-ui-caption w-full border-collapse text-left">
            <thead className="text-[rgb(var(--color-text-secondary))]">
              <tr className="border-b border-[rgb(var(--color-border))]">
                <th className="py-2 pr-4 font-semibold">Dès (px)</th>
                <th className="py-2 pr-4 font-semibold">Gouttière</th>
                <th className="py-2 pr-4 font-semibold">Contenu</th>
                <th className="py-2 font-semibold">Ce qui change</th>
              </tr>
            </thead>
            <tbody>
              {breakpoints.map(([from, gutter, column, change]) => (
                <tr key={from} className="border-b border-[rgb(var(--color-border))] align-top">
                  <td className="py-2 pr-4 font-semibold">{from}</td>
                  <td className="py-2 pr-4">{gutter}</td>
                  <td className="py-2 pr-4">{column}</td>
                  <td className="py-2">{change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="type-ui-caption mt-3 text-[rgb(var(--color-text-secondary))]">
          Colonnes d’article : 960 px pour le titre et la photo d’ouverture, 664 px pour le texte, à tous les paliers.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="type-heading">Polices</h2>
        <p className="type-reading mt-4">
          Pas de police variable : un fichier par graisse et par taille optique. Les grandes tailles ont leur coupe, plus serrée et plus fine que la coupe de texte agrandie.
        </p>
        <ul className="mt-4 divide-y divide-[rgb(var(--color-border))] border-y border-[rgb(var(--color-border))]">
          {fonts.map(([family, weights, use]) => (
            <li key={family} className="grid gap-1 py-3 sm:grid-cols-[220px_1fr]">
              <p className="type-footer-title">{family}</p>
              <p className="type-ui-caption text-[rgb(var(--color-text-secondary))]">
                <span className="text-text">{weights}.</span> {use}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="type-heading">Couleurs sur le sable</h2>
        <p className="type-reading mt-4">
          Sur le sable #e8dcc4, le rouille de la charte ne fait que 4,2:1. Poser <span className="font-semibold">occ-on-sand</span> sur le bloc : le rouille passe à #a8341f (4,9:1) et le gris à #635850. Dès 1024, ces bandeaux deviennent crème et la couleur de la charte revient.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="type-heading">Pages</h2>
        <ul className="mt-4 divide-y divide-[rgb(var(--color-border))] border-y border-[rgb(var(--color-border))]">
          {screens.map(([screen, kind, use]) => (
            <li key={screen} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr]">
              <p className="type-footer-title">{screen}</p>
              <p className="type-ui-caption text-[rgb(var(--color-text-secondary))]">
                <span className="text-text">{kind}.</span> {use}
              </p>
            </li>
          ))}
        </ul>
        <p className="type-ui-caption mt-4 text-[rgb(var(--color-text-secondary))]">
          La recherche dans les documents, la liste de résultats Gallica et le visualiseur ne se redessinent pas. On y paramètre les couleurs et le logo.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="type-heading">Liste courte</h2>
        <p className="type-reading mt-4">
          Résultats de recherche et derniers articles. Le pied de page ne remonte jamais dans l’écran quand la liste est courte. Le bloc au-dessus du pied de page (en-tête, bandeau de recherche, liste) fait au minimum la hauteur de la fenêtre. L’espace entre le dernier contenu et le pied de page s’étire pour combler ce minimum. Le bandeau bordeaux commence donc au bas de l’écran, et on le fait défiler pour le lire.
        </p>
        <p className="type-reading mt-4">
          Cet espace a un plancher de 64 px. Quand la liste est plus haute que la fenêtre, il ne grandit plus : il reste 64 px, et le pied de page suit le contenu. Le plancher se mesure après le dernier élément de la zone, y compris le bouton « Articles plus anciens » quand il est là.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="type-heading">À laisser</h2>
        <p className="type-reading mt-4">
          La barre noire du prototype et le lien « Afficher la barre » du pied de page. Les écrans encore en wireframe (/menu, l’espace Scène, /collections/presentation). La page <Link className="underline" to="/design-system">Design system</Link> sert à voir le rendu : les valeurs à intégrer sont dans le fichier CSS.
        </p>
      </section>
    </div>
  )
}
