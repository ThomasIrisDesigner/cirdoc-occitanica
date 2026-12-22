import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

import introCadre from '@/assets/home/intro-cadre.jpg'
import introFigures from '@/assets/home/intro-figures.jpg'
import introHistoires from '@/assets/home/intro-histoires.jpg'
import introLitterature from '@/assets/home/intro-litterature.jpg'
import introMusiques from '@/assets/home/intro-musiques.jpg'
import bandeauCadre from '../../../livrable/bandeaux-espaces/plein-cadre.jpg'
import bandeauCadreLarge from '../../../livrable/bandeaux-espaces/plein-cadre-large.jpg'
import bandeauCulture from '../../../livrable/bandeaux-espaces/culture-vivante.jpg'
import bandeauCultureLarge from '../../../livrable/bandeaux-espaces/culture-vivante-large.jpg'
import bandeauFigures from '../../../livrable/bandeaux-espaces/figures-oc.jpg'
import bandeauFiguresLarge from '../../../livrable/bandeaux-espaces/figures-oc-large.jpg'
import bandeauHistoires from '../../../livrable/bandeaux-espaces/histoires.jpg'
import bandeauHistoiresLarge from '../../../livrable/bandeaux-espaces/histoires-large.jpg'
import bandeauLitterature from '../../../livrable/bandeaux-espaces/litterature.jpg'
import bandeauLitteratureLarge from '../../../livrable/bandeaux-espaces/litterature-large.jpg'
import bandeauMusiques from '../../../livrable/bandeaux-espaces/musiques.jpg'
import bandeauMusiquesLarge from '../../../livrable/bandeaux-espaces/musiques-large.jpg'
import feteVisual from '@/assets/home/une-b.png'
import { CollectionsShowcase } from '@/components/features/CollectionsShowcase'
import { FiguresIndex } from '@/components/features/FiguresIndex'
import { SiteFooter, SiteHeader, SliderArrows } from '@/components/features/HomeView'
import { Pagination, readPage, TAG_PAGE_SIZE, useFilteredTitle } from '@/components/features/Pagination'
import { filtrePath } from '@/data/editorialArticle'
import { padRailCards } from '@/data/railFill'
import type { EspaceKey, Screen } from '@/lib/prototypeRoutes'
import { typography } from '@/styles/typography'

const LEAD_TITLE = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit'
const LEAD_CHAPO = 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem.'
const CARD_TITLES = [
  'Lorem ipsum dolor sit amet',
  'Lorem ipsum dolor sit amet, consectetur',
  'Lorem ipsum dolor sit amet adipiscing',
] as const

type Rail = {
  title: string
  cards: Array<{ title: string; tag: string }>
}

type EspacePage = {
  title: string
  themes: string[]
  leadTag: string
  intro: string
  /** Cadrage 6:1, à partir de la page large. Le 3:1 reste celui du téléphone. */
  introWide: string
  /** Opacité du visuel d’en-tête, comme sur la maquette. */
  introOpacity: string
  cardImage: string
  collections: string
  /** Titre de l’article à la une. Absent : le lorem partagé des espaces. */
  leadTitle?: string
  rails: Rail[]
}

function taggedRail(title: string, tag: string): Rail {
  return {
    title,
    cards: CARD_TITLES.map((cardTitle) => ({ title: cardTitle, tag })),
  }
}

function plainRail(title: string): Rail {
  return taggedRail(title, '')
}

const PAGES: Partial<Record<EspaceKey, EspacePage>> = {
  fetes: {
    title: 'Culture vivante',
    themes: ['Fêtes', 'Carnaval', 'Sports & jeux', 'Gastronomie', 'Savoir-faire', 'Danses', 'Chants'],
    leadTag: 'Fêtes',
    intro: bandeauCulture,
    introWide: bandeauCultureLarge,
    introOpacity: '0.08',
    cardImage: feteVisual,
    collections: 'Fêtes, danses et savoir-faire transmis, à retrouver dans les collections.',
    rails: [
      {
        title: 'Fêtes et célébrations',
        cards: [
          { title: 'Célébrer au fil des saisons', tag: 'Fêtes' },
          { title: 'Rituels et mémoire collective', tag: 'Fêtes' },
          { title: 'Des fêtes qui rassemblent', tag: 'Fêtes' },
        ],
      },
      {
        title: 'Savoir-faire & artisanat',
        cards: [
          { title: 'Les gestes qui se transmettent', tag: 'Savoir-faire' },
          { title: 'Au cœur des ateliers', tag: 'Savoir-faire' },
          { title: 'Matières et savoir-faire', tag: 'Savoir-faire' },
        ],
      },
      {
        title: 'Sur votre territoire',
        cards: [
          { title: 'Des traditions près de chez vous', tag: '' },
          { title: 'Rencontres en territoire occitan', tag: '' },
          { title: 'Une culture vivante à découvrir', tag: '' },
        ],
      },
    ],
  },
  langue: {
    title: 'Littérature',
    themes: [
      'Poésie',
      'Théâtre',
      'Linguistique',
      'Troubadours',
      'Renaissance d’oc',
      'Prix & Concours',
      'Œuvres littéraires',
      'Corpus',
      'Contes & fables',
    ],
    leadTag: 'Poésie',
    intro: bandeauLitterature,
    introWide: bandeauLitteratureLarge,
    introOpacity: '0.08',
    cardImage: introLitterature,
    collections: 'Textes, éditions et regards critiques conservés dans les collections.',
    rails: [
      taggedRail("Comprendre l'occitan", 'Linguistique'),
      taggedRail('Textes & littérature', 'Poésie'),
      taggedRail('Ressources pédagogiques', 'Contes & fables'),
    ],
  },
  portraits: {
    title: "Figures d'oc",
    themes: [
      'Félibrige',
      'Engagements politiques et sociaux',
      'Transmission et éducation',
      'Littérature et poésie',
      'Chanson et musique',
      'Théâtre',
      'Recherche sur la langue',
      'Histoire, patrimoine et traditions populaires',
      'Arts visuels',
      'Presse et médias',
    ],
    leadTag: 'Littérature et poésie',
    leadTitle: 'Portrait d’Alba Bonet',
    intro: bandeauFigures,
    introWide: bandeauFiguresLarge,
    introOpacity: '0.08',
    cardImage: introFigures,
    collections: 'Parcours, portraits et engagements puisés dans les collections.',
    rails: [
      {
        title: 'Figures historiques',
        cards: [
          { title: 'Portrait d’Alba Bonet', tag: 'Littérature et poésie' },
          { title: 'Portrait de Clara Martel', tag: 'Chanson et musique' },
          { title: 'Portrait de Jeanne Rivel', tag: 'Engagements politiques et sociaux' },
        ],
      },
      {
        title: "Créateurs d'aujourd'hui",
        cards: [
          { title: 'Portrait de Bernat Brana', tag: 'Transmission et éducation' },
          { title: 'Portrait de Martin Moral', tag: 'Littérature et poésie' },
          { title: 'Portrait de Lise Vental', tag: 'Chanson et musique' },
        ],
      },
    ],
  },
  musique: {
    title: 'Musiques',
    themes: ['Nova cançon', 'Œuvres musicales', 'Chansons actuelles', 'Organologie / Lutherie', 'Collectages'],
    leadTag: 'Collectages',
    intro: bandeauMusiques,
    introWide: bandeauMusiquesLarge,
    introOpacity: '0.08',
    cardImage: introMusiques,
    collections: 'Collectages, chansons et instruments, du son sous toutes ses formes.',
    rails: [
      taggedRail('Archives sonores', 'Collectages'),
      taggedRail('Portraits de musiciens', 'Chansons actuelles'),
      taggedRail('Instruments & danses', 'Organologie / Lutherie'),
    ],
  },
  histoires: {
    title: 'Histoires de…',
    themes: ['Histoire des idées', 'Politique et société', 'Événements', 'Lieux'],
    leadTag: 'Histoire des idées',
    intro: bandeauHistoires,
    introWide: bandeauHistoiresLarge,
    introOpacity: '0.12',
    cardImage: introHistoires,
    collections: 'Luttes, idées et événements racontés par les fonds des collections.',
    rails: [
      taggedRail('Histoire des idées', 'Histoire des idées'),
      taggedRail('Politique et société', 'Politique et société'),
      plainRail('Sur votre territoire'),
    ],
  },
  cadre: {
    title: 'Plein cadre',
    themes: ['Photographie', 'Arts plastiques', 'Cinéma', 'Affiches et éphémères', "Films d'archives"],
    leadTag: 'Photographie',
    intro: bandeauCadre,
    introWide: bandeauCadreLarge,
    introOpacity: '0.08',
    cardImage: introCadre,
    collections: 'Photographies, affiches et films, des images à regarder de près.',
    rails: [
      taggedRail('Photographie', 'Photographie'),
      taggedRail('Cinéma', 'Cinéma'),
      plainRail('Sur votre territoire'),
    ],
  },
}

const LOREM_TITLES = [
  'Lorem ipsum dolor sit amet',
  'Consectetur adipiscing elit sed',
  'Eiusmod tempor incididunt ut labore',
  'Ut enim ad minim veniam quis',
  'Nostrud exercitation ullamco laboris',
  'Duis aute irure dolor reprehenderit',
  'Excepteur sint occaecat cupidatat',
  'Sunt in culpa qui officia deserunt',
]

/** Huit articles par tag, pour essayer les listes. Les carrousels restent une sélection courte. */
function articlesFor(themes: string[], rails: Rail[], perTag = 8) {
  const listed = rails.flatMap((rail) => rail.cards).filter((card) => card.tag && themes.includes(card.tag))
  for (const tag of themes) {
    const titles = new Set(listed.filter((card) => card.tag === tag).map((card) => card.title))
    for (const title of LOREM_TITLES) {
      if (titles.size >= perTag) break
      if (titles.has(title)) continue
      titles.add(title)
      listed.push({ title, tag })
    }
  }
  return listed
}

const ARTICLES: Partial<Record<EspaceKey, Array<{ title: string; tag: string }>>> = Object.fromEntries(
  (Object.entries(PAGES) as Array<[EspaceKey, EspacePage]>).map(([key, page]) => [
    key,
    articlesFor(page.themes, page.rails),
  ]),
)

/** Première pastille : la page de l'espace sans filtre. */
const ALL = 'Tout'

/** Culture vivante › Fêtes en montre soixante, pour voir la pagination d'une liste filtrée. */
function taggedArticles(espace: EspaceKey, tag: string) {
  const cards = (ARTICLES[espace] ?? []).filter((card) => card.tag === tag)
  if (espace !== 'fetes' || tag !== 'Fêtes') return cards
  return Array.from({ length: 60 }, (_, index) => cards[index % cards.length])
}

/** Articles du même espace qui portent l’un des tags, dans l’ordre des tags puis des listes. */
export function articlesSharingTags(espace: EspaceKey, tags: string[]) {
  const wanted = new Set(tags)
  const seen = new Set<string>()
  return (ARTICLES[espace] ?? []).filter((card) => {
    if (!wanted.has(card.tag) || seen.has(card.title)) return false
    seen.add(card.title)
    return true
  })
}

const DRESSED_KEYS = ['fetes', 'langue', 'portraits', 'musique', 'histoires', 'cadre'] as const
export type DressedEspace = (typeof DRESSED_KEYS)[number]

export function isDressedEspace(key: EspaceKey): key is DressedEspace {
  return (DRESSED_KEYS as readonly string[]).includes(key)
}

function scrollRow(row: HTMLDivElement | null, direction: -1 | 1) {
  if (!row) return
  row.scrollBy({ left: direction * Math.round(row.clientWidth * 0.72), behavior: 'smooth' })
}

export function EspacePageView({
  espace,
  go,
  onOpenGabarit,
  filtre,
}: {
  espace: DressedEspace
  go: (screen: Screen) => void
  onOpenGabarit: (espace: EspaceKey) => void
  filtre?: string | null
}) {
  const page = PAGES[espace]!
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const railRefs = useRef<Array<HTMLDivElement | null>>([])
  const pillsRef = useRef<HTMLDivElement | null>(null)
  const theme = filtre && page.themes.includes(filtre) ? filtre : null
  const [params] = useSearchParams()
  const tagged = theme ? taggedArticles(espace, theme) : []
  const pageCount = Math.ceil(tagged.length / TAG_PAGE_SIZE)
  const current = readPage(params.get('page'), pageCount)
  const shown = tagged.slice((current - 1) * TAG_PAGE_SIZE, current * TAG_PAGE_SIZE)
  useFilteredTitle(page.title, theme)

  function selectTheme(item: string) {
    navigate(item === ALL || item === theme ? pathname : filtrePath(pathname, item))
  }

  useEffect(() => {
    railRefs.current.forEach((row) => {
      if (row) row.scrollLeft = 0
    })
  }, [theme])

  useLayoutEffect(() => {
    const row = pillsRef.current
    const scroller =
      row?.closest<HTMLElement>('[data-page-scroll]') ??
      document.querySelector<HTMLElement>('[data-page-scroll]')
    if (scroller) scroller.scrollTop = 0
    else window.scrollTo(0, 0)
    if (!row) return
    const pill = theme ? row.querySelector<HTMLElement>('[aria-pressed="true"]') : null
    if (!pill) {
      row.scrollLeft = 0
      return
    }
    const rowBox = row.getBoundingClientRect()
    const scale = rowBox.width / row.clientWidth || 1
    const delta = (pill.getBoundingClientRect().left - rowBox.left) / scale
    const target = row.scrollLeft + delta - (row.clientWidth - pill.offsetWidth) / 2
    const max = row.scrollWidth - row.clientWidth
    row.scrollLeft = Math.min(Math.max(0, target), Math.max(0, max))
  }, [theme, current])

  return (
    <div className="bg-[rgb(var(--color-background-warm))] text-text">
      <SiteHeader go={go} onLogo={() => go('home')} tone="sand" />

      <section className="page-intro on-sand relative overflow-hidden pb-6 pt-8">
        <div className="page-intro-ground absolute inset-0 bg-[rgb(var(--color-surface-emphasis))]" />
        <div
          className="absolute inset-0 overflow-hidden mix-blend-luminosity"
          style={{ opacity: page.introOpacity }}
        >
          <img
            src={page.intro}
            alt=""
            className="page-intro-short absolute inset-0 size-full object-cover"
          />
          <img
            src={page.introWide}
            alt=""
            className="page-intro-wide absolute inset-0 size-full object-cover"
          />
        </div>
        <div className="home-gutter relative flex flex-col gap-3">
          <p className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))]`}>Les espaces</p>
          <h1 className={typography.title}>
            {page.title}
            {theme ? <span className="sr-only"> – {theme}</span> : null}
          </h1>
        </div>
      </section>

      {theme ? null : (
        <section className="home-gutter flex flex-col gap-6 pb-6 pt-6">
          <h2 className={`${typography.heading} espace-une-heading`}>À la une</h2>
          <button
            type="button"
            onClick={() => onOpenGabarit(espace)}
            className="espace-une hit flex w-full flex-col gap-4 text-left"
          >
            <img src={page.cardImage} alt="" className="espace-une-photo w-full object-cover" />
            <span className="espace-une-copy flex flex-col gap-2">
              <span className={`${typography.cardTitle} hit-title`}>{page.leadTitle ?? LEAD_TITLE}</span>
              <span className={`${typography.editorialLead} text-[rgb(var(--color-text-secondary))]`}>{LEAD_CHAPO}</span>
              {page.leadTag ? (
                <span className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))]`}>{page.leadTag}</span>
              ) : null}
            </span>
          </button>
        </section>
      )}

      {page.themes.length > 0 ? (
        <div className="home-gutter pt-6">
        <div
          ref={pillsRef}
          data-h-scroller="true"
          className="page-rail page-pills scrollbar-hidden -mr-4 flex gap-2 overflow-x-auto"
        >
          {[ALL, ...page.themes].map((item) => {
            const active = item === ALL ? theme === null : theme === item
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => selectTheme(item)}
                className={`${typography.uiLabel} chip shrink-0 rounded-pill px-3 py-2 ${
                  active
                    ? 'bg-action text-[rgb(var(--color-action-content))]'
                    : 'bg-[rgb(var(--color-accent-sand))]'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>
        </div>
      ) : null}

      {theme ? (
        tagged.length > 0 ? (
          <>
          <ul className="espace-tag-list home-gutter grid grid-cols-2 gap-x-2 gap-y-6 pb-8 pt-6">
            {shown.map((card, index) => (
              <li key={`${card.title}-${index}`}>
                <button
                  type="button"
                  onClick={() => onOpenGabarit(espace)}
                  className="hit flex w-full flex-col gap-3 text-left"
                >
                  <img src={page.cardImage} alt="" className="aspect-video w-full object-cover" />
                  <span className={`${typography.cardTitleCompact} hit-title line-clamp-3`}>{card.title}</span>
                </button>
              </li>
            ))}
          </ul>
          {pageCount > 1 ? (
            <div className="home-gutter pb-10">
              <Pagination
                page={current}
                count={pageCount}
                href={(n) => `${filtrePath(pathname, theme)}${n === 1 ? '' : `&page=${n}`}`}
              />
            </div>
          ) : null}
          </>
        ) : (
          <p className={`${typography.uiCaption} home-gutter py-8 text-[rgb(var(--color-text-secondary))]`}>
            Aucun article pour l’instant.
          </p>
        )
      ) : page.rails.map((rail, index) => (
        <section key={rail.title} className="home-gutter flex flex-col gap-4 pb-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className={typography.heading}>{rail.title}</h2>
            {rail.cards.length > 1 ? (
              <SliderArrows
                label={rail.title}
                onPrev={() => scrollRow(railRefs.current[index], -1)}
                onNext={() => scrollRow(railRefs.current[index], 1)}
              />
            ) : null}
          </div>
          <div
            ref={(node) => {
              railRefs.current[index] = node
            }}
            data-h-scroller="true"
            className="page-rail scrollbar-hidden -mr-4 flex gap-4 overflow-x-auto"
          >
            {padRailCards(rail.cards, index * 6).map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => onOpenGabarit(espace)}
                className="hit flex w-60 shrink-0 flex-col gap-3 text-left"
              >
                <img src={card.image} alt="" className="page-card-photo w-full object-cover" />
                <span className="flex flex-col gap-2">
                  <span className={`${typography.cardTitleCompact} hit-title`}>{card.title}</span>
                  {card.tag ? (
                    <span className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))]`}>{card.tag}</span>
                  ) : null}
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}

      {theme || espace !== 'portraits' ? null : (
        <FiguresIndex onOpen={() => onOpenGabarit(espace)} />
      )}

      {theme ? null : (
        <section className="collections-band home-gutter pb-10">
          <CollectionsShowcase caption={page.collections} onOpen={() => go('collections')} />
        </section>
      )}

      <SiteFooter go={go} />
    </div>
  )
}
