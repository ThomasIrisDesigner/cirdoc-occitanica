import { useEffect, useId, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import { Pagination, readPage } from '@/components/features/Pagination'
import { SearchField } from '@/components/features/SearchPanel'
import { SiteFooter, SiteHeader } from '@/components/features/HomeView'
import { articleCountLabel, searchArticles } from '@/data/articleSearch'
import { PAGE_SIZE } from '@/data/latestArticles'
import type { Screen } from '@/lib/prototypeRoutes'
import { typography } from '@/styles/typography'

const focusRing =
  'focus-ring'

const resultTitle = typography.resultTitle

export function ArticleSearchPage({
  query,
  onSearch,
  go,
}: {
  query: string
  onSearch: (query: string) => void
  go: (screen: Screen) => void
}) {
  const titleId = useId()
  const [value, setValue] = useState(query)
  const term = query.trim()
  const results = searchArticles(term)
  const [params] = useSearchParams()
  const pageCount = Math.ceil(results.length / PAGE_SIZE)
  const page = readPage(params.get('page'), pageCount)
  const shown = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  useEffect(() => {
    setValue(query)
  }, [query])

  return (
    <div className="article-results bg-surface text-text">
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
            onSearch(value.trim())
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

        {term && results.length > 0 ? (
          <h1 className={resultTitle}>{articleCountLabel(results.length)}</h1>
        ) : null}

        {!term ? (
          <h1 className={typography.reading}>Saisissez un mot pour chercher un article.</h1>
        ) : null}

        {term && results.length === 0 ? (
          <h1 className={resultTitle}>{articleCountLabel(0)}</h1>
        ) : null}
        </div>
      </header>

      {results.length > 0 ? (
        <div className="article-results-sheet">
        <ul className="article-results-list">
          {shown.map((item) => (
            <li key={item.href + item.title} className="border-t border-[rgb(var(--color-border))] first:border-t-0">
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
          href={(n) => `/recherche?q=${encodeURIComponent(term)}${n === 1 ? '' : `&page=${n}`}`}
        />
        </div>
      ) : null}

      <div className="article-results-fill" />
      </div>
      <SiteFooter go={go} />
    </div>
  )
}
