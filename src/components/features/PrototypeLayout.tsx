import * as React from 'react'
import { Monitor, Network, QrCode, Ruler, Smartphone, SwatchBook } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { PROJECT_DISPLAY_NAME, PROJECT_TYPE } from '@/config/project'
import { revueHref } from '@/lib/revueLink'
import { cn } from '@/lib/utils'
import { useMediaQuery } from '@/lib/useMediaQuery'

type ViewMode = 'mobile' | 'desktop'

const HEADER_HEIGHT = 32
const MOBILE_MOCKUP_W = 390
const MOBILE_MOCKUP_H = 844
const MOBILE_PADDING = 32
const VIEW_MODE_STORAGE_KEY = 'proto-view-mode'
const CHROME_STORAGE_KEY = 'proto-chrome'

type PrototypeChrome = {
  visible: boolean
  toggle: () => void
}

const PrototypeChromeContext = React.createContext<PrototypeChrome | null>(null)

export function usePrototypeChrome() {
  return React.useContext(PrototypeChromeContext)
}

function readStoredChrome(): boolean {
  try {
    return sessionStorage.getItem(CHROME_STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

const LOGO_CLICKS = { n: 0, timer: 0 }

/** Trois clics rapprochés sur le logo affichent ou masquent la barre du prototype. */
export function notePrototypeLogoClick(toggle?: () => void) {
  LOGO_CLICKS.n += 1
  window.clearTimeout(LOGO_CLICKS.timer)
  if (LOGO_CLICKS.n >= 3) {
    LOGO_CLICKS.n = 0
    toggle?.()
    return
  }
  LOGO_CLICKS.timer = window.setTimeout(() => {
    LOGO_CLICKS.n = 0
  }, 1000)
}

function readStoredMode(): ViewMode | null {
  try {
    const v = sessionStorage.getItem(VIEW_MODE_STORAGE_KEY)
    return v === 'mobile' || v === 'desktop' ? v : null
  } catch {
    return null
  }
}

export function PrototypeLayout({
  children,
  alwaysDesktop = false,
}: {
  children: React.ReactNode
  alwaysDesktop?: boolean
}) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const [mode, setMode] = React.useState<ViewMode>(() => {
    const stored = readStoredMode()
    if (stored) return stored
    return PROJECT_TYPE === 'mobile' ? 'mobile' : 'desktop'
  })
  const [chromeOn, setChromeOn] = React.useState(readStoredChrome)
  const [mobileScale, setMobileScale] = React.useState(1)

  const allowSwitch = PROJECT_TYPE === 'responsive'
  const effectiveMode: ViewMode = alwaysDesktop
    ? 'desktop'
    : isDesktop
      ? allowSwitch
        ? chromeOn
          ? mode
          : 'desktop'
        : PROJECT_TYPE === 'desktop'
          ? 'desktop'
          : 'mobile'
      : 'desktop'

  const sitemapActive = pathname === '/sitemap'
  const designSystemActive = pathname === '/design-system'
  const phoneActive = pathname === '/telephone'
  const onPrototype = !sitemapActive && !designSystemActive && !phoneActive
  const mobileActive = onPrototype && effectiveMode === 'mobile'
  // Consultation sur téléphone : prototype plein écran, pas le mockup desktop
  const isRealMobileView = !isDesktop && effectiveMode === 'desktop'
  const barVisible = chromeOn && !isRealMobileView

  function toggleChrome() {
    setChromeOn((current) => {
      const next = !current
      try {
        sessionStorage.setItem(CHROME_STORAGE_KEY, next ? 'on' : 'off')
      } catch {
        // ignore
      }
      return next
    })
  }

  function selectView(next: ViewMode) {
    setMode(next)
    try {
      sessionStorage.setItem(VIEW_MODE_STORAGE_KEY, next)
    } catch {
      // ignore
    }
    if (!onPrototype) {
      navigate('/')
    }
  }

  React.useEffect(() => {
    function recomputeScale() {
      const topBar = barVisible ? HEADER_HEIGHT : 0
      const scale = Math.min(
        (window.innerHeight - topBar - MOBILE_PADDING * 2) /
          MOBILE_MOCKUP_H,
        (window.innerWidth - MOBILE_PADDING) / MOBILE_MOCKUP_W,
        1
      )
      setMobileScale(Number.isFinite(scale) ? Math.max(scale, 0) : 1)
    }

    recomputeScale()
    window.addEventListener('resize', recomputeScale)
    return () => window.removeEventListener('resize', recomputeScale)
  }, [barVisible])

  // Drag souris vertical sur le mockup mobile (simule le swipe)
  const mobileScrollRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    mobileScrollRef.current?.scrollTo({ top: 0 })
    window.scrollTo({ top: 0 })
  }, [pathname])
  const dragDownRef = React.useRef(false)
  const dragStartYRef = React.useRef(0)
  const dragStartScrollRef = React.useRef(0)
  const dragMovedRef = React.useRef(false)

  return (
    <PrototypeChromeContext.Provider value={{ visible: barVisible, toggle: toggleChrome }}>
    <div className={cn('min-h-dvh', isRealMobileView ? 'bg-background text-text' : 'bg-primary text-surface')}>
      {barVisible ? (
      <div className="fixed inset-x-0 top-0 z-50 h-8 border-b border-surface/10 bg-primary text-surface">
        <div className="mx-auto flex h-8 w-full max-w-7xl items-center justify-between px-4">
          <div className="flex min-w-0 items-center gap-2">
            <Link to="/" className="truncate text-xs text-surface/70">
              Thomas Iris. Designer — {PROJECT_DISPLAY_NAME}
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {isDesktop && (
              <div className="flex items-center gap-2">
                <Link
                  to="/design-system"
                  aria-label="Design system"
                  className={cn(
                    'inline-flex h-8 w-8 items-center justify-center rounded-md bg-surface/10 text-surface/80 transition-colors hover:bg-surface/15 hover:text-surface',
                    designSystemActive && 'bg-secondary text-surface'
                  )}
                >
                  <SwatchBook className="h-4 w-4" />
                </Link>
                <Link
                  to="/telephone"
                  aria-label="Consulter sur téléphone"
                  className={cn(
                    'inline-flex h-8 w-8 items-center justify-center rounded-md bg-surface/10 text-surface/80 transition-colors hover:bg-surface/15 hover:text-surface',
                    phoneActive && 'bg-secondary text-surface'
                  )}
                >
                  <QrCode className="h-4 w-4" />
                </Link>
                <Link
                  to="/sitemap"
                  aria-label="Arborescence du site"
                  className={cn(
                    'inline-flex h-8 w-8 items-center justify-center rounded-md bg-surface/10 text-surface/80 transition-colors hover:bg-surface/15 hover:text-surface',
                    sitemapActive && 'bg-secondary text-surface'
                  )}
                >
                  <Network className="h-4 w-4" />
                </Link>
                {/* Outil de revue : la page en cours, marges et écarts mesurés. Page statique, hors du routeur. */}
                <a
                  href="/revue/"
                  onClick={(event) => {
                    event.preventDefault()
                    window.location.assign(revueHref(pathname, effectiveMode === 'mobile' ? 390 : window.innerWidth))
                  }}
                  aria-label="Mesures : marges et écarts de cette page"
                  title="Mesures : marges et écarts de cette page"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-surface/10 text-surface/80 transition-colors hover:bg-surface/15 hover:text-surface"
                >
                  <Ruler className="h-4 w-4" />
                </a>
                {allowSwitch && (
                  <button
                    type="button"
                    aria-label="Vue élargie"
                    onClick={() => selectView('desktop')}
                    className={cn(
                      'inline-flex h-8 w-8 items-center justify-center rounded-md bg-surface/10 text-surface/80 transition-colors hover:bg-surface/15 hover:text-surface',
                      mode === 'desktop' && 'bg-secondary text-surface'
                    )}
                  >
                    <Monitor className="h-4 w-4" />
                  </button>
                )}
                {allowSwitch && (
                  <button
                    type="button"
                    aria-label="Vue mobile"
                    onClick={() => selectView('mobile')}
                    className={cn(
                      'inline-flex h-8 w-8 items-center justify-center rounded-md bg-surface/10 text-surface/80 transition-colors hover:bg-surface/15 hover:text-surface',
                      mobileActive && 'bg-secondary text-surface'
                    )}
                  >
                    <Smartphone className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      ) : null}

      <div className={barVisible ? 'pt-8' : undefined}>
        {effectiveMode === 'mobile' ? (
          <div className={cn('mx-auto flex w-full items-center justify-center px-4 py-8', barVisible ? 'h-[calc(100dvh-32px)]' : 'h-dvh')}>
            <div
              style={{
                width: MOBILE_MOCKUP_W * mobileScale,
                height: MOBILE_MOCKUP_H * mobileScale,
              }}
              className="flex-none"
            >
              <div
                className="origin-top"
                style={{
                  width: MOBILE_MOCKUP_W,
                  height: MOBILE_MOCKUP_H,
                  transformOrigin: 'top center',
                  transform: `scale(${mobileScale})`,
                }}
              >
                <div data-overlay-root="phone" className="relative h-[844px] w-[390px] overflow-hidden rounded-[40px] bg-surface">
                  <div
                    ref={mobileScrollRef}
                    data-page-scroll=""
                    className="scrollbar-hidden h-full w-full overflow-y-auto md:cursor-grab"
                    onPointerDown={(e) => {
                      if (e.pointerType !== 'mouse' || e.button !== 0) return
                      const target = e.target as HTMLElement | null
                      if (target && typeof target.closest === 'function') {
                        if (target.closest('[data-h-scroller]')) return
                      }
                      const el = mobileScrollRef.current
                      if (!el) return
                      dragDownRef.current = true
                      dragMovedRef.current = false
                      dragStartYRef.current = e.clientY
                      dragStartScrollRef.current = el.scrollTop
                    }}
                    onPointerMove={(e) => {
                      if (!dragDownRef.current) return
                      if (e.pointerType !== 'mouse') return
                      const el = mobileScrollRef.current
                      if (!el) return
                      const dy = e.clientY - dragStartYRef.current
                      if (Math.abs(dy) > 5) dragMovedRef.current = true
                      if (dragMovedRef.current) {
                        el.scrollTop = dragStartScrollRef.current - dy
                      }
                    }}
                    onPointerUp={() => { dragDownRef.current = false }}
                    onPointerLeave={() => { dragDownRef.current = false }}
                    onPointerCancel={() => { dragDownRef.current = false }}
                    onClickCapture={(e) => {
                      if (dragMovedRef.current) {
                        e.stopPropagation()
                        e.preventDefault()
                        dragMovedRef.current = false
                      }
                    }}
                    onDragStart={(e) => e.preventDefault()}
                  >
                    <div className="page-canvas">{children}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            data-overlay-root="page"
            className={cn(
              'relative bg-background text-text',
              barVisible ? 'min-h-[calc(100dvh-32px)]' : 'min-h-dvh'
            )}
          >
            <div className="page-canvas">{children}</div>
          </div>
        )}
      </div>
    </div>
    </PrototypeChromeContext.Provider>
  )
}

