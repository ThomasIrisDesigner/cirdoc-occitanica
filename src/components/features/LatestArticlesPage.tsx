import { useId, useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

import { Pagination, readPage } from '@/components/features/Pagination'
import { SearchField } from '@/components/features/SearchPanel'
import { SiteFooter, SiteHeader } from '@/components/features/HomeView'
import { LATEST_ARTICLES, LATEST_ARTICLES_PATH, PAGE_SIZE } from '@/data/latestArticles'
import type { Screen } from '@/lib/prototypeRoutes'
import { typography } from '@/styles/typography'

const focusRing = 'focus-ring'

export function LatestArticlesPage({ go }: { go: (screen: Screen) => void }) {
  const titleId = useId()
  const navigate = useNavigate()
  const [value, setValue] = useState('')
  const [params] = useSearchParams()
  const pageCount = Math.ceil(LATEST_ARTICLES.length / PAGE_SIZE)
  const page = readPage(params.get('page'), pageCount)
  const shown = LATEST_ARTICLES.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const rootRef = useRef<HTMLDivElement>(null)

  /** Chaque page de la liste s'ouvre par le haut. */
  useLayoutEffect(() => {
    const scroller = rootRef.current?.closest<HTMLElement>('[data-page-scroll]')
    if (scroller) scroller.scrollTop = 0
    window.scrollTo(0, 0)
  }, [page])

  return (
    <div ref={rootRef} className="article-results bg-surface text-text">
      <div className="article-results-body">
      <SiteHeader go={go} onLogo={() => go('home')} />

      <header className="article-results-band on-sand bg-[rgb(var(--color-surface-emphasis))]">
        <div className="article-results-sheet flex flex-col gap-6 py-6">
          <p id={titleId} className="sr-only">
            Recherche d’articles
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              const term = value.trim()
              navigate(term ? `/recherche?q=${encodeURIComponent(term)}` : '/derniers-articles')
            }}
          >
            <SearchField
              id={`${titleId}-field`}
              labelledBy={titleId}
              placeholder="Que recherchez-vous ?"
              value={value}
              onChange={setValue}
              submitLabel="Lancer la recherche"
            />
          </form>
          <h1 className={typography.resultTitle}>Derniers articles</h1>
        </div>
      </header>

      <div className="article-results-sheet">
        <ul className="article-results-list">
          {shown.map((item) => (
            <li key={item.title} className="border-t border-[rgb(var(--color-border))] first:border-t-0">
              <Link to={item.href} className={`hit flex items-start gap-3 py-6 ${focusRing}`}>
                <img src={item.image} alt="" className="home-viva-thumb" />
                <span className="min-w-0 flex-1">
                  <span className={`${typography.cardTitleCompact} hit-title article-list-title`}>{item.title}</span>
                  <span className={`${typography.uiCategory} mt-1 block text-[rgb(var(--color-text-brand))]`}>
                    {item.space}
                    <span aria-hidden="true" className="mx-1.5 text-[rgb(var(--color-text-secondary))]">
                      ·
                    </span>
                    <span className="sr-only">, </span>
                    {item.tag}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Pagination
          page={page}
          count={pageCount}
          href={(n) => (n === 1 ? LATEST_ARTICLES_PATH : `${LATEST_ARTICLES_PATH}?page=${n}`)}
        />
      </div>

      <div className="article-results-fill" />
      </div>
      <SiteFooter go={go} />
    </div>
  )
}
