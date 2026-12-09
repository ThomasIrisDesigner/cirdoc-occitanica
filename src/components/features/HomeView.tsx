import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

import { useMediaQuery } from '@/lib/useMediaQuery'

import col1 from '@/assets/home/col-1.png'
import col2 from '@/assets/home/col-2.png'
import col3 from '@/assets/home/col-3.png'
import col4 from '@/assets/home/col-4.png'
import col5 from '@/assets/home/col-5.png'
import col6 from '@/assets/home/col-6.png'
import col7 from '@/assets/home/col-7.png'
import col8 from '@/assets/home/col-8.png'
import col9 from '@/assets/home/col-9.png'
import markCulture from '@/assets/home/mark-culture.png'
import markCultureHover from '@/assets/home/mark-culture-hover.png'
import markHistoires from '@/assets/home/mark-histoires.png'
import markHistoiresHover from '@/assets/home/mark-histoires-hover.png'
import markImages from '@/assets/home/mark-images.png'
import markImagesHover from '@/assets/home/mark-images-hover.png'
import markLitterature from '@/assets/home/mark-litterature-lecteur.png'
import markLitteratureHover from '@/assets/home/mark-litterature-lecteur-hover.png'
import markMusiques from '@/assets/home/mark-musiques.png'
import markMusiquesHover from '@/assets/home/mark-musiques-hover.png'
import markPartage from '@/assets/home/mark-litterature.png'
import markPartageHover from '@/assets/home/mark-litterature-hover.png'
/* Home B : le « O » porte en filigrane (20 %, mode luminosité) la suite de l'image qu'il découpe,
   comme le bandeau des pages Espaces. Montés dans Photoshop en 400 × 496 (sources PNG : livrable/filigranes-espaces).
   Au repos, le « O » est en lin soutenu #EBE2D2 ; au survol, en rouille.
   Essai : O chaud #F7E9CF (simulation dans filigrane/chaud). Pour revenir au lin, retirer « chaud/ » des six imports. */
import filiCulture from '@/assets/home/filigrane/chaud/mark-culture.webp'
import filiCultureHover from '@/assets/home/filigrane/mark-culture-hover.webp'
import filiHistoires from '@/assets/home/filigrane/chaud/mark-histoires.webp'
import filiHistoiresHover from '@/assets/home/filigrane/mark-histoires-hover.webp'
import filiImages from '@/assets/home/filigrane/chaud/mark-images.webp'
import filiImagesHover from '@/assets/home/filigrane/mark-images-hover.webp'
import filiLitterature from '@/assets/home/filigrane/chaud/mark-litterature.webp'
import filiLitteratureHover from '@/assets/home/filigrane/mark-litterature-hover.webp'
import filiMusiques from '@/assets/home/filigrane/chaud/mark-musiques.webp'
import filiMusiquesHover from '@/assets/home/filigrane/mark-musiques-hover.webp'
import filiPartage from '@/assets/home/filigrane/chaud/mark-figures.webp'
import filiPartageHover from '@/assets/home/filigrane/mark-figures-hover.webp'
/* Essai D : le « O » au repos en sable de la charte #e8dcc4 (surface/emphasis). Simulations recolorées. */
import filiCultureSable from '@/assets/home/filigrane/sable/mark-culture.webp'
import filiHistoiresSable from '@/assets/home/filigrane/sable/mark-histoires.webp'
import filiImagesSable from '@/assets/home/filigrane/sable/mark-images.webp'
import filiLitteratureSable from '@/assets/home/filigrane/sable/mark-litterature.webp'
import filiMusiquesSable from '@/assets/home/filigrane/sable/mark-musiques.webp'
import filiPartageSable from '@/assets/home/filigrane/sable/mark-figures.webp'
/* Essai E : sable intermédiaire #f0e3c9. */
import filiCultureSableClair from '@/assets/home/filigrane/sable-clair/mark-culture.webp'
import filiHistoiresSableClair from '@/assets/home/filigrane/sable-clair/mark-histoires.webp'
import filiImagesSableClair from '@/assets/home/filigrane/sable-clair/mark-images.webp'
import filiLitteratureSableClair from '@/assets/home/filigrane/sable-clair/mark-litterature.webp'
import filiMusiquesSableClair from '@/assets/home/filigrane/sable-clair/mark-musiques.webp'
import filiPartageSableClair from '@/assets/home/filigrane/sable-clair/mark-figures.webp'
import uneActive from '@/assets/home/une-c.png'
import uneNext from '@/assets/home/une-d.png'
import unePrev from '@/assets/home/une-b.png'
import vivaHero from '@/assets/home/viva-c.png'
import vivaThumb from '@/assets/home/viva-b.png'
import { IconChevron, IconCollections, IconFacebook, IconInstagram, IconLinkedin, IconMail, IconMenu, IconSearch, IconYoutube } from '@/components/features/HomeIcons'
import { LanguagePair } from '@/components/features/LanguagePair'
import { Logo } from '@/components/features/Logo'
import { MenuPanel } from '@/components/features/MenuPanel'
import { notePrototypeLogoClick, usePrototypeChrome } from '@/components/features/PrototypeLayout'
import { SearchPanel } from '@/components/features/SearchPanel'
import { CIRDOC_YOUTUBE } from '@/data/collections'
import { INSTITUTION_PAGES } from '@/data/institutionPages'
import type { EspaceKey, Screen, TerritoireKey } from '@/lib/prototypeRoutes'
import { typography } from '@/styles/typography'

const HEADER_ESPACES: Array<{ label: string; key: EspaceKey }> = [
  { label: 'Culture vivante', key: 'fetes' },
  { label: 'Littérature', key: 'langue' },
  { label: "Figures d'oc", key: 'portraits' },
  { label: 'Musiques', key: 'musique' },
  { label: 'Histoires de…', key: 'histoires' },
  { label: 'Plein cadre', key: 'cadre' },
]

const UNE_TITLE = 'Lorem ipsum dolor sit amet, consectetur adipiscing'

/* `title` sert la home B en desktop. Trois longueurs pour éprouver le cartouche :
   courte, moyenne, et une trop longue qui doit être coupée à deux lignes. */
const UNE_SLIDES = [
  { image: uneActive, title: 'Les joutes de Thau, une fête qui se transmet' },
  { image: uneNext, title: 'Archives sonores : les voix retrouvées des conteurs du Rouergue' },
  {
    image: unePrev,
    title: 'Au bal occitan, on danse en rond jusqu’au bout de la nuit, et les plus jeunes mènent désormais la ronde',
  },
]

const ESPACES: Array<{
  label: string
  line: string
  image: string
  hover: string
  /** Home B en desktop : le même pictogramme, « O » en filigrane. */
  fili: string
  filiHover: string
  filiSable: string
  filiSableClair: string
  espace?: EspaceKey
}> = [
  { label: 'Culture vivante', line: 'Des pratiques qui rassemblent', image: markCulture, hover: markCultureHover, fili: filiCulture, filiHover: filiCultureHover, filiSable: filiCultureSable, filiSableClair: filiCultureSableClair, espace: 'fetes' },
  { label: 'Littérature', line: 'Textes et regards critiques', image: markLitterature, hover: markLitteratureHover, fili: filiLitterature, filiHover: filiLitteratureHover, filiSable: filiLitteratureSable, filiSableClair: filiLitteratureSableClair, espace: 'langue' },
  { label: "Figures d'oc", line: 'Parcours, portraits, engagements', image: markPartage, hover: markPartageHover, fili: filiPartage, filiHover: filiPartageHover, filiSable: filiPartageSable, filiSableClair: filiPartageSableClair, espace: 'portraits' },
  { label: 'Musiques', line: 'Du son sous toutes ses formes', image: markMusiques, hover: markMusiquesHover, fili: filiMusiques, filiHover: filiMusiquesHover, filiSable: filiMusiquesSable, filiSableClair: filiMusiquesSableClair, espace: 'musique' },
  { label: 'Histoires de…', line: 'Événements, luttes, idées', image: markHistoires, hover: markHistoiresHover, fili: filiHistoires, filiHover: filiHistoiresHover, filiSable: filiHistoiresSable, filiSableClair: filiHistoiresSableClair, espace: 'histoires' },
  { label: 'Plein cadre', line: 'Des images en perspective', image: markImages, hover: markImagesHover, fili: filiImages, filiHover: filiImagesHover, filiSable: filiImagesSable, filiSableClair: filiImagesSableClair, espace: 'cadre' },
]

const TERRITOIRES: Array<{ label: string; key: TerritoireKey | null }> = [
  { label: 'Territoire 1', key: 'gascogne' },
  { label: 'Territoire 2', key: 'languedoc' },
  { label: 'Territoire 3', key: 'pyrenees' },
  { label: 'Territoire 4', key: 'provence' },
  { label: 'Territoire 5', key: null },
  { label: 'Territoire 6', key: null },
  { label: 'Territoire 7', key: null },
  { label: 'Territoire 8', key: null },
]

const COMPACTS: Array<{ category: string; title: string; image: string; espace?: EspaceKey; href?: string }> = [
  { category: 'Littérature', title: 'Les troubadours et la fin’amor, une poésie d’amour et de guerre qui voyage encore', image: vivaThumb, espace: 'langue' },
  { category: "Figures d'oc", title: 'Bernard Lubat, une vie entre la scène et la transmission', image: vivaThumb, espace: 'portraits' },
  { category: 'Musiques', title: 'La boha des Landes, une cornemuse que l’on fait encore sonner de village en village', image: vivaHero, espace: 'musique' },
  { category: 'Histoires de…', title: '[Grand format] Sur le Larzac, dix années d’une lutte racontée par celles et ceux qui l’ont tenue', image: vivaThumb, href: '/dossiers/lutte-du-larzac' },
  { category: 'Plein cadre', title: 'Le carnaval de Limoux saisi en images, tout un hiver', image: vivaHero, espace: 'cadre' },
]

type MosaicCell = {
  src: string
  height: number
  opacity?: number
  fit?: 'cover-bottom' | 'contain'
  crop?: { width: number; height: number; left: number; top: number }
}

const MOSAIC: MosaicCell[][] = [
  [
    { src: col1, height: 112, fit: 'cover-bottom' },
    { src: col2, height: 140, crop: { width: 163.74, height: 100, left: -55.5, top: 0 } },
    { src: col3, height: 170, fit: 'contain' },
  ],
  [
    { src: col4, height: 139, crop: { width: 180.29, height: 100, left: -79.93, top: 0 } },
    { src: col5, height: 172, crop: { width: 114.51, height: 114.55, left: -7.26, top: -4.27 } },
    { src: col6, height: 142, opacity: 0.8, crop: { width: 100, height: 120.45, left: 0.37, top: -20.42 } },
  ],
  [
    { src: col7, height: 162, crop: { width: 211.25, height: 116.5, left: -60.54, top: -6.78 } },
    { src: col8, height: 120, opacity: 0.8, crop: { width: 157.82, height: 100, left: -46.25, top: 0 } },
    { src: col9, height: 140, crop: { width: 184.12, height: 100, left: -18.33, top: 0 } },
  ],
]

/** Quatre colonnes dès 768. Mêmes cadrages, la colonne la plus courte fixe le bas du bloc. */
const MOSAIC_WIDE: MosaicCell[][] = [
  [MOSAIC[0][0], MOSAIC[1][0], MOSAIC[2][1]],
  [MOSAIC[0][1], MOSAIC[1][1]],
  [MOSAIC[2][0], MOSAIC[1][2]],
  [MOSAIC[0][2], MOSAIC[2][2]],
]

function MosaicTrack({ columns, variant }: { columns: MosaicCell[][]; variant: 'short' | 'wide' }) {
  return (
    <div className={`home-mosaic-track home-mosaic-${variant} flex h-full gap-2 overflow-hidden`}>
      {columns.map((column) => (
        <div key={column[0].src} className="home-mosaic-col flex min-w-0 flex-1 flex-col gap-2">
          {column.map((cell) => (
            <div
              key={cell.src}
              className="home-mosaic-cell relative w-full overflow-hidden"
              style={{ ['--cell-h' as string]: cell.height, opacity: cell.opacity ?? 0.9 }}
            >
              {cell.crop ? (
                <img
                  src={cell.src}
                  alt=""
                  className="absolute max-w-none"
                  style={{
                    width: `${cell.crop.width}%`,
                    height: `${cell.crop.height}%`,
                    left: `${cell.crop.left}%`,
                    top: `${cell.crop.top}%`,
                  }}
                />
              ) : (
                <img
                  src={cell.src}
                  alt=""
                  className={`size-full ${cell.fit === 'contain' ? 'object-contain' : 'object-cover object-bottom'}`}
                />
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export function ActionButton({
  children,
  onClick,
}: {
  children: string
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${typography.uiAction} hit-action inline-flex h-11 items-center bg-action px-4 text-[rgb(var(--color-action-content))]`}
    >
      {children}
    </button>
  )
}

export function SliderArrows({
  label,
  prevLabel,
  nextLabel,
  between,
  onPrev,
  onNext,
}: {
  label: string
  /** Contenu posé entre les deux flèches (compteur de la une sur la home B). */
  between?: React.ReactNode
  /** Noms complets, quand « {label} précédents / suivants » se lit mal. */
  prevLabel?: string
  nextLabel?: string
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div className="-mr-2 flex shrink-0 items-center">
      <button type="button" aria-label={prevLabel ?? `${label} précédents`} onClick={onPrev} className="grid size-11 place-items-center">
        <IconChevron direction="left" className="size-6" />
      </button>
      {between}
      <button type="button" aria-label={nextLabel ?? `${label} suivants`} onClick={onNext} className="grid size-11 place-items-center">
        <IconChevron direction="right" className="size-6" />
      </button>
    </div>
  )
}

function scrollRow(row: HTMLDivElement | null, direction: -1 | 1) {
  if (!row) return
  row.scrollBy({ left: direction * Math.round(row.clientWidth * 0.72), behavior: 'smooth' })
}

const UNE_ACTIVE_W = 304
const UNE_SIDE_W = 304
const UNE_ACTIVE_H = 336
const UNE_SIDE_H = 320
const UNE_GAP = 8
const UNE_SLIDE_MS = 520

/* Trois cadres fixes, pas un pourcentage de la fenêtre.
   Téléphone : portrait. Dès 768 et dès 1280 : le même 16/9, recadré. */
function uneFrame(pageW: number) {
  if (pageW >= 1280) {
    return { activeW: 960, sideW: 960, activeH: 440, sideH: 416, stageH: 440 }
  }
  if (pageW >= 768) {
    return { activeW: 640, sideW: 640, activeH: 400, sideH: 376, stageH: 400 }
  }
  return {
    activeW: UNE_ACTIVE_W,
    sideW: UNE_SIDE_W,
    activeH: UNE_ACTIVE_H,
    sideH: UNE_SIDE_H,
    stageH: UNE_ACTIVE_H,
  }
}

/* Home B : l'image contribuée est en 16/9, le cadre aussi, sans rognage.
   La hauteur plafonne à UNE_LIGHT_MAX_H pour que le début des Espaces reste visible
   sur un écran 1920 × 1080. La largeur restante va aux slides voisines (UNE_PEEK au moins). */
const UNE_PEEK = 56
const UNE_LIGHT_MAX_H = 560
/* Home B : le cartouche du titre déborde de l'image de cette hauteur, sur la page.
   Le bord de l'image passe entre le titre et « Lire l'article » : seul le lien dépasse. */
const UNE_CARD_OVERLAP = 40
const UNE_CARD_INSET = 32
/* Fondu du titre au changement de slide : il s'efface, change, revient quand l'image se pose. */
const UNE_CARD_FADE_MS = 200

function uneFrameLight(windowW: number) {
  const room = Math.max(0, windowW - 2 * (UNE_PEEK + UNE_GAP))
  const activeW = Math.round(Math.min(room, (UNE_LIGHT_MAX_H * 16) / 9))
  const activeH = Math.round((activeW * 9) / 16)
  /* Les voisines restent aussi en 16/9 : un peu plus basses, donc un peu plus étroites. */
  const sideH = activeH - 24
  const sideW = Math.round((sideH * 16) / 9)
  return { activeW, sideW, activeH, sideH, stageH: activeH }
}

function UneCarousel({ onDiscover, light = false }: { onDiscover: () => void; light?: boolean }) {
  const count = UNE_SLIDES.length
  const loop = [...UNE_SLIDES, ...UNE_SLIDES, ...UNE_SLIDES]
  const windowRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const animating = useRef(false)
  const swiped = useRef(false)
  const tapped = useRef(false)
  const [windowW, setWindowW] = useState(358)
  const [pageW, setPageW] = useState(390)
  const [pos, setPos] = useState(count)
  const [motion, setMotion] = useState(true)
  /* « Réduire les animations » du système : la une change sans glisser. */
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')
  const anim = motion && !still
  const [cardIndex, setCardIndex] = useState(0)
  const [cardShown, setCardShown] = useState(true)

  useEffect(() => {
    const el = windowRef.current
    if (!el) return
    const page = el.closest('.page-canvas')
    const measure = () => {
      setWindowW(el.clientWidth)
      setPageW(page instanceof HTMLElement ? page.clientWidth : el.clientWidth)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    if (page instanceof HTMLElement && page !== el) observer.observe(page)
    return () => observer.disconnect()
  }, [])

  const logical = ((pos % count) + count) % count

  /* Home B : le titre du cartouche suit la slide avec un fondu, sauf « réduire les animations ». */
  const cardRef = useRef(0)
  useEffect(() => {
    if (logical === cardRef.current) return
    cardRef.current = logical
    if (still) {
      setCardIndex(logical)
      setCardShown(true)
      return
    }
    setCardShown(false)
    const swap = window.setTimeout(() => setCardIndex(logical), UNE_CARD_FADE_MS)
    const back = window.setTimeout(() => setCardShown(true), UNE_SLIDE_MS)
    return () => {
      /* Clic rapide : la slide suivante reprend la main, le titre se pose tout de suite. */
      window.clearTimeout(swap)
      window.clearTimeout(back)
      setCardIndex(cardRef.current)
      setCardShown(true)
    }
  }, [logical, still])
  /* Essai home B, dès 1024 : la une tient dans la grille, les voisines ne débordent que de UNE_PEEK.
     Pas de voile brun sur les côtés, dégradé resserré sur le texte de l'active. */
  const lightDesk = light && pageW >= 1024
  const frame = lightDesk ? uneFrameLight(windowW) : uneFrame(pageW)
  const translate = windowW / 2 - (pos * (frame.sideW + UNE_GAP) + frame.activeW / 2)

  function settle(next: number) {
    const normalized = (((next % count) + count) % count) + count
    if (normalized === next) {
      animating.current = false
      return
    }
    setMotion(false)
    setPos(normalized)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setMotion(true)
        animating.current = false
      })
    })
  }

  function shift(delta: number) {
    if (delta === 0 || animating.current) return
    animating.current = true
    if (still) {
      const next = pos + delta
      setPos(next)
      requestAnimationFrame(() => settle(next))
      return
    }
    setMotion(true)
    setPos((current) => current + delta)
  }

  function goTo(index: number) {
    let delta = index - logical
    if (delta > count / 2) delta -= count
    if (delta < -count / 2) delta += count
    shift(delta)
  }

  const dots = (
    <div className="une-dots flex items-center justify-center">
      {UNE_SLIDES.map((slide, index) => (
        <button
          key={slide.image}
          type="button"
          aria-label={`Afficher l'article ${index + 1} sur ${count}`}
          aria-current={index === logical ? 'true' : undefined}
          onClick={() => goTo(index)}
          className={`une-dot ${index === logical ? 'size-2 rounded-pill bg-action' : 'size-2 rounded-pill bg-pagination'}`}
        />
      ))}
    </div>
  )

  return (
    <section
      className="home-une home-gutter flex flex-col gap-6 py-6"
      aria-roledescription="carrousel"
      aria-labelledby="une-title"
    >
      <div className="flex items-center justify-between">
        <h1 id="une-title" className={`${typography.display} home-une-title`}>À la Une</h1>
        <div className="home-une-nav">
          <SliderArrows
            label="À la une"
            prevLabel="Article précédent"
            nextLabel="Article suivant"
            between={
              lightDesk ? (
                /* Home B : la position remplace les points. La zone live l'annonce déjà. */
                <span aria-hidden className={`${typography.uiLabel} une-counter`}>
                  {logical + 1} / {count}
                </span>
              ) : undefined
            }
            onPrev={() => shift(-1)}
            onNext={() => shift(1)}
          />
        </div>
      </div>
      <div className="relative" style={lightDesk ? { paddingBottom: UNE_CARD_OVERLAP } : undefined}>
      <div
        ref={windowRef}
        data-h-scroller="true"
        className="une-window touch-pan-y overflow-hidden"
        style={{ height: frame.stageH }}
        onPointerDown={(event) => {
          if (event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          event.currentTarget.dataset.dragX = String(event.clientX)
        }}
        onPointerUp={(event) => {
          const start = Number(event.currentTarget.dataset.dragX)
          delete event.currentTarget.dataset.dragX
          if (!Number.isFinite(start)) return
          const delta = event.clientX - start
          if (Math.abs(delta) <= 48) {
            /* La capture du pointeur détourne le clic des slides : on retrouve la slide
               sous le pointeur et on agit ici. Une voisine passe à la une, l'active s'ouvre. */
            const hit = document
              .elementFromPoint(event.clientX, event.clientY)
              ?.closest<HTMLElement>('[data-une-index]')
            if (!hit) return
            tapped.current = true
            window.setTimeout(() => {
              tapped.current = false
            }, 0)
            const index = Number(hit.dataset.uneIndex)
            if (index === pos) onDiscover()
            else shift(index < pos ? -1 : 1)
            return
          }
          swiped.current = true
          window.setTimeout(() => {
            swiped.current = false
          }, 0)
          shift(delta > 0 ? -1 : 1)
        }}
        onPointerCancel={(event) => {
          delete event.currentTarget.dataset.dragX
        }}
      >
        <div
          ref={trackRef}
          className="flex h-full items-center"
          style={{
            gap: UNE_GAP,
            transform: `translate3d(${translate}px, 0, 0)`,
            transition: anim ? `transform ${UNE_SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` : 'none',
          }}
          onTransitionEnd={(event) => {
            if (event.target !== trackRef.current || event.propertyName !== 'transform') return
            settle(pos)
          }}
        >
          {loop.map((slide, index) => {
            const isActive = index === pos
            return (
              <button
                key={`${slide.image}-${index}`}
                data-une-index={index}
                type="button"
                tabIndex={isActive && !lightDesk ? 0 : -1}
                aria-hidden={isActive && !lightDesk ? undefined : true}
                onClick={() => {
                  if (swiped.current || tapped.current) return
                  /* Une voisine cliquée passe à la une. */
                  if (!isActive) {
                    shift(index < pos ? -1 : 1)
                    return
                  }
                  onDiscover()
                }}
                className="hit relative shrink-0 overflow-hidden text-left focus-ring-inset"
                style={{
                  width: isActive ? frame.activeW : frame.sideW,
                  height: isActive ? frame.activeH : frame.sideH,
                  transition: anim
                    ? `width ${UNE_SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1), height ${UNE_SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
                    : 'none',
                }}
              >
                <img src={slide.image} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />
                {/* Les voisines gardent leur dégradé (sauf home B en desktop). L'active prend le voile de .une-caption. */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black from-0% to-transparent to-[62%]"
                  style={{
                    opacity: isActive || lightDesk ? 0 : 1,
                    transition: anim ? `opacity ${UNE_SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` : 'none',
                  }}
                />
                {/* Home B en desktop : aucun voile, la différence de taille suffit. */}
                {lightDesk ? null : (
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundColor: 'rgb(var(--color-text) / 0.5)',
                    opacity: isActive ? 0 : 1,
                    transition: anim ? `opacity ${UNE_SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` : 'none',
                  }}
                />
                )}
                {lightDesk ? null : (
                <div
                  className="une-caption absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 p-4 pb-6"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transition: anim ? `opacity ${UNE_SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` : 'none',
                  }}
                >
                  <p className={`${typography.cardTitle} text-center text-[rgb(var(--color-text-inverse))]`}>{UNE_TITLE}</p>
                  <span className={`${typography.uiAction} hit-action inline-flex h-11 items-center bg-action px-4 text-[rgb(var(--color-action-content))]`}>
                    Découvrir
                  </span>
                </div>
                )}
              </button>
            )
          })}
        </div>
      </div>
      {lightDesk ? (
        /* Home B : le titre sort de l'image dans un cartouche couleur de page.
           L'image n'est ni voilée ni recadrée, l'encre sur le crème tient 14,9:1. */
        <button
          type="button"
          onClick={onDiscover}
          className="une-card hit focus-ring absolute bottom-0 text-left"
          style={{ left: (windowW - frame.activeW) / 2 + UNE_CARD_INSET }}
        >
          <span
            className="flex flex-col items-start gap-2"
            style={{
              opacity: cardShown ? 1 : 0,
              transition: still ? 'none' : `opacity ${UNE_CARD_FADE_MS}ms ease`,
            }}
          >
            <span className="une-light-title hit-title">{UNE_SLIDES[cardIndex].title}</span>
            <span className={`${typography.uiAction} text-[rgb(var(--color-text-brand))]`}>
              Lire l’article <span aria-hidden>→</span>
            </span>
          </span>
        </button>
      ) : null}
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {lightDesk
          ? `Article ${logical + 1} sur ${count} : ${UNE_SLIDES[logical].title}`
          : `Article ${logical + 1} sur ${count}`}
      </p>
      {lightDesk ? null : dots}
    </section>
  )
}

export function SiteHeader({
  go,
  onLogo,
  tone = 'light',
}: {
  go: (screen: Screen) => void
  onLogo?: () => void
  tone?: 'light' | 'dark' | 'sand'
}) {
  const dark = tone === 'dark'
  const sand = tone === 'sand'
  const headerRef = useRef<HTMLElement>(null)
  const protoChrome = usePrototypeChrome()
  const { pathname } = useLocation()
  const [chrome, setChrome] = useState<'top' | 'hidden' | 'compact'>('top')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [band, setBand] = useState<null | 'espaces' | 'territoires'>(null)
  const onCollections = pathname === '/collections' || pathname.startsWith('/collections/')
  const onEspace = pathname.startsWith('/espaces/')
  const onTerritoire = pathname.startsWith('/territoires/')

  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const scroller = header.closest<HTMLElement>('[data-page-scroll]')
    const target: HTMLElement | Window = scroller ?? window
    const read = () => (target instanceof Window ? target.scrollY : target.scrollTop)
    let last = read()
    let up = 0

    const onScroll = () => {
      const y = read()
      const dy = y - last
      last = y
      if (y <= 88) {
        up = 0
        setChrome((current) => (current === 'top' ? current : 'top'))
        return
      }
      if (dy > 0) {
        up = 0
        setChrome((current) => (current === 'hidden' ? current : 'hidden'))
        return
      }
      if (dy < 0) {
        up += -dy
        if (up >= 12) setChrome((current) => (current === 'compact' ? current : 'compact'))
      }
    }

    target.addEventListener('scroll', onScroll, { passive: true })
    return () => target.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setBand(null)
    setSearchOpen(false)
  }, [pathname])

  useEffect(() => {
    if (chrome === 'top') return
    setBand(null)
  }, [chrome])

  useEffect(() => {
    if (!band) return
    const onPointer = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (headerRef.current?.contains(target)) return
      setBand(null)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setBand(null)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [band])

  const openSearch = () => {
    setMenuOpen(false)
    setBand(null)
    setSearchOpen((current) => !current)
  }
  const openMenu = () => {
    setSearchOpen(false)
    setMenuOpen(true)
  }
  const control = dark
    ? 'border-[rgb(var(--color-accent-sand))] text-[rgb(var(--color-accent-sand))]'
    : sand
      ? 'border-[rgb(var(--color-border-strong))]'
      : 'border-border'
  const compact = chrome === 'compact'
  const ground = dark
    ? 'header-bar header-bar-dark bg-collections text-[rgb(var(--color-accent-sand))]'
    : sand
      ? 'header-bar header-bar-sand bg-[rgb(var(--color-surface-emphasis))] text-text'
      : 'header-bar header-bar-light bg-[rgb(var(--color-background-warm))] text-text'
  const shell = [
    'relative transition-transform duration-200 ease-out motion-reduce:transition-none',
    chrome === 'hidden' ? '-translate-y-full' : 'translate-y-0',
  ].join(' ')
  const bar = [
    'pointer-events-auto flex items-center justify-between home-gutter',
    ground,
    compact ? 'header-bar-compact' : '',
    compact ? 'h-16 border-b py-2' : 'h-[var(--size-header)] py-3',
    compact
      ? dark
        ? 'border-[rgb(var(--color-border-on-dark))]'
        : sand
          ? 'border-transparent'
          : 'border-border'
      : 'border-transparent',
  ].join(' ')
  const logo = <Logo light={dark} compact={compact} />
  return (
    <>
    <div aria-hidden className="h-[var(--size-header)]" />
    <header ref={headerRef} className={`pointer-events-none sticky z-30 -mt-[var(--size-header)] h-[var(--size-header)] ${protoChrome?.visible ? 'top-8' : 'top-0'}`}>
      <div className={shell} {...(chrome === 'hidden' ? { inert: true } : {})}>
      <div className={bar}>
      <div className="header-brand flex min-w-0 items-end gap-8">
      <button
        type="button"
        onClick={() => {
          notePrototypeLogoClick(protoChrome?.toggle)
          onLogo?.()
        }}
        aria-label="Accueil"
        className="shrink-0 text-left"
      >
        {logo}
      </button>
      <nav className="header-nav" aria-label="Sections">
        <button
          type="button"
          className="header-nav-link hit focus-ring"
          aria-expanded={band === 'espaces'}
          aria-controls="header-spaces"
          aria-current={onEspace ? 'true' : undefined}
          onClick={() => {
            setSearchOpen(false)
            setMenuOpen(false)
            setBand((current) => (current === 'espaces' ? null : 'espaces'))
          }}
        >
          <span className="hit-title">Espaces</span>
          <span className={`header-nav-chevron${band === 'espaces' ? ' is-open' : ''}`} aria-hidden />
        </button>
        <button
          type="button"
          className="header-nav-link hit focus-ring"
          aria-current={onCollections ? 'page' : undefined}
          onClick={() => {
            setBand(null)
            go('collections')
          }}
        >
          <span className="hit-title">Collections</span>
        </button>
        <button
          type="button"
          className="header-nav-link hit focus-ring"
          aria-expanded={band === 'territoires'}
          aria-controls="header-territoires"
          aria-current={onTerritoire ? 'true' : undefined}
          onClick={() => {
            setSearchOpen(false)
            setMenuOpen(false)
            setBand((current) => (current === 'territoires' ? null : 'territoires'))
          }}
        >
          <span className="hit-title">Territoires</span>
          <span className={`header-nav-chevron${band === 'territoires' ? ' is-open' : ''}`} aria-hidden />
        </button>
      </nav>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={searchOpen ? 'Fermer la recherche' : 'Rechercher'}
          aria-expanded={searchOpen}
          aria-haspopup="dialog"
          onClick={openSearch}
          className={`header-control chip-icon grid size-12 place-items-center rounded-pill border ${control}`}
        >
          {searchOpen ? (
            <svg viewBox="0 0 16 16" className="size-[var(--size-icon-22)]" fill="none" aria-hidden>
              <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
            </svg>
          ) : (
            <IconSearch className="size-[var(--size-icon-search)]" />
          )}
        </button>
        <button
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          onClick={openMenu}
          className={`header-menu header-control chip-icon grid size-12 place-items-center rounded-pill border ${control}`}
        >
          <IconMenu className="h-[var(--size-icon-18)] w-auto" />
        </button>
        <LanguagePair tone={tone} />
      </div>
      </div>
      {band === 'espaces' ? (
        <div id="header-spaces" className={`header-spaces home-gutter ${ground}`}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 py-4">
            {HEADER_ESPACES.map((espace) => {
              const current = pathname === `/espaces/${espace.key}` || pathname.startsWith(`/espaces/${espace.key}/`)
              return (
                <li key={espace.key}>
                  <button
                    type="button"
                    className="header-nav-link hit focus-ring"
                    aria-current={current ? 'page' : undefined}
                    onClick={() => {
                      setBand(null)
                      go(`espace-${espace.key}`)
                    }}
                  >
                    <span className="hit-title">{espace.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
      {band === 'territoires' ? (
        <div id="header-territoires" className={`header-spaces home-gutter ${ground}`}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 py-4">
            {TERRITOIRES.map((territoire) => {
              const key = territoire.key
              const current = key !== null && pathname === `/territoires/${key}`
              return (
                <li key={territoire.label}>
                  {key ? (
                    <button
                      type="button"
                      className="header-nav-link hit focus-ring"
                      aria-current={current ? 'page' : undefined}
                      onClick={() => {
                        setBand(null)
                        go(`territoire-${key}`)
                      }}
                    >
                      <span className="hit-title">{territoire.label}</span>
                    </button>
                  ) : (
                    <span className="header-nav-link header-nav-quiet">{territoire.label}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
      <MenuPanel
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSearch={openSearch}
        onLogo={() => {
          setMenuOpen(false)
          onLogo?.()
        }}
        go={(screen) => {
          setMenuOpen(false)
          go(screen)
        }}
      />
      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} onMenu={openMenu} />
      </div>
    </header>
    </>
  )
}

/** Emplacements des logos partenaires. La hauteur est fixe, la largeur suit le fichier. */
const FOOTER_LOGO_SLOTS = [128, 96, 160, 112] as const

function FooterPageLink({
  label,
  screen,
  go,
}: {
  label: string
  screen: Screen
  go: (screen: Screen) => void
}) {
  return (
    <button
      type="button"
      onClick={() => go(screen)}
      className="hit flex min-h-9 w-full items-center text-left"
    >
      <span className="hit-title">{label}</span>
    </button>
  )
}

function FooterChromeLink() {
  const chrome = usePrototypeChrome()
  if (!chrome) return null
  return (
    <button
      type="button"
      onClick={chrome.toggle}
      className="hit flex min-h-9 w-full items-center text-left"
    >
      <span className="hit-title">{chrome.visible ? 'Masquer la barre' : 'Afficher la barre'}</span>
    </button>
  )
}

export function SiteFooter({ go }: { go: (screen: Screen) => void }) {
  return (
    <footer>
      <div className="footer-body home-gutter bg-footer pt-6 text-[rgb(var(--color-background-warm))]">
        <div className="footer-logo py-6">
          <Logo light />
        </div>
        <div className="footer-columns">
          <div className="footer-contact flex flex-col gap-3 py-4">
            <p className={`${typography.footerKicker} text-[rgb(var(--color-accent-sand))]`}>Nous contacter</p>
            <a
              href="https://www.oc-cultura.eu/services/service-question-reponse/"
              className="group flex items-center gap-3 focus-ring"
            >
              <span className="footer-disc grid size-9 place-items-center rounded-pill">
                <IconMail className="h-auto w-[var(--size-icon-18)]" />
              </span>
              <span className={`${typography.footerTitle} underline-offset-[var(--underline-offset)] group-hover:underline`}>
                Question / Réponse
              </span>
            </a>
          </div>
          <div className="footer-social flex flex-col gap-3 py-4">
            <p className={`${typography.footerKicker} text-[rgb(var(--color-accent-sand))]`}>Nous suivre</p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/Occitanica/" target="_blank" rel="noopener noreferrer" aria-label="Facebook, nouvel onglet" className="footer-disc focus-ring-warm grid size-9 place-items-center rounded-pill">
                <IconFacebook className="h-5 w-auto" />
              </a>
              <a href="https://www.linkedin.com/company/cirdoc–institut-occitan-de-cultura/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn, nouvel onglet" className="footer-disc focus-ring-warm grid size-9 place-items-center rounded-pill">
                <IconLinkedin className="h-[var(--size-icon-18)] w-auto" />
              </a>
              <a href="https://www.instagram.com/cirdoc_institut/" target="_blank" rel="noopener noreferrer" aria-label="Instagram, nouvel onglet" className="footer-disc focus-ring-warm grid size-9 place-items-center rounded-pill">
                <IconInstagram className="size-[var(--size-icon-18)]" />
              </a>
              <a href={CIRDOC_YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="YouTube, nouvel onglet" className="footer-disc focus-ring-warm grid size-9 place-items-center rounded-pill">
                <IconYoutube className="h-auto w-5" />
              </a>
            </div>
          </div>
          <div className="footer-places flex flex-col gap-4 py-4">
            <p className={`${typography.footerKicker} text-[rgb(var(--color-accent-sand))]`}>CIRDOC – Institut occitan de cultura</p>
            <div className="flex gap-10">
              <div className="space-y-1">
                <p className={typography.footerTitle}>Mediatèca occitana</p>
                <p className={typography.editorialSecondary}>1 bis boulevard Duguesclin</p>
                <p className={typography.editorialSecondary}>34500 Béziers</p>
              </div>
              <div className="space-y-1">
                <p className={typography.footerTitle}>Etnopòle occitan</p>
                <p className={typography.editorialSecondary}>Place Recaborde</p>
                <p className={typography.editorialSecondary}>64000 Pau</p>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-rule flex h-8 items-center" aria-hidden>
          <div className="h-px w-full bg-[rgb(var(--color-action-hover))]" />
        </div>
        <div className={`${typography.footerLink} footer-legal pb-6 pt-4`}>
          <div className="footer-legal-nav">
            <div className="footer-legal-links">
              {INSTITUTION_PAGES.slice(0, 4).map((page) => (
                <FooterPageLink key={page.slug} label={page.title} screen={page.slug} go={go} />
              ))}
            </div>
            <div className="footer-legal-rest mt-2">
              {INSTITUTION_PAGES.slice(4).map((page) => (
                <FooterPageLink key={page.slug} label={page.title} screen={page.slug} go={go} />
              ))}
              <FooterChromeLink />
            </div>
          </div>
          <div className="footer-credit-rule mt-2 flex h-8 items-center px-4" aria-hidden>
            <div className="h-px w-full bg-[rgb(var(--color-action-hover))]" />
          </div>
          <p className={`${typography.footerCredit} footer-credit mt-2 text-center`}>
            © CIRDOC – Institut occitan de cultura
          </p>
        </div>
      </div>
      <div className="footer-partners" role="region" aria-label="Logos des partenaires">
        <div className="home-gutter footer-partners-row">
          {FOOTER_LOGO_SLOTS.map((width, index) => (
            <span
              key={index}
              className="footer-partner-logo footer-partner-slot"
              style={{ width }}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    </footer>
  )
}

export function HomeView({
  go,
  onOpenGabarit,
  onPath,
  variant = 'a',
  marks = 'chaud',
}: {
  go: (screen: Screen) => void
  onOpenGabarit: (espace: EspaceKey) => void
  onPath: (path: string) => void
  /** 'b' : essai « lumière » en desktop. Le téléphone reste identique. */
  variant?: 'a' | 'b'
  /** Teinte du « O » au repos en version B : crème chaud (B, C), sable (D) ou sable intermédiaire (E). */
  marks?: 'chaud' | 'sable' | 'sable-clair'
}) {
  const espacesRef = useRef<HTMLDivElement>(null)
  const territoiresRef = useRef<HTMLDivElement>(null)

  return (
    <div className={`bg-[rgb(var(--color-background-warm))] text-text${variant === 'b' ? ' home-b' : ''}`}>
      <SiteHeader go={go} />

      <UneCarousel onDiscover={() => onOpenGabarit('musique')} light={variant === 'b'} />

      <section className="home-espaces-section home-gutter flex flex-col gap-6 pb-8 pt-6">
        <div className="flex items-center justify-between">
          <h2 className={typography.heading}>Les espaces</h2>
          <div className="home-rail-nav">
            <SliderArrows
              label="Espaces"
              onPrev={() => scrollRow(espacesRef.current, -1)}
              onNext={() => scrollRow(espacesRef.current, 1)}
            />
          </div>
        </div>
        <div ref={espacesRef} data-h-scroller="true" className="home-espaces scrollbar-hidden -mr-4 flex gap-3 overflow-x-auto">
          {ESPACES.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={
                item.espace
                  ? () => {
                      const espace = item.espace
                      if (espace) go(`espace-${espace}`)
                    }
                  : undefined
              }
              className="chip chip-card flex h-28 w-72 shrink-0 items-center gap-4 bg-[rgb(var(--color-surface-emphasis))] px-3 py-4 text-left"
            >
              <span className="relative block h-[var(--size-mark-h)] w-[var(--size-mark-w)] shrink-0">
                <img src={item.image} alt="" className="space-mark-a absolute inset-0 h-full w-full" />
                <img src={item.hover} alt="" className="space-mark-a space-mark-hover absolute inset-0 h-full w-full" />
                {variant === 'b' ? (
                  <>
                    <img src={marks === 'sable' ? item.filiSable : marks === 'sable-clair' ? item.filiSableClair : item.fili} alt="" className="space-mark-b absolute inset-0 h-full w-full" />
                    <img src={item.filiHover} alt="" className="space-mark-b space-mark-hover absolute inset-0 h-full w-full" />
                  </>
                ) : null}
              </span>
              <span className="min-w-0">
                <span className={`${typography.tileTitle} block text-[rgb(var(--color-text-brand))]`}>{item.label}</span>
                <span className={`${typography.uiCaption} mt-1 block text-[rgb(var(--color-text-secondary))]`}>{item.line}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-territoires-section home-gutter flex flex-col gap-4 pb-6 pt-4">
        <div className="flex items-center justify-between">
          <h2 className={typography.heading}>Nos territoires</h2>
          <div className="home-rail-nav">
            <SliderArrows
              label="Territoires"
              onPrev={() => scrollRow(territoiresRef.current, -1)}
              onNext={() => scrollRow(territoiresRef.current, 1)}
            />
          </div>
        </div>
        <div ref={territoiresRef} data-h-scroller="true" className="home-territoires scrollbar-hidden -mr-4 flex gap-2 overflow-x-auto">
          {TERRITOIRES.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={
                item.key
                  ? () => {
                      const key = item.key
                      if (key) go(`territoire-${key}`)
                    }
                  : undefined
              }
              className={`${typography.uiLabel} chip shrink-0 rounded-pill bg-[rgb(var(--color-surface-emphasis))] px-4 py-2`}
            >
              {item.label}
              {variant === 'b' ? (
                /* Home B en desktop : la flèche dit « on va quelque part », pas « on filtre ». */
                <span aria-hidden className="territoire-arrow">→</span>
              ) : null}
            </button>
          ))}
        </div>
      </section>

      <section className="home-viva home-gutter flex flex-col gap-6 pt-10 pb-16">
        <h2 lang="oc" className={`${typography.title} home-block-title`}>Qué de nòu ?</h2>
        <div className="home-viva-layout flex flex-col gap-6">
        <button type="button" onClick={() => onOpenGabarit('fetes')} className="hit block w-full text-left">
          <img src={vivaHero} alt="" className="home-viva-photo w-full object-cover" />
          <span className="flex flex-col gap-2 py-4">
            <span className={`${typography.cardTitle} hit-title`}>Le feu de la Saint-Jean rassemble encore les villages, d’un bout à l’autre du pays</span>
            <span className={`${typography.editorialLead} text-[rgb(var(--color-text-secondary))]`}>
              Chaque été, les mêmes gestes reviennent : le bûcher, la danse, le repas partagé. Une fête transmise sans mode d’emploi.
            </span>
            <span className={`${typography.uiCategory} pt-2 text-[rgb(var(--color-text-brand))]`}>Culture vivante</span>
          </span>
        </button>
        <div className="home-viva-list flex flex-col">
        {COMPACTS.map((item) => (
          <button
            key={item.category}
            type="button"
            onClick={
              item.href
                ? () => onPath(item.href!)
                : item.espace
                  ? () => onOpenGabarit(item.espace!)
                  : undefined
            }
            className="home-compact hit flex w-full items-start gap-3 border-t border-border py-6 text-left last:pb-0"
          >
            <img src={item.image} alt="" className="home-viva-thumb" />
            <span className="min-w-0 flex-1">
              <span className={`${typography.cardTitleCompact} hit-title article-list-title`}>{item.title}</span>
              <span className={`${typography.uiCategory} mt-1 block text-[rgb(var(--color-text-brand))]`}>{item.category}</span>
            </span>
          </button>
        ))}
        </div>
        </div>
      </section>

      <section className="home-collections bg-collections text-[rgb(var(--color-background-warm))]">
        <div className="home-gutter home-collections-grid">
          <div className="home-collections-copy">
            <div className="flex flex-col gap-4 pt-0">
              <span className="grid size-10 place-items-center bg-[rgb(var(--color-action-hover))]">
                <IconCollections className="h-6 w-auto text-text" />
              </span>
              <h2 className={`${typography.title} home-block-title`}>Collections !</h2>
            </div>
            <p className={`${typography.editorialLead} mt-2`}>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.
            </p>
          </div>
          <div className="home-mosaic relative mt-6">
          <MosaicTrack columns={MOSAIC} variant="short" />
          <MosaicTrack columns={MOSAIC_WIDE} variant="wide" />
          <div className="home-mosaic-fade absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t from-black to-transparent pb-12">
            <ActionButton onClick={() => go('collections')}>Explorer</ActionButton>
          </div>
          </div>
        </div>
      </section>

      <SiteFooter go={go} />
    </div>
  )
}
