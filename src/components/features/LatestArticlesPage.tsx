import { useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { SearchField } from '@/components/features/SearchPanel'
import { SiteFooter, SiteHeader } from '@/components/features/HomeView'
import { LATEST_ARTICLES, LATEST_BATCH } from '@/data/latestArticles'
import type { Screen } from '@/lib/prototypeRoutes'
import { typography } from '@/styles/typography'

const focusRing = 'focus-ring'

export function LatestArticlesPage({ go }: { go: (screen: Screen) => void }) {
  const titleId = useId()
  const navigate = useNavigate()
  const [value, setValue] = useState('')
  const [visible, setVisible] = useState(LATEST_BATCH)
  const shown = LATEST_ARTICLES.slice(0, visible)
  const hasOlder = visible < LATEST_ARTICLES.length

  return (
    <div className="bg-surface text-text">
      <SiteHeader go={go} onLogo={() => go('home')} />

      <header className="flex flex-col gap-6 bg-[rgb(var(--color-surface-emphasis))] p-6">
        <p id={titleId} className="sr-only">
          Recherche d’articles
        </p>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            const term = value.trim()
            if (!term) return
            navigate(`/recherche?q=${encodeURIComponent(term)}`)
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
      </header>

      <ul className="px-6">
        {shown.map((item) => (
          <li key={item.title} className="border-t border-[rgb(var(--color-border))] first:border-t-0">
            <Link to={item.href} className={`hit flex items-start gap-3 py-6 ${focusRing}`}>
              <img src={item.image} alt="" className="size-20 shrink-0 object-cover" />
              <span className="min-w-0 flex-1">
                <span className={`${typography.cardTitleCompact} hit-title block`}>{item.title}</span>
                <span className={`${typography.uiCategory} mt-1 block text-[rgb(var(--color-text-brand))]`}>
                  {item.space}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {hasOlder ? (
        <div className="px-6">
          <button
            type="button"
            onClick={() => setVisible((count) => Math.min(count + LATEST_BATCH, LATEST_ARTICLES.length))}
            className={`hit flex w-full items-center border-t border-[rgb(var(--color-border))] py-6 text-left ${focusRing}`}
          >
            <span className={`${typography.cardTitleCompact} hit-title`}>Articles plus anciens</span>
          </button>
        </div>
      ) : null}

      <SiteFooter go={go} />
    </div>
  )
}
