import * as React from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

import { ArticleSearchPage } from '@/components/features/ArticleSearchPage'
import { LatestArticlesPage } from '@/components/features/LatestArticlesPage'
import { CollectionsPageView } from '@/components/features/CollectionsPageView'
import { EditorialArticle } from '@/components/features/EditorialArticle'
import { EspacePageView } from '@/components/features/EspacePageView'
import { DossierPage } from '@/components/features/DossierPage'
import { HomeView } from '@/components/features/HomeView'
import { TerritoirePageView } from '@/components/features/TerritoirePageView'
import { LARZAC_COLLECTION_PATH } from '@/data/collections'
import { LATEST_ARTICLES_PATH } from '@/data/latestArticles'
import { TERRITOIRES_CONFIG } from '@/data/territoires'
import { articleSeries, getDossier } from '@/data/dossiers'
import { getEditorialArticle, filtrePath, gabaritPath, EDITORIAL_SPECIMEN, PRESENTATION_ARTICLE, PRESENTATION_ARTICLE_PATH, LARZAC_ARTICLE, type EditorialArticleContent } from '@/data/editorialArticle'
import { getInstitutionPage } from '@/data/institutionPages'
import {
  articleFromPath,
  collectionFromPath,
  isInstitutionSlug,
  isEspaceKey,
  isTerritoireKey,
  pathForScreen,
  screenFromPath,
  type EspaceKey,
  type Screen,
  type TerritoireKey,
} from '@/lib/prototypeRoutes'

// ── Static data ───────────────────────────────────────────────────────────────

const espaces: Array<{
  key: EspaceKey
  label: string
  accroche: string
  colorVar: string
}> = [
  { key: 'fetes',     label: 'Culture vivante',   accroche: 'Des pratiques qui rassemblent',    colorVar: '--occ-espace-fetes' },
  { key: 'langue',    label: 'Littérature',       accroche: 'Textes et regards critiques',      colorVar: '--occ-espace-langue' },
  { key: 'portraits', label: "Figures d'oc",      accroche: 'Parcours, portraits, engagements', colorVar: '--occ-espace-portraits' },
  { key: 'musique',   label: 'Musiques',          accroche: 'Du son sous toutes ses formes',    colorVar: '--occ-espace-musique' },
  { key: 'histoires', label: 'Histoires de…',     accroche: 'Événements, luttes, idées',        colorVar: '--occ-espace-histoires' },
  { key: 'cadre',     label: 'Plein cadre',       accroche: 'Des images en perspective',        colorVar: '--occ-espace-cadre' },
]

type EspaceConfig = {
  heroTag: string
  tabs: string[]
  sections: Array<{ title: string; badge: string; badgeColorVar: string }>
  hasAgenda: boolean
  agendaItems: Array<{ date: string; lieu: string; title: string }>
  hasAZ: boolean
  voirAussi: EspaceKey[]
}

const ESPACES_CONFIG: Record<EspaceKey, EspaceConfig> = {
  langue: {
    heroTag: 'Article · Langue',
    tabs: ['Poésie', 'Théâtre', 'Linguistique', 'Troubadours', 'Renaissance d’oc', 'Prix & Concours', 'Œuvres littéraires', 'Corpus', 'Contes & fables'],
    sections: [
      { title: "Comprendre l'occitan",    badge: 'Article',   badgeColorVar: '--occ-espace-langue' },
      { title: 'Textes & littérature',    badge: 'Archive',   badgeColorVar: '--occ-dark' },
      { title: 'Ressources pédagogiques', badge: 'Ressource', badgeColorVar: '--occ-gray' },
    ],
    hasAgenda: false,
    agendaItems: [],
    hasAZ: false,
    voirAussi: ['portraits', 'musique'],
  },
  musique: {
    heroTag: 'Article · Musique',
    tabs: ['Nova cançon', 'Œuvres musicales', 'Chansons actuelles', 'Organologie / Lutherie', 'Collectages'],
    sections: [
      { title: 'Archives sonores',       badge: 'Archive',  badgeColorVar: '--occ-dark' },
      { title: 'Portraits de musiciens', badge: 'Portrait', badgeColorVar: '--occ-espace-portraits' },
      { title: 'Instruments & danses',   badge: 'PCI',      badgeColorVar: '--occ-espace-fetes' },
    ],
    hasAgenda: true,
    agendaItems: [
      { date: '14 juin', lieu: 'Auch', title: 'Festival occitan' },
      { date: '21 juin', lieu: 'Foix', title: 'Fête de la musique — scène oc' },
    ],
    hasAZ: false,
    voirAussi: ['portraits', 'fetes'],
  },
  fetes: {
    heroTag: 'Fêtes',
    tabs: ['Fêtes', 'Carnaval', 'Sports & jeux', 'Gastronomie', 'Savoir-faire', 'Danses', 'Chants'],
    sections: [
      { title: 'Fêtes et célébrations',    badge: 'PCI',   badgeColorVar: '--occ-espace-fetes' },
      { title: 'Savoir-faire & artisanat', badge: 'PCI',   badgeColorVar: '--occ-espace-fetes' },
      { title: 'Sur votre territoire',     badge: 'Vidéo', badgeColorVar: '--occ-brand' },
    ],
    hasAgenda: true,
    agendaItems: [
      { date: '24 juin', lieu: 'Carcassonne',    title: 'Fête de la Saint-Jean occitane' },
      { date: '15 août', lieu: 'Mont-de-Marsan', title: 'Festival des Landes' },
    ],
    hasAZ: false,
    voirAussi: ['musique', 'langue'],
  },
  portraits: {
    heroTag: 'Portrait',
    tabs: ['Historiques', 'Contemporains', 'Musiciens', 'Écrivains', 'Militants'],
    sections: [
      { title: 'Figures historiques',     badge: 'Portrait', badgeColorVar: '--occ-espace-portraits' },
      { title: "Créateurs d'aujourd'hui", badge: 'Portrait', badgeColorVar: '--occ-espace-portraits' },
    ],
    hasAgenda: false,
    agendaItems: [],
    hasAZ: true,
    voirAussi: ['fetes', 'musique'],
  },

  histoires: {
    heroTag: 'Histoire des idées',
    tabs: ['Histoire des idées', 'Politique et société', 'Événements', 'Lieux'],
    sections: [
      { title: 'Histoire des idées', badge: 'Article', badgeColorVar: '--occ-gray' },
      { title: 'Politique et société', badge: 'Article', badgeColorVar: '--occ-gray' },
      { title: 'Sur votre territoire', badge: 'Article', badgeColorVar: '--occ-gray' },
    ],
    hasAgenda: false,
    agendaItems: [],
    hasAZ: false,
    voirAussi: [],
  },
  cadre: {
    heroTag: 'Photographie',
    tabs: ['Photographie', 'Arts plastiques', 'Cinéma', 'Affiches et éphémères', "Films d'archives"],
    sections: [
      { title: 'Photographie', badge: 'Article', badgeColorVar: '--occ-gray' },
      { title: 'Cinéma', badge: 'Article', badgeColorVar: '--occ-gray' },
      { title: 'Sur votre territoire', badge: 'Article', badgeColorVar: '--occ-gray' },
    ],
    hasAgenda: false,
    agendaItems: [],
    hasAZ: false,
    voirAussi: [],
  },
}

// ── Écrans ──────────────────────────────────────────────────────────────────────

function HomeScreen({
  go,
  onOpenGabarit,
  onPath,
}: {
  go: (screen: Screen) => void
  onOpenGabarit: (espace: EspaceKey) => void
  onPath: (path: string) => void
}) {
  return <HomeView go={go} onOpenGabarit={onOpenGabarit} onPath={onPath} />
}
// ── EspaceScreen ──────────────────────────────────────────────────────────────

function EspaceScreen({
  espaceKey,
  go,
  filtre,
  onOpenGabarit,
}: {
  espaceKey: EspaceKey
  go: (screen: Screen) => void
  filtre?: string | null
  onOpenGabarit: (espace: EspaceKey, sousEspace?: string) => void
}) {
  return <EspacePageView espace={espaceKey} go={go} onOpenGabarit={onOpenGabarit} filtre={filtre} />
}

// ── TerritoireScreen ──────────────────────────────────────────────────────────

function TerritoireScreen({
  terKey,
  go,
  filtre,
  onOpenGabarit,
}: {
  terKey: TerritoireKey
  go: (screen: Screen) => void
  filtre?: string | null
  onOpenGabarit: (espace: EspaceKey) => void
}) {
  return <TerritoirePageView terKey={terKey} go={go} filtre={filtre} onOpenGabarit={onOpenGabarit} />
}

// ── ArticleScreen ─────────────────────────────────────────────────────────────

function ArticleScreen({
  article,
  filtre,
  territoire,
  go,
  onPath,
}: {
  article: EditorialArticleContent
  filtre?: string | null
  territoire?: string | null
  go: (screen: Screen) => void
  onPath: (path: string) => void
}) {
  const espace = espaces.find((item) => item.key === article.espace)
  const fromGabarit = article.slug === EDITORIAL_SPECIMEN.slug
  const tabs = espace ? ESPACES_CONFIG[espace.key].tabs : []
  const sousEspace = fromGabarit
    ? filtre && tabs.includes(filtre)
      ? filtre
      : undefined
    : article.sousEspace
  const territoireKey =
    fromGabarit && territoire && territoire in TERRITOIRES_CONFIG
      ? (territoire as TerritoireKey)
      : undefined
  const series = articleSeries(article.espace, article.slug)
  const trail = !espace
    ? []
    : territoireKey
      ? [
          {
            label: TERRITOIRES_CONFIG[territoireKey].label,
            to: `/territoires/${territoireKey}`,
          },
          { label: espace.label, to: `/espaces/${espace.key}` },
          ...(sousEspace
            ? [{ label: sousEspace, to: filtrePath(`/espaces/${espace.key}`, sousEspace) }]
            : []),
        ]
      : [
          { label: espace.label, to: `/espaces/${espace.key}` },
          ...(sousEspace
            ? [{ label: sousEspace, to: filtrePath(`/espaces/${espace.key}`, sousEspace) }]
            : []),
        ]
  const crumbs = series ? [...trail, { label: series.title, to: series.to, truncate: true }] : trail

  return (
    <EditorialArticle
      article={article}
      crumbs={crumbs}
      series={series}
      onNavigate={go}
      onPath={onPath}
    />
  )
}

// ── Prototype ─────────────────────────────────────────────────────────────────

export function Prototype() {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const params = new URLSearchParams(search)
  const filtre = params.get('filtre')
  const territoire = params.get('territoire')
  const articleRef = articleFromPath(pathname)
  const article = articleRef
    ? getEditorialArticle(articleRef.espace, articleRef.slug)
    : undefined
  const collectionSlug = collectionFromPath(pathname)
  const isPresentation = pathname === PRESENTATION_ARTICLE_PATH
  const isLarzac = pathname === LARZAC_COLLECTION_PATH
  const isArticleSearch = pathname === '/recherche'
  const isLatestArticles = pathname === LATEST_ARTICLES_PATH
  /* Version « lumière » (essai B de décembre 2026), principale en desktop : classe site-b sur tout le site.
     L'ancienne home reste consultable sur /home-ancienne, sans site-b. Le téléphone est identique dans les deux cas. */
  const isOldHome = pathname === OLD_HOME_PATH
  /* Anciennes adresses d'essai (/home-b, /home-c, /home-d, /espaces/:espace-b…) : renvoyées vers les pages principales. */
  const trialTarget = trialRedirect(pathname)
  const screen = screenFromPath(pathname)
  const dossierMatch = pathname.match(/^\/dossiers\/([^/]+)$/)
  const dossier = dossierMatch ? getDossier(decodeURIComponent(dossierMatch[1])) : undefined

  function go(next: Screen) {
    navigate(pathForScreen(next))
  }

  function openGabarit(espace: EspaceKey, sousEspace?: string, fromTerritoire?: TerritoireKey) {
    navigate(gabaritPath(espace, sousEspace, fromTerritoire))
  }

  if (trialTarget) {
    return <Navigate to={`${trialTarget}${search}`} replace />
  }

  if (articleRef && !article) {
    return <Navigate to="/" replace />
  }

  /* /collections/:slug ne sert plus qu'à la collection Larzac. */
  if (collectionSlug && !isLarzac) {
    return <Navigate to="/collections" replace />
  }

  if (dossierMatch && !dossier) {
    return <Navigate to="/" replace />
  }

  if (!article && !screen && !isOldHome && !isPresentation && !isLarzac && !isArticleSearch && !isLatestArticles && !dossier) {
    return <Navigate to="/" replace />
  }

  let content: React.ReactNode

  if (isOldHome) {
    content = <HomeScreen go={go} onOpenGabarit={openGabarit} onPath={(path) => navigate(path)} />
  } else if (dossier) {
    content = (
      <DossierPage
        key={pathname}
        dossier={dossier}
        onNavigate={go}
        onPath={(path) => navigate(path)}
      />
    )
  } else if (isPresentation) {
    content = (
      <EditorialArticle
        key={pathname}
        article={PRESENTATION_ARTICLE}
        crumbs={[{ label: 'Collections', to: '/collections' }]}
        onNavigate={go}
        onPath={(path) => navigate(path)}
      />
    )
  } else if (isLarzac) {
    content = (
      <EditorialArticle
        key={pathname}
        article={LARZAC_ARTICLE}
        crumbs={[{ label: 'Collections', to: '/collections' }]}
        onNavigate={go}
        onPath={(path) => navigate(path)}
      />
    )
  } else if (isLatestArticles) {
    content = <LatestArticlesPage key={pathname} go={go} />
  } else if (isArticleSearch) {
    content = (
      <ArticleSearchPage
        key={search}
        query={params.get('q') ?? ''}
        onSearch={(next) => navigate(next ? `/recherche?q=${encodeURIComponent(next)}` : '/derniers-articles')}
        go={go}
      />
    )
  } else if (article) {
    content = (
      <ArticleScreen
        key={pathname}
        article={article}
        filtre={filtre}
        territoire={territoire}
        go={go}
        onPath={(path) => navigate(path)}
      />
    )
  } else if (screen === 'collections') {
    content = <CollectionsPageView go={go} />
  } else if (screen && isInstitutionSlug(screen)) {
    const page = getInstitutionPage(screen)
    content = page ? (
      <EditorialArticle
        key={pathname}
        article={page}
        crumbs={[{ label: 'Accueil', to: '/' }]}
        onNavigate={go}
        onPath={(path) => navigate(path)}
      />
    ) : null
  } else if (screen && screen.startsWith('espace-')) {
    const espaceKey = screen.slice('espace-'.length) as EspaceKey
    content = (
      <EspaceScreen
        key={`${screen}${search}`}
        espaceKey={espaceKey}
        go={go}
        filtre={filtre}
        onOpenGabarit={openGabarit}
      />
    )
  } else if (screen && screen.startsWith('territoire-')) {
    const terKey = screen.slice('territoire-'.length) as TerritoireKey
    content = (
      <TerritoireScreen
        key={`${screen}${search}`}
        terKey={terKey}
        go={go}
        filtre={filtre}
        onOpenGabarit={(espace) => openGabarit(espace, undefined, terKey)}
      />
    )
  } else {
    content = (
      <HomeView go={go} onOpenGabarit={openGabarit} onPath={(path) => navigate(path)} variant="b" />
    )
  }

  return (
    <main className={`min-h-[calc(100dvh-32px)] bg-[rgb(var(--occ-white))]${isOldHome ? '' : ' site-b'}`}>
      {content}
    </main>
  )
}

/** L'ancienne home, gardée pour comparer : mise en page et couleurs d'avant la version « lumière ». */
const OLD_HOME_PATH = '/home-ancienne'

/** Adresses des essais B, C et D, envoyées au client : elles mènent aux pages principales. */
function trialRedirect(pathname: string): string | null {
  if (/^\/home-[bcd]$/.test(pathname)) return '/'
  const match = pathname.match(/^\/(espaces|territoires)\/([^/]+)-[bcd]$/)
  if (!match) return null
  if (match[1] === 'espaces' && isEspaceKey(match[2])) return `/espaces/${match[2]}`
  if (match[1] === 'territoires' && isTerritoireKey(match[2])) return `/territoires/${match[2]}`
  return null
}
