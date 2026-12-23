import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'

import { IconMenu, IconSearch } from '@/components/features/HomeIcons'
import { LanguagePair } from '@/components/features/LanguagePair'
import { Logo } from '@/components/features/Logo'
import { useOverlayLock } from '@/components/features/useOverlayLock'
import { COLLECTIONS_FIELD_ID, GALLICA_ADVANCED, gallicaResultsUrl } from '@/lib/gallica'
import { typography } from '@/styles/typography'

const RESOURCES = [
  {
    name: 'La Maleta',
    description: 'Ressources pédagogiques',
    href: 'https://maleta.occitanica.eu/',
  },
  {
    name: 'Campus',
    description: 'Formations en ligne',
    href: 'https://www.occitanica.eu/campus',
  },
  {
    name: 'IEO',
    description: "Institut d'estudis occitans",
    href: 'https://ieo-oc.org/',
  },
  {
    name: 'Lo Congrès',
    description: 'Dictionnaire occitan',
    href: 'https://www.locongres.org/',
  },
  {
    name: 'Revirada',
    description: 'Traduction en ligne',
    href: 'https://revirada.eu/',
  },
  {
    name: "L'Agenda",
    description: 'Rendez-vous culturels',
    href: 'https://www.occitanica.eu/',
  },
] as const

export function SearchField({
  id,
  labelledBy,
  placeholder,
  value,
  onChange,
  submitLabel,
  inputRef,
}: {
  id: string
  labelledBy: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  submitLabel: string
  inputRef?: RefObject<HTMLInputElement | null>
}) {
  return (
    <div className="flex h-12 items-center overflow-hidden rounded-pill border border-border bg-surface text-text focus-within:border-[rgb(var(--color-focus))] focus-within:text-[rgb(var(--color-focus))]">
      <input
        ref={inputRef}
        id={id}
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        aria-labelledby={labelledBy}
        onChange={(event) => onChange(event.target.value)}
        className="min-w-0 flex-1 bg-transparent pl-4 type-field text-text outline-none placeholder:text-[rgb(var(--color-text-secondary))]"
      />
      <button type="submit" aria-label={submitLabel} className="grid h-full w-12 shrink-0 place-items-center">
        <IconSearch className="size-[var(--size-icon-search)]" />
      </button>
    </div>
  )
}

function ExternalMark() {
  return (
    <span aria-hidden className="text-[rgb(var(--color-text-brand))]">
      ↗
    </span>
  )
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 16 16" className="size-4 text-[rgb(var(--color-action))]" fill="none" aria-hidden>
      <path d="M2.5 8H13.5M9.5 4L13.5 8L9.5 12" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function usePageWide() {
  const [wide, setWide] = useState(() => {
    const page = document.querySelector('.page-canvas')
    return (page?.clientWidth ?? 0) >= 768
  })

  useEffect(() => {
    const page = document.querySelector('.page-canvas')
    if (!page) return
    const update = () => setWide(page.clientWidth >= 768)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(page)
    return () => observer.disconnect()
  }, [])

  return wide
}

export function SearchPanel({
  open,
  onClose,
  onMenu,
}: {
  open: boolean
  onClose: () => void
  onMenu: () => void
}) {
  const titleId = useId()
  const articlesTitleId = useId()
  const collectionsTitleId = useId()
  const resourcesTitleId = useId()
  const collectionsRef = useRef<HTMLInputElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const [articles, setArticles] = useState('')
  const [collections, setCollections] = useState('')
  const [pageRoot, setPageRoot] = useState<HTMLElement | null>(null)
  const [sheetTop, setSheetTop] = useState(0)
  const wide = usePageWide()
  const { dialogRef, root, fixed } = useOverlayLock(open && !wide, onClose)

  useEffect(() => {
    if (!open || pathname !== '/recherche') return
    setArticles(new URLSearchParams(search).get('q') ?? '')
  }, [open, pathname, search])

  useEffect(() => {
    if (!open || !wide) return
    setPageRoot(document.querySelector<HTMLElement>('[data-overlay-root="page"]'))
  }, [open, wide])

  useLayoutEffect(() => {
    if (!open || !wide) return
    const header = document.querySelector('.page-canvas header')
    const parent = header?.parentElement
    const locked: HTMLElement[] = []
    if (parent) {
      for (const child of parent.children) {
        if (!(child instanceof HTMLElement)) continue
        if (child === header || child.contains(header)) continue
        if (child.hasAttribute('inert')) continue
        child.setAttribute('inert', '')
        locked.push(child)
      }
    }

    // Le défilement est bloqué sans déplacer la page : la barre compacte reste en haut, le volet se pose dessous.
    const html = document.documentElement
    const previousOverflow = html.style.overflow
    html.style.overflow = 'hidden'

    const bar = document.querySelector('header .header-bar')
    if (bar) setSheetTop(bar.getBoundingClientRect().bottom)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      for (const el of locked) el.removeAttribute('inert')
      html.style.overflow = previousOverflow
      setSheetTop(0)
    }
  }, [open, wide])

  const submitArticles = (event: FormEvent) => {
    event.preventDefault()
    const term = articles.trim()
    onClose()
    navigate(term ? `/recherche?q=${encodeURIComponent(term)}` : '/derniers-articles')
  }

  const submitCollections = (event: FormEvent) => {
    event.preventDefault()
    const term = collections.trim()
    if (!term) {
      collectionsRef.current?.focus()
      return
    }
    window.open(gallicaResultsUrl(term), '_blank', 'noopener,noreferrer')
  }

  /** Une seule barre Gallica par page : sur Collections, un lien ferme le panneau et mène au champ de la page. */
  const fieldOnPage = pathname === '/collections'
  const goToPageField = () => {
    onClose()
    // Après la fermeture : la page n'est plus verrouillée et peut recevoir le curseur.
    window.setTimeout(() => {
      window.scrollTo(0, 0)
      document.getElementById(COLLECTIONS_FIELD_ID)?.focus()
    }, 0)
  }

  if (!open) return null

  const articleFields = (
    <SearchField
      id={`${titleId}-articles`}
      labelledBy={articlesTitleId}
      placeholder="Que recherchez-vous ?"
      value={articles}
      onChange={setArticles}
      submitLabel="Lancer la recherche"
    />
  )

  const collectionFields = (
    <SearchField
      id={`${titleId}-collections`}
      labelledBy={collectionsTitleId}
      placeholder={'17\u00a0857 ressources numérisées'}
      value={collections}
      onChange={setCollections}
      submitLabel="Rechercher dans Gallica"
      inputRef={collectionsRef}
    />
  )

  if (wide) {
    if (!pageRoot || sheetTop <= 0) return null
    return createPortal(
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="search-screen"
      >
        <div className="search-screen-sheet" style={{ top: sheetTop }}>
        <div className="search-screen-frame home-gutter">
          <div className="search-screen-column">
          <h1 id={titleId} className="sr-only">
            Recherche
          </h1>
          <section className="search-screen-block">
            <h2 id={articlesTitleId} className={typography.heading}>
              Rechercher un article
            </h2>
            <form className="mt-4" onSubmit={submitArticles}>
              {articleFields}
            </form>
            <div className="search-screen-action">
              <button
                type="button"
                onClick={() => {
                  onClose()
                  navigate('/derniers-articles')
                }}
                className="hit inline-flex min-h-8 items-center gap-2 self-start focus-ring"
              >
                <span className={`${typography.footerTitle} hit-title`}>Voir les derniers articles</span>
                <ArrowRight />
              </button>
            </div>
          </section>
          <section className="search-screen-block">
            <h2 id={collectionsTitleId} className={typography.heading}>
              Rechercher dans nos collections
            </h2>
            {fieldOnPage ? (
              <div className="search-screen-action">
                <button
                  type="button"
                  onClick={goToPageField}
                  className="hit inline-flex min-h-8 items-center gap-2 self-start focus-ring"
                >
                  <span className={`${typography.footerTitle} hit-title`}>Nos documents numérisés sur Gallica</span>
                  <ArrowRight />
                </button>
              </div>
            ) : (
              <>
            <form className="mt-4" onSubmit={submitCollections}>
              {collectionFields}
            </form>
            <div className="search-screen-action">
              <a
                href={GALLICA_ADVANCED}
                target="_blank"
                rel="noopener noreferrer"
                className="hit inline-flex min-h-8 items-center gap-2 self-start focus-ring"
              >
                <span className={`${typography.footerTitle} hit-title`}>Recherche avancée</span>
                <ExternalMark />
                <span className="sr-only">, nouvel onglet</span>
              </a>
            </div>
              </>
            )}
          </section>
          <section className="search-screen-block" aria-labelledby={resourcesTitleId}>
            <h2 id={resourcesTitleId} className={typography.heading}>
              Nos autres ressources
            </h2>
            <ul className="search-screen-resource-list">
              {RESOURCES.map((resource) => (
                <li key={resource.name}>
                  <a
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="search-resource-link hit flex min-h-8 flex-col items-start py-2 focus-ring"
                  >
                    <span className="flex items-center gap-2">
                      <span className={`${typography.footerTitle} hit-title`}>{resource.name}</span>
                      <ExternalMark />
                    </span>
                    <span className={`${typography.editorialSecondary} text-[rgb(var(--color-text-secondary))]`}>
                      {resource.description}
                    </span>
                    <span className="sr-only">, nouvel onglet</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
          </div>
        </div>
        </div>
      </div>,
      pageRoot,
    )
  }

  if (!root) return null

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      className={`${fixed ? 'fixed inset-0 h-dvh w-full' : 'absolute inset-0'} z-40 flex flex-col overflow-hidden bg-[rgb(var(--color-background-warm))] text-text outline-none`}
    >
      <h1 id={titleId} className="sr-only">
        Recherche
      </h1>
      <div className="flex shrink-0 items-center justify-between px-4 py-3">
        <button type="button" onClick={onClose} aria-label="Fermer la recherche" className="text-left">
          <Logo />
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la recherche"
            className="chip-icon grid size-12 place-items-center rounded-pill border border-[rgb(var(--color-action))]"
          >
            <svg viewBox="0 0 16 16" className="size-[var(--size-icon-22)]" fill="none" aria-hidden>
              <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Ouvrir le menu"
            aria-haspopup="dialog"
            onClick={onMenu}
            className="chip-icon grid size-12 place-items-center rounded-pill border border-border"
          >
            <IconMenu className="h-[var(--size-icon-18)] w-auto" />
          </button>
          <LanguagePair />
        </div>
      </div>

      <div className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-none px-6 pb-8">
        <section className="flex flex-col py-6">
          <h2 id={articlesTitleId} className={typography.heading}>
            Rechercher un article
          </h2>
          <form className="mt-4" onSubmit={submitArticles}>
            <SearchField
              id={`${titleId}-articles`}
              labelledBy={articlesTitleId}
              placeholder="Que recherchez-vous ?"
              value={articles}
              onChange={setArticles}
              submitLabel="Lancer la recherche"
            />
          </form>
          <button
            type="button"
            onClick={() => {
              onClose()
              navigate('/derniers-articles')
            }}
            className="hit mt-2 inline-flex min-h-11 items-center gap-2 self-start focus-ring"
          >
            <span className={`${typography.footerTitle} hit-title`}>Voir les derniers articles</span>
            <ArrowRight />
          </button>
        </section>

        <div className="h-px bg-[rgb(var(--color-border))]" />

        <section className="flex flex-col py-6">
          <h2 id={collectionsTitleId} className={typography.heading}>
            Rechercher dans nos collections
          </h2>
          {fieldOnPage ? (
            <button
              type="button"
              onClick={goToPageField}
              className="hit mt-2 inline-flex min-h-11 items-center gap-2 self-start focus-ring"
            >
              <span className={`${typography.footerTitle} hit-title`}>Nos documents numérisés sur Gallica</span>
              <ArrowRight />
            </button>
          ) : (
            <>
          <form
            className="mt-4"
            onSubmit={(event) => {
              event.preventDefault()
              const term = collections.trim()
              if (!term) {
                collectionsRef.current?.focus()
                return
              }
              window.open(gallicaResultsUrl(term), '_blank', 'noopener,noreferrer')
            }}
          >
            <SearchField
              id={`${titleId}-collections`}
              labelledBy={collectionsTitleId}
              placeholder={"17\u00a0857 ressources numérisées"}
              value={collections}
              onChange={setCollections}
              submitLabel="Rechercher dans Gallica"
              inputRef={collectionsRef}
            />
          </form>
          <a
            href={GALLICA_ADVANCED}
            target="_blank"
            rel="noopener noreferrer"
            className="hit mt-2 inline-flex min-h-11 items-center gap-2 self-start focus-ring"
          >
            <span className={`${typography.footerTitle} hit-title`}>Recherche avancée</span>
            <ExternalMark />
            <span className="sr-only">, nouvel onglet</span>
          </a>
            </>
          )}
        </section>

        <div className="h-px bg-[rgb(var(--color-border))]" />

        <section className="flex flex-col gap-2 pt-6">
          <h2 className={typography.heading}>Nos autres ressources</h2>
          <ul>
            {RESOURCES.map((resource) => (
              <li key={resource.name} className="border-b border-[rgb(var(--color-border))] last:border-b-0">
                <a
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="search-resource-link hit flex min-h-11 flex-col justify-center py-3 focus-ring"
                >
                  <span className="flex items-center gap-2">
                    <span className={`${typography.footerTitle} hit-title`}>{resource.name}</span>
                    <ExternalMark />
                  </span>
                  <span className={`${typography.editorialSecondary} text-[rgb(var(--color-text-secondary))]`}>
                    {resource.description}
                  </span>
                  <span className="sr-only">, nouvel onglet</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>,
    fixed ? document.body : root,
  )
}
