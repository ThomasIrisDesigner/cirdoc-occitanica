import * as React from 'react'
import { ChevronDown, Download, ExternalLink, FileCode, LayoutTemplate, Network, Ruler, SwatchBook, Wrench } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { revueHref } from '@/lib/revueLink'
import { cn } from '@/lib/utils'

/** Pages de l'application qui appartiennent au menu : le bouton reste allumé dessus. */
const MENU_ROUTES = ['/design-system', '/integration', '/sitemap']

const itemClass =
  'flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-xs text-surface/85 transition-colors hover:bg-surface/10 hover:text-surface focus-visible:bg-surface/10 focus-visible:text-surface focus-visible:outline-none'

/**
 * Entrée « Intégration » de la barre du prototype : tout ce qu'il faut à l'intégrateur,
 * au même endroit. Menu à ouverture (bouton + liste de liens), fermé par Échap,
 * par un clic ailleurs ou par le choix d'un lien.
 */
export function IntegrationMenu({ mobileView }: { mobileView: boolean }) {
  const { pathname } = useLocation()
  const [open, setOpen] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const listId = React.useId()
  const active = MENU_ROUTES.includes(pathname)

  React.useEffect(() => {
    setOpen(false)
  }, [pathname])

  React.useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  function openRevue(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    // Page statique, hors du routeur : on y va par une vraie navigation.
    window.location.assign(revueHref(pathname, mobileView ? 390 : window.innerWidth))
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'inline-flex h-8 items-center gap-2 rounded-md bg-surface/10 px-3 text-xs text-surface/80 transition-colors hover:bg-surface/15 hover:text-surface',
          (active || open) && 'bg-secondary text-surface'
        )}
      >
        <Wrench className="h-4 w-4" aria-hidden />
        Intégration
        <ChevronDown className={cn('h-3 w-3 transition-transform', open && 'rotate-180')} aria-hidden />
      </button>

      {open ? (
        <div
          id={listId}
          className="absolute right-0 top-full mt-1 w-72 rounded-lg border border-surface/10 bg-primary p-1 shadow-lg"
        >
          <ul className="flex flex-col">
            <li>
              <a href="/revue/" onClick={openRevue} className={itemClass}>
                <Ruler className="h-4 w-4 shrink-0" aria-hidden />
                <span className="flex flex-col">
                  Mesures de cette page
                  <span className="text-surface/55">Marges et écarts, aux 6 largeurs</span>
                </span>
              </a>
            </li>
            <li>
              <Link to="/integration" className={itemClass} aria-current={pathname === '/integration' ? 'page' : undefined}>
                <LayoutTemplate className="h-4 w-4 shrink-0" aria-hidden />
                <span className="flex flex-col">
                  Consignes d’intégration
                  <span className="text-surface/55">Paliers, polices, classes par page</span>
                </span>
              </Link>
            </li>
            <li>
              <Link to="/design-system" className={itemClass} aria-current={pathname === '/design-system' ? 'page' : undefined}>
                <SwatchBook className="h-4 w-4 shrink-0" aria-hidden />
                Design system
              </Link>
            </li>
            <li>
              <Link to="/sitemap" className={itemClass} aria-current={pathname === '/sitemap' ? 'page' : undefined}>
                <Network className="h-4 w-4 shrink-0" aria-hidden />
                Arborescence du site
              </Link>
            </li>
          </ul>
          <div className="my-1 h-px bg-surface/10" aria-hidden />
          <ul className="flex flex-col">
            <li>
              <a href="/integration/occitanica.css" target="_blank" rel="noopener" className={itemClass}>
                <FileCode className="h-4 w-4 shrink-0" aria-hidden />
                Feuille CSS
                <ExternalLink className="ml-auto h-3 w-3 text-surface/55" aria-hidden />
                <span className="sr-only">, nouvel onglet</span>
              </a>
            </li>
            <li>
              <a href="/integration/specimen.html" target="_blank" rel="noopener" className={itemClass}>
                <FileCode className="h-4 w-4 shrink-0" aria-hidden />
                Spécimen de la feuille
                <ExternalLink className="ml-auto h-3 w-3 text-surface/55" aria-hidden />
                <span className="sr-only">, nouvel onglet</span>
              </a>
            </li>
            <li>
              <a href="/integration/occitanica.zip" download className={itemClass}>
                <Download className="h-4 w-4 shrink-0" aria-hidden />
                Dossier complet (zip)
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </div>
  )
}
