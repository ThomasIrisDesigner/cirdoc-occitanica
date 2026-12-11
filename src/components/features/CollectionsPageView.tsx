import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'

import { IconCollections, IconSearch, IconYoutube } from '@/components/features/HomeIcons'
import { SiteFooter, SiteHeader, SliderArrows } from '@/components/features/HomeView'
import {
  CIRDOC_YOUTUBE,
  COLLECTION_THEMES,
  COLLECTIONS_LEAD,
  COLLECTIONS_PHARES,
  UNE_LIST,
  type UnePick,
  EN_IMAGES,
  FONDS_ARCHIVES,
  YOUTUBE_FRAMES,
  type CollectionCard,
  type CollectionItem,
  type ImageCollection,
} from '@/data/collections'
import { PRESENTATION_ARTICLE, PRESENTATION_ARTICLE_PATH } from '@/data/editorialArticle'
import { GALLICA_ADVANCED, gallicaResultsUrl } from '@/lib/gallica'
import type { Screen } from '@/lib/prototypeRoutes'
import { typography } from '@/styles/typography'

const LEAD =
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.'

function scrollRow(row: HTMLDivElement | null, direction: -1 | 1) {
  if (!row) return
  row.scrollBy({ left: direction * Math.round(row.clientWidth * 0.72), behavior: 'smooth' })
}

function ExternalMark() {
  return (
    <span aria-hidden className="text-[rgb(var(--color-text-brand))]">
      ↗
    </span>
  )
}

const focusRing =
  'focus-ring-sand'

function holdPlaceholder(event: MouseEvent<HTMLAnchorElement>) {
  if (event.currentTarget.getAttribute('href') === '#') event.preventDefault()
}

function PlusMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M19 12H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 5v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function RailCard({ item }: { item: CollectionCard | ImageCollection }) {
  const line = 'documents' in item ? item.documents : item.description
  const external = item.href.startsWith('http')
  const className = `hit flex w-60 shrink-0 flex-col gap-4 text-left ${focusRing}`
  const body = (
    <>
      <img src={item.image} alt="" className="page-card-photo w-full object-cover" />
      <span className="flex flex-col gap-2">
        <span className={`${typography.cardTitleCompact} hit-title`}>{item.title}</span>
        <span className={`${typography.editorialSecondary} text-[rgb(var(--color-accent-sand))]`}>
          {line}
        </span>
      </span>
      {external ? <span className="sr-only">, nouvel onglet</span> : null}
    </>
  )

  if (external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
        {body}
      </a>
    )
  }

  return (
    <Link to={item.href} onClick={holdPlaceholder} className={className}>
      {body}
    </Link>
  )
}

function CardRail({ title, items }: { title: string; items: Array<CollectionCard | ImageCollection> }) {
  const rowRef = useRef<HTMLDivElement | null>(null)

  return (
    <section className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className={typography.heading}>{title}</h2>
        <SliderArrows
          label={title}
          onPrev={() => scrollRow(rowRef.current, -1)}
          onNext={() => scrollRow(rowRef.current, 1)}
        />
      </div>
      <div
        ref={rowRef}
        data-h-scroller="true"
        className="collections-rail scrollbar-hidden flex gap-4 overflow-x-auto"
      >
        {items.map((item) => (
          <RailCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  )
}

function YoutubeBand() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const mosaic = [...YOUTUBE_FRAMES, YOUTUBE_FRAMES[0]]

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reduced || paused) return
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % YOUTUBE_FRAMES.length)
    }, 7000)
    return () => window.clearInterval(id)
  }, [paused, reduced])

  return (
    <section className="collections-video">
      <div className="collections-youtube collections-showcase bg-[rgb(var(--color-collections-deep))] p-4">
        <div className="collections-showcase-layout">
          <div className="collections-showcase-media relative">
            <div className="collections-showcase-slides">
              <span className="relative block aspect-square w-full overflow-hidden">
                {YOUTUBE_FRAMES.map((src, frame) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className={`absolute inset-0 size-full object-cover transition-opacity duration-[1600ms] ease-in-out ${
                      frame === index ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
                <span className="absolute left-0 top-0 grid size-10 place-items-center bg-[rgb(var(--color-text)/0.8)]">
                  <IconYoutube className="h-4 w-auto text-[rgb(var(--color-action))]" />
                </span>
              </span>
              {reduced ? null : (
                <button
                  type="button"
                  aria-pressed={paused}
                  aria-label={paused ? 'Relancer le défilement des vidéos' : 'Mettre en pause le défilement des vidéos'}
                  onClick={() => setPaused((current) => !current)}
                  className="absolute bottom-2 right-2 z-10 grid size-8 place-items-center bg-[rgb(var(--color-text)/0.8)] text-[rgb(var(--color-background-warm))] focus-ring-sand"
                >
                  <span aria-hidden className="text-xs font-bold">
                    {paused ? '▶' : '❚❚'}
                  </span>
                </button>
              )}
            </div>
            <a
              href={CIRDOC_YOUTUBE}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Voir la chaîne YouTube"
              className="collections-showcase-mosaic hit"
            >
              <span className="collections-showcase-row">
                {mosaic.map((src, cellIndex) => (
                  <span key={cellIndex} className="collections-showcase-cell">
                    <img src={src} alt="" className="size-full object-cover" />
                  </span>
                ))}
              </span>
              <span className="collections-showcase-fade" aria-hidden="true" />
              <span className="sr-only">, nouvel onglet</span>
            </a>
          </div>
          <div className="collections-showcase-copy flex min-w-0 flex-col gap-3 pb-2 text-[rgb(var(--color-background-warm))]">
            <span className="collections-showcase-mark">
              <IconYoutube className="h-4 w-auto text-text" />
            </span>
            <h2 className={typography.heading}>Nos vidéos sur YouTube</h2>
            <p className={typography.editorialSecondary}>Entretiens, collectages et archives filmées</p>
            <a
              href={CIRDOC_YOUTUBE}
              target="_blank"
              rel="noopener noreferrer"
              className={`hit inline-flex min-h-11 items-center gap-2 self-start ${focusRing}`}
            >
              <span className={`${typography.footerTitle} hit-title`}>Voir la chaîne</span>
              <span aria-hidden>↗</span>
              <span className="sr-only">, nouvel onglet</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function UneRow({ item }: { item: UnePick }) {
  const className = `collections-document hit flex items-start gap-3 border-t border-[rgb(var(--color-border-on-dark))] py-4 text-left first:border-t-0 first:pt-0 last:pb-0 ${focusRing}`
  const body = (
    <>
      <img src={item.image} alt="" className="collections-document-thumb size-20 shrink-0 object-cover" />
      <span className="min-w-0 flex-1">
        <span className={`${typography.cardTitleCompact} hit-title block`}>
          {item.title}
          {item.external ? <span aria-hidden>{'\u00a0↗'}</span> : null}
        </span>
        {item.label ? (
          <span className={`${typography.uiCategory} mt-2 block text-[rgb(var(--color-accent-clay))]`}>{item.label}</span>
        ) : null}
      </span>
      {item.external ? <span className="sr-only">, nouvel onglet</span> : null}
    </>
  )

  if (!item.external) {
    return (
      <Link to={item.href} className={className}>
        {body}
      </Link>
    )
  }

  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  )
}

export function CollectionsPageView({ go }: { go: (screen: Screen) => void }) {
  const titleId = useId()
  const fondsId = useId()
  const fieldRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [fondsOpen, setFondsOpen] = useState(false)

  return (
    <div className="bg-collections text-[rgb(var(--color-background-warm))]">
      <div className="collections-shell">
      <SiteHeader go={go} onLogo={() => go('home')} tone="dark" />

      <section className="collections-intro">
      <div className="collections-page">
        <h1 className={`${typography.title} flex items-end gap-3`}>
          <IconCollections className="mb-[var(--offset-collections-mark)] h-7 w-auto shrink-0 text-[rgb(var(--color-background-warm))]" />
          Collections
        </h1>
        <div className="collections-search">
        <form
          className="collections-search-field"
          onSubmit={(event) => {
            event.preventDefault()
            const term = query.trim()
            if (!term) {
              fieldRef.current?.focus()
              return
            }
            window.open(gallicaResultsUrl(term), '_blank', 'noopener,noreferrer')
          }}
        >
          <h2 id={titleId} className="sr-only">
            Rechercher dans les collections
          </h2>
          <div className="flex h-12 items-center overflow-hidden rounded-pill border border-border bg-[rgb(var(--color-background-warm))] text-text focus-within:border-[rgb(var(--color-focus))] focus-within:text-[rgb(var(--color-focus))]">
            <input
              ref={fieldRef}
              id={`${titleId}-field`}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              placeholder={'Rechercher parmi 17\u00a0857 ressources numérisées'}
              value={query}
              aria-labelledby={titleId}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 truncate bg-transparent pl-4 font-ui text-base font-normal leading-6 text-text outline-none placeholder:text-[rgb(var(--color-text-secondary))]"
            />
            <button type="submit" aria-label="Rechercher dans Gallica" className="grid h-full w-12 shrink-0 place-items-center">
              <IconSearch className="size-[var(--size-icon-search)]" />
            </button>
          </div>
        </form>
        <a
          href={GALLICA_ADVANCED}
          target="_blank"
          rel="noopener noreferrer"
          className="collections-search-advanced hit inline-flex min-h-11 shrink-0 items-center gap-2 focus-ring"
        >
          <span className={`${typography.footerTitle} hit-title`}>Recherche avancée</span>
          <span aria-hidden>↗</span>
          <span className="sr-only">, nouvel onglet</span>
        </a>
        </div>
      </div>
      </section>
      </div>

      <div className="collections-page flex flex-col pb-10">
      <div className="collections-body flex flex-col gap-10">
      <section className="collections-une">
        <h2 className={`${typography.heading} collections-une-title`}>À la une</h2>
        <Link to={PRESENTATION_ARTICLE_PATH} className={`collections-lead hit flex w-full flex-col text-left ${focusRing}`}>
          <img src={COLLECTIONS_LEAD.image} alt="" className="collections-lead-photo w-full object-cover" />
          <span className="flex flex-col gap-2 pt-4">
            <span className={`${typography.cardTitleCompact} collections-lead-title hit-title`}>{COLLECTIONS_LEAD.title}</span>
            <span className={typography.editorialLead}>{PRESENTATION_ARTICLE.chapo}</span>
          </span>
        </Link>
        <div className="collections-documents flex flex-col">
            {UNE_LIST.map((item) => (
              <UneRow key={item.title} item={item} />
            ))}
        </div>
      </section>

      <CardRail title="Collections phares" items={COLLECTIONS_PHARES} />

      {COLLECTION_THEMES.map((theme) => (
        <CardRail key={theme.title} title={theme.title} items={theme.items} />
      ))}

      <CardRail title="En images" items={EN_IMAGES} />

      <YoutubeBand />

      <section className="collections-fonds" data-open={fondsOpen || undefined}>
        <div className="collections-fonds-panel border border-[rgb(var(--color-border-on-dark))] p-4">
          <h2 className={typography.heading}>
            <button
              type="button"
              aria-expanded={fondsOpen}
              aria-controls={fondsId}
              onClick={() => setFondsOpen((open) => !open)}
              className={`collections-fonds-toggle flex w-full items-center gap-4 text-left ${focusRing}`}
            >
              <span className="min-w-0 flex-1">
                <span className="block">Autres fonds d'archives</span>
                <span className={`${typography.editorialSecondary} mt-2 block`}>
                  {FONDS_ARCHIVES.length} fonds conservés par des partenaires
                </span>
              </span>
              <PlusMark
                className={`size-6 shrink-0 text-[rgb(var(--color-accent-sand))] ${fondsOpen ? 'rotate-45' : ''}`}
              />
            </button>
            <span className="collections-fonds-title">Autres fonds d'archives</span>
          </h2>
          <ul id={fondsId} className="collections-fonds-list mt-4">
            {FONDS_ARCHIVES.map((name) => (
              <li key={name} className="border-t border-[rgb(var(--color-border-on-dark))]">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={holdPlaceholder}
                  className={`hit inline-flex min-h-11 items-center gap-2 py-3 ${typography.footerTitle} ${focusRing}`}
                >
                  <span className="hit-title">{name}</span>
                  <span aria-hidden>↗</span>
                  <span className="sr-only">, nouvel onglet</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      </div>
      </div>

      <SiteFooter go={go} />
    </div>
  )
}

export function CollectionEditorialView({
  item,
  go,
}: {
  item: CollectionItem
  go: (screen: Screen) => void
}) {
  return (
    <div className="bg-[rgb(var(--color-background-warm))] text-text">
      <SiteHeader go={go} onLogo={() => go('home')} tone="sand" />

      <section className="on-sand bg-[rgb(var(--color-surface-emphasis))] px-4 pb-8 pt-8">
        <p className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))]`}>
          {item.article ? 'Article' : 'Collections'}
        </p>
        <h1 className={`${typography.title} mt-3`}>{item.title}</h1>
        {item.article ? null : (
          <p className={`${typography.editorialLead} mt-1 text-[rgb(var(--color-text-secondary))]`}>
            {item.count} documents
          </p>
        )}
      </section>

      <section className="flex flex-col gap-6 px-4 py-6">
        <img src={item.image} alt="" className="h-[200px] w-full object-cover" />
        <p className={typography.reading}>{LEAD}</p>
        {item.article ? null : (
          <a
            href={gallicaResultsUrl(item.query)}
            target="_blank"
            rel="noopener noreferrer"
            className="hit inline-flex min-h-11 items-center gap-2 self-start focus-ring"
          >
            <span className={`${typography.footerTitle} hit-title`}>Voir les documents</span>
            <ExternalMark />
            <span className="sr-only">, nouvel onglet</span>
          </a>
        )}
      </section>

      <SiteFooter go={go} />
    </div>
  )
}
