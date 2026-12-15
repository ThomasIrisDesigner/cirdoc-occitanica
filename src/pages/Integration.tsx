import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { ArticleForm } from '@/components/integration/ArticleForm'
import { ArticleRules } from '@/components/integration/ArticleRules'

/* Dossier d'intégration : une page courte, en tableaux. Les chiffres sont dans la feuille CSS
   et dans l'outil de mesures ; ici, seulement ce qu'il faut pour s'orienter. */

const tools = [
  { label: 'Feuille CSS', href: '/integration/occitanica.css', note: 'Jetons, rôles de texte, composants, paliers.', external: true },
  { label: 'Dossier complet (zip)', href: '/integration/occitanica.zip', note: 'La feuille, le spécimen, les 15 polices et leurs licences.', download: true },
  { label: 'Mesures', href: '/revue/', note: 'Chaque page aux 6 largeurs, marges et écarts en px.', external: true },
  { label: 'Spécimen', href: '/integration/specimen.html', note: 'Rendu de la feuille seule.', external: true },
  { label: 'Design system', to: '/design-system', note: 'Couleurs, textes, espacements, composants de base.' },
]

type Row = { page: string; url: string; gabarit: string; example?: string; revue?: string }

const structure: Row[] = [
  { page: 'Accueil', url: '/', gabarit: 'Accueil', example: '/', revue: 'home' },
  { page: 'Espace ×6', url: '/espaces/{espace}', gabarit: 'Rubrique', example: '/espaces/musique', revue: 'espace-musique' },
  { page: 'Territoire ×4', url: '/territoires/{territoire}', gabarit: 'Rubrique', example: '/territoires/gascogne', revue: 'territoire-gascogne' },
  { page: 'Article', url: '/espaces/{espace}/{article}', gabarit: 'Texte', example: '/espaces/musique/boha', revue: 'article-boha' },
  { page: 'Dossier', url: '/dossiers/{dossier}', gabarit: 'Texte', example: '/dossiers/lutte-du-larzac', revue: 'dossier-larzac' },
  { page: 'Collections', url: '/collections', gabarit: 'Collections', example: '/collections', revue: 'collections' },
  { page: 'Collection éditoriale', url: '/collections/{collection}', gabarit: 'Texte', example: '/collections/lutte-du-larzac', revue: 'collection-larzac' },
  { page: 'Présentation des collections', url: '/articles/presentation-des-collections', gabarit: 'Texte', example: '/articles/presentation-des-collections', revue: 'article-presentation' },
  { page: 'Recherche d’articles', url: '/recherche?q=…', gabarit: 'Liste', example: '/recherche?q=boha', revue: 'recherche' },
  { page: 'Derniers articles', url: '/derniers-articles', gabarit: 'Liste', example: '/derniers-articles', revue: 'derniers-articles' },
  { page: 'Pages du pied ×6', url: '/mentions-legales, /partenaires…', gabarit: 'Texte', example: '/mentions-legales', revue: 'mentions-legales' },
  { page: 'Recherche Gallica, visualiseur', url: 'Gallica', gabarit: 'Hors maquette', },
]

const gabarits: Array<{ name: string; pages: string; blocks: string; classes: string }> = [
  {
    name: 'Accueil',
    pages: 'Accueil',
    blocks: 'En-tête · À la Une (carrousel) · Les espaces · Nos territoires · Qué de nòu ? · Collections ! · Pied de page',
    classes: 'occ-home-une, occ-une-card, occ-home-espaces, occ-space-card, occ-chip-territoire, occ-home-viva-layout',
  },
  {
    name: 'Rubrique',
    pages: 'Espaces, territoires',
    blocks: 'En-tête sable · Bandeau · À la une de la rubrique · Filtres · Rails de cartes · Collections (territoire) · Pied de page',
    classes: 'occ-header-sand, occ-intro (+ occ-intro-title, occ-intro-sub pour un territoire), occ-espace-une, occ-chip-row, occ-chip, occ-rail, occ-rail-card',
  },
  {
    name: 'Texte',
    pages: 'Article, dossier, collection éditoriale, présentation, pages du pied',
    blocks: 'En-tête sable · Tête (fil d’Ariane, titre, chapô, auteur) · Photo d’ouverture · Corps · À lire aussi · Pied de page',
    classes: 'occ-article-header, occ-article-hero, occ-article-body, occ-col-opener (960), occ-col-measure (664)',
  },
  {
    name: 'Collections',
    pages: 'Collections',
    blocks: 'En-tête sombre · Recherche Gallica · À la une · Collections phares · En images · Vidéos · Fonds · Pied de page',
    classes: 'occ-collections, occ-header-dark, occ-collections-intro, occ-collections-une, occ-field-dark',
  },
  {
    name: 'Liste',
    pages: 'Recherche, derniers articles',
    blocks: 'En-tête · Bandeau de recherche · Liste d’articles · Articles plus anciens · Pied de page',
    classes: 'occ-results-page, occ-search-header, occ-field, occ-results, occ-result, occ-results-fill',
  },
]

const components: Array<[string, string, string]> = [
  ['En-tête', 'occ-header (+ -sand, -dark, -compact)', 'Toutes les pages. 88 px, 112 dès 1024. Barre compacte de 64 px au retour du défilement.'],
  ['Bandeau Espaces / Territoires', 'occ-header-band', 'Desktop : s’ouvre sous l’en-tête depuis la navigation.'],
  ['Menu', 'occ-menu, occ-menu-bar, occ-menu-sheet, occ-menu-item', 'Sous 768 seulement : panneau plein écran depuis le bouton menu. Mesures : Menu ouvert.'],
  ['Panneau de recherche', 'occ-search-panel, occ-search-block, occ-resource-list', 'Loupe de l’en-tête. Plein écran sous 768, volet sous l’en-tête dès 768. Mesures : Recherche ouverte.'],
  ['Pied de page', 'occ-footer, occ-footer-disc, occ-partners (+ occ-partner-grand : CIRDOC ; occ-partner-tres-grand : Collex ; occ-partner-petit : BnF)', 'Toutes les pages. Logos dans ressources/logos/partenaires.'],
  ['Bouton d’action', 'occ-button', '44 px, capitales.'],
  ['Lien d’action', 'occ-link-action', 'Lire l’article →, Voir les derniers articles →'],
  ['Pastille filtre', 'occ-chip, occ-chip-row', 'Rubriques. Une seule active.'],
  ['Pastille territoire', 'occ-chip-territoire', 'Accueil.'],
  ['Champ de recherche', 'occ-field (+ -dark)', 'Liste, Collections, panneau de recherche.'],
  ['Tuile d’espace', 'occ-space-card, occ-mark', 'Accueil. Rail sous 1024, six colonnes dès 1024.'],
  ['Carte de rail', 'occ-rail-card', 'Rubriques, à lire aussi.'],
  ['Ligne d’article', 'occ-result, occ-viva-thumb, occ-list-title', 'Qué de nòu ?, liste, recherche.'],
  ['Légende d’image', 'occ-legend', 'Corps d’article.'],
  ['Citation, vers', 'type-pull-quote, occ-verse', 'Corps d’article.'],
  ['Image fixée, diaporama', 'occ-figure-fixed, occ-carousel', 'Corps d’article.'],
  ['Pagination de la Une', 'occ-dots, occ-dot', 'Accueil.'],
]

const RES = '/integration/ressources'

const logos: Array<[string, string, boolean]> = [
  ['occitanica-signe.svg', 'Signe', false],
  ['occitanica-nom.svg', 'Nom', false],
  ['occitanica-signe-clair.svg', 'Signe, fond sombre', true],
  ['occitanica-nom-clair.svg', 'Nom, fond sombre', true],
  ['favicon.svg', 'Favicon (sans fond, rouille)', false],
]

const icons = [
  'recherche', 'menu', 'fermer', 'chevron-gauche', 'chevron-droite', 'collections', 'contact', 'courriel',
  'facebook', 'linkedin', 'instagram', 'youtube', 'lecture', 'plus', 'point', 'filet-trait', 'filet-signe',
]

// [dossier, nom, largeur du bandeau large en px, version définitive]
const espaceAssets: Array<[string, string, number, boolean]> = [
  ['culture-vivante', 'Culture vivante', 2880, true],
  ['litterature', 'Littérature', 2880, true],
  ['figures-oc', 'Figures d’oc', 2601, true],
  ['musiques', 'Musiques', 2880, true],
  ['histoires', 'Histoires de…', 2880, true],
  ['plein-cadre', 'Plein cadre', 2280, true],
]

// [format, où, plus grand affichage, fichier à produire]
const imageFormats: Array<[string, string, string, string]> = [
  ['16/9', 'Une de l’accueil dès 1024 (816 × 459, puis 996 × 560 dès 1280), photo d’ouverture d’article, Une d’espace, cartes des rails, vignettes de liste dès 768. Recadrées dans un cadre d’une autre forme : Une de l’accueil de 768 à 1023 (640 × 400) et photo de Collections dès 1024 (hauteur de la colonne)', '996 × 560', '1920 × 1080'],
  ['10/11', 'Une de l’accueil sous 768 (304 × 336), vignettes de liste sous 768 (80 × 88)', '304 × 336', '720 × 792'],
  ['Libre', 'Diaporama d’article : cadre fixe 3/2, image entière dedans (object-fit: contain) sur fond crème, sans recadrage', '616 × 411', 'Au plus 1232 × 822'],
  ['3:1', 'Bandeau d’espace et de territoire sous 768 (132 px de haut ; recadré en haut et en bas au-delà de 390)', '767 × 132', '1024 × 341'],
  ['6:1', 'Bandeau d’espace et de territoire dès 768 (recadré en haut et en bas sur les grands écrans)', '1920 × 188', '2880 × 480'],
]

const examplePhotos = [
  'une-a.jpg', 'une-b.jpg', 'une-c.jpg', 'une-d.jpg', 'boha-cornemuse-landes.jpg',
  'col-1.jpg', 'col-2.jpg', 'col-3.jpg', 'col-4.jpg', 'col-5.jpg', 'col-6.jpg', 'col-7.jpg', 'col-8.jpg', 'col-9.jpg',
  'viva-a.jpg', 'viva-b.jpg', 'viva-c.jpg', 'yt-francois.jpg', 'yt-kaufmann.jpg', 'yt-marchand.jpg', 'yt-marti.jpg',
]

const breakpoints: Array<[string, string, string]> = [
  ['moins de 768', '16 px', 'Pleine largeur. En-tête 88 px, menu en panneau.'],
  ['768', '24 px', 'Navigation dans l’en-tête. Titre d’article 52 px.'],
  ['1024', '40 px', 'En-tête 112 px, bandeaux crème, fond #fdfbf7.'],
  ['1280', '≥ 40 px', 'Colonne de 1280 centrée.'],
  ['1440', '≥ 80 px', 'Colonne de 1600 centrée.'],
]

const fonts: Array<[string, string, string]> = [
  ['Bricolage Grotesque 14pt', '400 500 600 700', 'Interface jusqu’à 22 px'],
  ['Bricolage Grotesque 36pt', '600 700 800', 'Titres de 24 px et plus'],
  ['Source Serif 4 13pt', '400', 'Textes de 13 et 14 px'],
  ['Source Serif 4 18pt', '400, 400 ital., 600, 700', 'Lecture, chapô mobile, vers'],
  ['Source Serif 4 24pt', '400', 'Chapô dès 768'],
  ['Source Serif 4 30pt', '600 700', 'Citation, guillemet'],
]

const rules: Array<[string, string]> = [
  ['Mobile d’abord', 'Une media query par palier, en min-width. Espacements en px, textes en rem.'],
  ['Texte sur le sable', 'Poser occ-on-sand sur un bloc sable #e8dcc4 : le rouille passe à #a8341f pour garder 4,5:1.'],
  ['Fond blanc', 'Le blanc sous le texte des pages de texte et de la liste est voulu.'],
  ['Liste courte', 'Le pied de page reste sous l’écran : la zone au-dessus fait au moins 100dvh, l’espace avant le pied s’étire, 64 px au minimum.'],
  ['Accessibilité', 'Organisme public, RGAA. Focus visible partout (classes occ-focus), contrastes déjà vérifiés.'],
]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-12 scroll-mt-12">
      <h2 id={`${id}-title`} className="type-heading">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

const th = 'py-2 pr-4 font-semibold text-[rgb(var(--color-text-secondary))]'
const td = 'py-2 pr-4 align-top'
const row = 'border-b border-[rgb(var(--color-border))]'
const link = 'text-[rgb(var(--color-text-brand))] underline underline-offset-[3px]'

export function Integration() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10 text-text">
      <p className="type-ui-category text-[rgb(var(--color-text-brand))]">Intégration</p>
      <h1 className="type-title mt-3">Dossier d’intégration</h1>
      <p className="type-editorial-lead mt-4 max-w-2xl text-[rgb(var(--color-text-secondary))]">
        Le prototype fait foi. Cette page sert à s’orienter. Les valeurs sont dans la feuille CSS et dans les mesures : ne pas les relever sur les captures.
      </p>

      <nav aria-label="Sommaire" className="type-ui-label mt-6 flex flex-wrap gap-x-4 gap-y-2">
        {[
          ['outils', 'Outils'],
          ['structure', 'Structure'],
          ['gabarits', 'Gabarits'],
          ['composants', 'Composants'],
          ['ressources', 'Ressources'],
          ['grille', 'Grille'],
          ['polices', 'Polices'],
          ['article', 'Article'],
          ['regles', 'Règles'],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`} className={link}>
            {label}
          </a>
        ))}
      </nav>

      <Section id="outils" title="Outils">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <li key={tool.label} className="border border-[rgb(var(--color-border))] p-4">
              {tool.to ? (
                <Link to={tool.to} className={`type-footer-title ${link}`}>
                  {tool.label}
                </Link>
              ) : (
                <a
                  href={tool.href}
                  className={`type-footer-title ${link}`}
                  {...(tool.download ? { download: true } : {})}
                  {...(tool.external ? { target: '_blank', rel: 'noopener' } : {})}
                >
                  {tool.label}
                  {tool.external ? <span className="sr-only">, nouvel onglet</span> : null}
                </a>
              )}
              <p className="type-ui-caption mt-1 text-[rgb(var(--color-text-secondary))]">{tool.note}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="structure" title="Structure du site">
        <div className="overflow-x-auto" tabIndex={0}>
          <table className="type-ui-caption w-full border-collapse text-left">
            <thead>
              <tr className={row}>
                <th className={th}>Page</th>
                <th className={th}>Adresse</th>
                <th className={th}>Gabarit</th>
                <th className={th}>Voir</th>
              </tr>
            </thead>
            <tbody>
              {structure.map((item) => (
                <tr key={item.page} className={row}>
                  <td className={`${td} font-semibold`}>{item.page}</td>
                  <td className={td}>
                    <code>{item.url}</code>
                  </td>
                  <td className={td}>{item.gabarit}</td>
                  <td className={`${td} whitespace-nowrap`}>
                    {item.example ? (
                      <Link to={item.example} className={link}>
                        Prototype
                      </Link>
                    ) : null}
                    {item.revue ? (
                      <>
                        {' · '}
                        <a href={`/revue/#1440-${item.revue}`} className={link}>
                          Mesures
                        </a>
                      </>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="type-ui-caption mt-3 text-[rgb(var(--color-text-secondary))]">
          Recherche Gallica et visualiseur : pas de maquette, seulement les couleurs et le logo à paramétrer.
        </p>
      </Section>

      <Section id="gabarits" title="Gabarits">
        <div className="overflow-x-auto" tabIndex={0}>
          <table className="type-ui-caption w-full border-collapse text-left">
            <thead>
              <tr className={row}>
                <th className={th}>Gabarit</th>
                <th className={th}>Pages</th>
                <th className={th}>Blocs, de haut en bas</th>
                <th className={th}>Classes</th>
              </tr>
            </thead>
            <tbody>
              {gabarits.map((item) => (
                <tr key={item.name} className={row}>
                  <td className={`${td} font-semibold`}>{item.name}</td>
                  <td className={td}>{item.pages}</td>
                  <td className={td}>{item.blocks}</td>
                  <td className={td}>
                    <code>{item.classes}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="composants" title="Composants">
        <div className="overflow-x-auto" tabIndex={0}>
          <table className="type-ui-caption w-full border-collapse text-left">
            <thead>
              <tr className={row}>
                <th className={th}>Composant</th>
                <th className={th}>Classes</th>
                <th className={th}>Où, comment</th>
              </tr>
            </thead>
            <tbody>
              {components.map(([name, classes, use]) => (
                <tr key={name} className={row}>
                  <td className={`${td} font-semibold`}>{name}</td>
                  <td className={td}>
                    <code>{classes}</code>
                  </td>
                  <td className={td}>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="type-ui-caption mt-3 text-[rgb(var(--color-text-secondary))]">
          Les textes : classes type-* de la feuille, mêmes noms que dans le prototype.
        </p>
      </Section>

      <Section id="ressources" title="Ressources graphiques">
        <p className="type-ui-caption text-[rgb(var(--color-text-secondary))]">
          <a href="/integration/ressources.zip" download className={link}>
            Tout télécharger (zip)
          </a>{' '}
          · Logos, favicon et icônes en SVG. Les icônes sont en currentColor : elles prennent la couleur du texte.
        </p>

        <h3 className="type-footer-title mt-6">Formats d’images</h3>
        <p className="type-ui-caption mt-1 text-[rgb(var(--color-text-secondary))]">
          Chaque photo d’article existe en deux recadrages dans le CMS : 16/9 et 10/11. Les images du diaporama gardent leur format. Quand un cadre n’a pas exactement la forme de l’image, l’image le remplit et ce qui dépasse est coupé, à partir du centre (object-fit: cover) : le sujet doit donc rester au centre. Fichiers à produire : environ deux fois le plus grand cadre, pour les écrans haute définition.
        </p>
        <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Formats d’images">
          <table className="type-ui-caption w-full border-collapse text-left">
            <thead>
              <tr className={row}>
                <th className={th}>Format</th>
                <th className={th}>Où</th>
                <th className={th}>Plus grand cadre (px)</th>
                <th className={th}>Fichier à produire (px)</th>
              </tr>
            </thead>
            <tbody>
              {imageFormats.map(([format, where, display, file]) => (
                <tr key={format} className={row}>
                  <td className={`${td} font-semibold whitespace-nowrap`}>{format}</td>
                  <td className={td}>{where}</td>
                  <td className={`${td} whitespace-nowrap`}>{display}</td>
                  <td className={`${td} whitespace-nowrap`}>{file}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="type-footer-title mt-8">Logos</h3>
        <ul className="mt-3 flex flex-wrap gap-3">
          {logos.map(([file, label, dark]) => (
            <li key={file} className="w-40">
              <a href={`${RES}/logos/${file}`} download className="block">
                <span className={`grid h-24 place-items-center border border-[rgb(var(--color-border))] p-4 ${dark ? 'bg-[rgb(var(--color-text))]' : 'bg-[rgb(var(--color-background-warm))]'}`}>
                  <img src={`${RES}/logos/${file}`} alt="" className="max-h-14 max-w-full" />
                </span>
                <span className="type-ui-caption mt-1 block">{label}</span>
                <code className="type-ui-caption block text-[rgb(var(--color-text-secondary))]">{file}</code>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="type-footer-title mt-8">Icônes</h3>
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-9">
          {icons.map((name) => (
            <li key={name}>
              <a href={`${RES}/icones/${name}.svg`} download className="flex flex-col items-center gap-2 border border-[rgb(var(--color-border))] px-1 py-3 text-center">
                <img src={`${RES}/icones/${name}.svg`} alt="" className="h-6 w-6 object-contain" />
                <code className="type-ui-credit break-all">{name}</code>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="type-footer-title mt-8">Espaces</h3>
        <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Ressources des espaces">
          <table className="type-ui-caption w-full border-collapse text-left">
            <thead>
              <tr className={row}>
                <th className={th}>Espace</th>
                <th className={th}>Tuile mobile</th>
                <th className={th}>Affiche desktop</th>
                <th className={th}>Bandeau mobile</th>
                <th className={th}>Bandeau large</th>
              </tr>
            </thead>
            <tbody>
              {espaceAssets.map(([slug, label, largeWidth, final]) => (
                <tr key={slug} className={row}>
                  <td className={`${td} font-semibold`}>
                    {label}
                    <code className="block font-normal text-[rgb(var(--color-text-secondary))]">espaces/{slug}/</code>
                  </td>
                  <td className={td}>
                    <img src={`${RES}/espaces/${slug}/tuile-mobile.png`} alt="" className="h-16 w-auto bg-[rgb(var(--color-surface-emphasis))]" />
                  </td>
                  <td className={td}>
                    <img src={`${RES}/espaces/${slug}/affiche-desktop.webp`} alt="" className="h-16 w-auto" />
                  </td>
                  <td className={td}>
                    <img src={`${RES}/espaces/${slug}/bandeau.jpg`} alt="" className="h-16 w-auto" />
                  </td>
                  <td className={td}>
                    <img src={`${RES}/espaces/${slug}/bandeau-large.jpg`} alt="" className="h-10 w-auto" />
                    <span className={`mt-1 block ${final ? '' : 'text-[rgb(var(--color-text-brand))]'}`}>
                      {largeWidth} px{final ? '' : ' · version nette à venir'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="type-ui-caption mt-3 text-[rgb(var(--color-text-secondary))]">
          Chaque dossier contient aussi les versions au survol. Tuile 200 × 248 (sous 1024), affiche 400 × 496 (dès 1024), toutes deux en ×2. Bandeau mobile 1024 × 341 (3:1, sous 768). Bandeau large 6:1 (dès 768), cible 2880 px de large : il est affiché en object-fit: cover, donc rogné en haut et en bas sur les grands écrans, le sujet doit rester au centre. Les O crème des affiches sont provisoires.
        </p>

        <h3 className="type-footer-title mt-8">Photos d’exemple</h3>
        <p className="type-ui-caption mt-1 text-[rgb(var(--color-text-secondary))]">
          Les photos utilisées dans le prototype (Une, articles, collections, vidéos), dossier <code>photos-exemples/</code>. Ce sont des exemples pour la mise en page : les vraies viendront du CMS. Leurs tailles et leurs formats ne sont pas des références.
        </p>
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
          {examplePhotos.map((file) => (
            <li key={file}>
              <a href={`${RES}/photos-exemples/${file}`} download className="block">
                <img src={`${RES}/photos-exemples/${file}`} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <code className="type-ui-credit mt-1 block break-all">{file}</code>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <div className="grid gap-x-12 lg:grid-cols-2">
        <Section id="grille" title="Grille et paliers">
          <table className="type-ui-caption w-full border-collapse text-left">
            <thead>
              <tr className={row}>
                <th className={th}>Dès (px)</th>
                <th className={th}>Gouttière</th>
                <th className={th}>Ce qui change</th>
              </tr>
            </thead>
            <tbody>
              {breakpoints.map(([from, gutter, change]) => (
                <tr key={from} className={row}>
                  <td className={`${td} font-semibold`}>{from}</td>
                  <td className={td}>{gutter}</td>
                  <td className={td}>{change}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="type-ui-caption mt-3 text-[rgb(var(--color-text-secondary))]">
            Articles : 960 px pour le titre et la photo, 664 px pour le texte.
          </p>
        </Section>

        <Section id="polices" title="Polices">
          <table className="type-ui-caption w-full border-collapse text-left">
            <thead>
              <tr className={row}>
                <th className={th}>Coupe</th>
                <th className={th}>Graisses</th>
                <th className={th}>Usage</th>
              </tr>
            </thead>
            <tbody>
              {fonts.map(([family, weights, use]) => (
                <tr key={family} className={row}>
                  <td className={`${td} font-semibold`}>{family}</td>
                  <td className={td}>{weights}</td>
                  <td className={td}>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="type-ui-caption mt-3 text-[rgb(var(--color-text-secondary))]">
            Pas de police variable : un fichier par graisse et par taille optique.
          </p>
        </Section>
      </div>

      <Section id="article" title="Article : règles et formulaire">
        <ArticleRules />
        <h3 className="type-footer-title mt-10">Formulaire de saisie (back-office)</h3>
        <p className="type-ui-caption mt-1 max-w-xl text-[rgb(var(--color-text-secondary))]">
          Maquette interactive des champs : changer l’espace change les tags proposés, et l’adresse et « Autour de cet article » se mettent à jour.
        </p>
        <div className="mt-4">
          <ArticleForm />
        </div>
      </Section>

      <Section id="regles" title="Règles">
        <dl className="type-ui-caption grid gap-x-6 gap-y-2 sm:grid-cols-[160px_1fr]">
          {rules.map(([term, detail]) => (
            <div key={term} className="contents">
              <dt className="font-semibold">{term}</dt>
              <dd className="mb-2 sm:mb-0">{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="type-ui-caption mt-6 text-[rgb(var(--color-text-secondary))]">
          À ignorer : la barre noire du prototype et les classes internes du prototype (px-4, gap-6, home-*, site-b…).
        </p>
      </Section>
    </div>
  )
}
