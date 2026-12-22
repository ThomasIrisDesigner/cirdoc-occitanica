import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

import bandeauLitterature from '../../../livrable/bandeaux-espaces/litterature.jpg'
import bandeauLitteratureLarge from '../../../livrable/bandeaux-espaces/litterature-large.jpg'
import { CollectionsShowcase } from '@/components/features/CollectionsShowcase'
import { SiteFooter, SiteHeader, SliderArrows } from '@/components/features/HomeView'
import { Pagination, readPage, TAG_PAGE_SIZE, useFilteredTitle } from '@/components/features/Pagination'
import { filtrePath } from '@/data/editorialArticle'
import { RAIL_FILL_IMAGES, RAIL_FILL_TITLES } from '@/data/railFill'
import { TERRITOIRE_LOCALISATIONS, TERRITOIRE_SOUS_TITRES, TERRITOIRES_CONFIG } from '@/data/territoires'
import type { EspaceKey, Screen, TerritoireKey } from '@/lib/prototypeRoutes'
import { typography } from '@/styles/typography'

const SECTION_ESPACE: Record<string, EspaceKey> = {
  Musique: 'musique',
  'Fêtes & Traditions': 'fetes',
  Personnalités: 'portraits',
  Langue: 'langue',
  Portraits: 'portraits',
}

function scrollRow(row: HTMLDivElement | null, direction: -1 | 1) {
  if (!row) return
  row.scrollBy({ left: direction * Math.round(row.clientWidth * 0.72), behavior: 'smooth' })
}

export function TerritoirePageView({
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
  const config = TERRITOIRES_CONFIG[terKey]
  const places = TERRITOIRE_LOCALISATIONS[terKey]
  /** Les lieux du territoire. « Tout », la première pastille, montre la page sans filtre. */
  const lieux = places.slice(1)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const railRefs = useRef<Array<HTMLDivElement | null>>([])
  const pillsRef = useRef<HTMLDivElement | null>(null)
  const place = filtre && lieux.includes(filtre) ? filtre : null

  /** Chaque carte porte un lieu du territoire : c'est sa ligne rouge, et ce que filtrent les pastilles. */
  const rails = config.sections.map((section, index) => ({
    section,
    espace: SECTION_ESPACE[section.title],
    cards: RAIL_FILL_TITLES.map((title, cardIndex) => ({
      title,
      image: RAIL_FILL_IMAGES[(index * 6 + cardIndex) % RAIL_FILL_IMAGES.length],
      lieu: lieux[(index * 6 + cardIndex) % lieux.length],
    })),
  }))
  const tagged = place
    ? rails.flatMap((rail) => rail.cards.filter((card) => card.lieu === place).map((card) => ({ ...card, espace: rail.espace })))
    : []
  const [params] = useSearchParams()
  const pageCount = Math.ceil(tagged.length / TAG_PAGE_SIZE)
  const current = readPage(params.get('page'), pageCount)
  const shown = tagged.slice((current - 1) * TAG_PAGE_SIZE, current * TAG_PAGE_SIZE)
  useFilteredTitle(config.label, place)

  function selectPlace(item: string) {
    navigate(item === places[0] || item === place ? pathname : filtrePath(pathname, item))
  }

  // Même comportement que les pages espace : en haut de page, la pastille active centrée.
  useLayoutEffect(() => {
    const row = pillsRef.current
    const scroller =
      row?.closest<HTMLElement>('[data-page-scroll]') ??
      document.querySelector<HTMLElement>('[data-page-scroll]')
    if (scroller) scroller.scrollTop = 0
    else window.scrollTo(0, 0)
    railRefs.current.forEach((rail) => {
      if (rail) rail.scrollLeft = 0
    })
    if (!row) return
    const pill = place ? row.querySelector<HTMLElement>('[aria-pressed="true"]') : null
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
  }, [place, current])

  return (
    <div className="bg-[rgb(var(--color-background-warm))] text-text">
      <SiteHeader go={go} onLogo={() => go('home')} tone="sand" />

      <section className="page-intro on-sand relative overflow-hidden pb-6 pt-8">
        <div className="page-intro-ground absolute inset-0 bg-[rgb(var(--color-surface-emphasis))]" />
        <div className="absolute inset-0 overflow-hidden mix-blend-luminosity" style={{ opacity: 0.08 }}>
          <img src={bandeauLitterature} alt="" className="page-intro-short absolute inset-0 size-full object-cover" />
          <img src={bandeauLitteratureLarge} alt="" className="page-intro-wide absolute inset-0 size-full object-cover" />
        </div>
        {/* Catégorie et titre à l'emplacement exact de ceux des espaces ; le sous-titre se pose sous le titre
            sans changer la hauteur du bandeau. */}
        <div className="home-gutter relative flex flex-col gap-3">
          <p className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))]`}>Territoires</p>
          <div className="relative">
            <h1 className={typography.title}>
              {config.label}
              {place ? <span className="sr-only"> – {place}</span> : null}
            </h1>
            <p className={`${typography.editorialLead} page-intro-territoire-lead text-[rgb(var(--color-text-secondary))]`}>
              {TERRITOIRE_SOUS_TITRES[terKey]}
            </p>
          </div>
        </div>
      </section>

      <div className="home-gutter pt-6">
      <div ref={pillsRef} data-h-scroller="true" className="page-rail page-pills scrollbar-hidden -mr-4 flex gap-2 overflow-x-auto">
        {places.map((item) => {
          const active = item === places[0] ? place === null : place === item
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => selectPlace(item)}
              className={`${typography.uiLabel} chip shrink-0 rounded-pill px-3 py-2 ${
                active ? 'bg-action text-[rgb(var(--color-action-content))]' : 'bg-[rgb(var(--color-accent-sand))]'
              }`}
            >
              {item}
            </button>
          )
        })}
      </div>
      </div>

      {place ? (
        tagged.length > 0 ? (
          <>
          <ul className="espace-tag-list home-gutter grid grid-cols-2 gap-x-2 gap-y-6 pb-8 pt-6">
            {shown.map((card, cardIndex) => (
              <li key={`${card.title}-${cardIndex}`}>
                <button
                  type="button"
                  onClick={card.espace ? () => onOpenGabarit(card.espace) : undefined}
                  className="hit flex w-full flex-col gap-3 text-left"
                >
                  <img src={card.image} alt="" className="aspect-video w-full object-cover" />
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
                href={(n) => `${filtrePath(pathname, place)}${n === 1 ? '' : `&page=${n}`}`}
              />
            </div>
          ) : null}
          </>
        ) : (
          <p className={`${typography.uiCaption} home-gutter py-8 text-[rgb(var(--color-text-secondary))]`}>
            Aucun article pour l’instant.
          </p>
        )
      ) : rails.map(({ section, espace, cards }, index) => {
        return (
          <section key={section.title} className="home-gutter flex flex-col gap-4 pb-4 pt-4">
            <div className="flex items-center justify-between">
              <h2 className={typography.heading}>{section.title}</h2>
              <SliderArrows
                label={section.title}
                onPrev={() => scrollRow(railRefs.current[index], -1)}
                onNext={() => scrollRow(railRefs.current[index], 1)}
              />
            </div>
            <div
              ref={(node) => {
                railRefs.current[index] = node
              }}
              data-h-scroller="true"
              className="page-rail scrollbar-hidden -mr-4 flex gap-4 overflow-x-auto"
            >
              {cards.map(({ title, image, lieu }) => (
                <button
                  key={`${section.title}-${title}`}
                  type="button"
                  onClick={espace ? () => onOpenGabarit(espace) : undefined}
                  className="hit flex w-60 shrink-0 flex-col gap-3 text-left"
                >
                  <img
                    src={image}
                    alt=""
                    className="page-card-photo w-full object-cover"
                  />
                  <span className="flex flex-col gap-2">
                    <span className={`${typography.cardTitleCompact} hit-title`}>{title}</span>
                    <span className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))]`}>
                      {lieu}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )
      })}

      <section className="collections-band home-gutter pb-10">
        <CollectionsShowcase
          caption={`${config.docsCount} documents de ce territoire, numérisés dans Gallica.`}
          onOpen={() => go('collections')}
        />
      </section>

      <SiteFooter go={go} />
    </div>
  )
}
