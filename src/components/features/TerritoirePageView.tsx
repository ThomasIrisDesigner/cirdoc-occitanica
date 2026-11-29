import { useRef, useState } from 'react'

import bandeauLitterature from '../../../livrable/bandeaux-espaces/litterature.jpg'
import bandeauLitteratureLarge from '../../../livrable/bandeaux-espaces/litterature-large.jpg'
import { GascogneMap } from '@/components/features/GascogneMap'
import { CollectionsShowcase } from '@/components/features/CollectionsShowcase'
import { SiteFooter, SiteHeader, SliderArrows } from '@/components/features/HomeView'
import { RAIL_FILL_IMAGES, RAIL_FILL_TITLES } from '@/data/railFill'
import { TERRITOIRE_LOCALISATIONS, TERRITOIRE_SOUS_TITRES, TERRITOIRES_CONFIG } from '@/data/territoires'
import type { EspaceKey, Screen, TerritoireKey } from '@/lib/prototypeRoutes'
import { typography } from '@/styles/typography'

const SECTION_ESPACE: Record<string, EspaceKey> = {
  Musique: 'musique',
  'Fêtes & Traditions': 'fetes',
  Personnalités: 'portraits',
  Langue: 'langue',
  'La Scène': 'scene',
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
  const railRefs = useRef<Array<HTMLDivElement | null>>([])
  const [mapOpen, setMapOpen] = useState(false)
  const [place, setPlace] = useState(() => (filtre && places.includes(filtre) ? filtre : places[0]))

  return (
    <div className="bg-[rgb(var(--color-background-warm))] text-text">
      <SiteHeader go={go} onLogo={() => go('home')} tone="sand" />

      <section className="page-intro relative overflow-hidden pb-8 pt-8">
        <div className="absolute inset-0 bg-[rgb(var(--color-surface-emphasis))]" />
        <div className="absolute inset-0 overflow-hidden mix-blend-luminosity" style={{ opacity: 0.08 }}>
          <img src={bandeauLitterature} alt="" className="page-intro-short absolute inset-0 size-full object-cover" />
          <img src={bandeauLitteratureLarge} alt="" className="page-intro-wide absolute inset-0 size-full object-cover" />
        </div>
        <div className="home-gutter relative">
        <p className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))]`}>Territoires</p>
        <h1 className={`${typography.title} mt-3`}>{config.label}</h1>
        <p className={`${typography.editorialLead} mt-1 text-[rgb(var(--color-text-secondary))]`}>
          {TERRITOIRE_SOUS_TITRES[terKey]}
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          <button
            type="button"
            aria-expanded={mapOpen}
            aria-controls="territoire-carte"
            onClick={() => setMapOpen((open) => !open)}
            className={`${typography.editorialLead} underline decoration-[rgb(var(--color-text-secondary))] underline-offset-[var(--underline-offset)]`}
          >
            {mapOpen ? 'Fermer' : 'Carte'}
          </button>
        </p>

        <div
          id="territoire-carte"
          className={[
            'grid transition-[grid-template-rows] duration-300 ease-out',
            mapOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
          ].join(' ')}
        >
          <div
            className={[
              'overflow-hidden transition-opacity duration-300',
              mapOpen ? 'opacity-100' : 'opacity-0',
            ].join(' ')}
          >
            <GascogneMap tone="da" region={terKey === 'gascogne' ? 'gascogne' : null} className="territoire-map" />
          </div>
        </div>
        </div>
      </section>

      <div className="home-gutter pt-6">
      <div data-h-scroller="true" className="page-rail page-pills scrollbar-hidden -mr-4 flex gap-2 overflow-x-auto">
        {places.map((item) => {
          const active = place === item
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setPlace(item)}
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

      {config.sections.map((section, index) => {
        const espace = SECTION_ESPACE[section.title]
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
              {RAIL_FILL_TITLES.map((title, cardIndex) => (
                <button
                  key={`${section.title}-${title}`}
                  type="button"
                  onClick={espace ? () => onOpenGabarit(espace) : undefined}
                  className="hit flex w-60 shrink-0 flex-col gap-3 text-left"
                >
                  <img
                    src={RAIL_FILL_IMAGES[(index * 6 + cardIndex) % RAIL_FILL_IMAGES.length]}
                    alt=""
                    className="page-card-photo w-full object-cover"
                  />
                  <span className="flex flex-col gap-2">
                    <span className={`${typography.cardTitleCompact} hit-title`}>{title}</span>
                    <span className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))]`}>
                      {section.badge}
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
