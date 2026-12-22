import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import { IconChevron } from '@/components/features/HomeIcons'
import { typography } from '@/styles/typography'

/** La page demandée dans l'adresse (?page=2), ramenée entre 1 et la dernière. */
export function readPage(value: string | null, count: number) {
  const page = Number.parseInt(value ?? '1', 10)
  return Math.min(Math.max(Number.isFinite(page) ? page : 1, 1), Math.max(count, 1))
}

/** Articles par page dans une liste filtrée : un multiple de 2 et de 3, pour des rangées complètes. */
export const TAG_PAGE_SIZE = 48

/** Titre de l'onglet d'une page filtrée : « Culture vivante – Fêtes ». Sans filtre, il ne change pas. */
export function useFilteredTitle(title: string, filtre: string | null) {
  useEffect(() => {
    if (!filtre) return
    const previous = document.title
    document.title = `${title} – ${filtre} | ${previous}`
    return () => {
      document.title = previous
    }
  }, [title, filtre])
}

/**
 * Première, dernière, page en cours et ses voisines. « null » marque une coupure (…).
 * Une coupure ne remplace jamais une seule page : on affiche alors son numéro.
 */
function pageItems(page: number, count: number): Array<number | null> {
  const items: Array<number | null> = []
  let last = 0
  for (let n = 1; n <= count; n += 1) {
    if (n !== 1 && n !== count && Math.abs(n - page) > 1) continue
    if (n - last === 2) items.push(n - 1)
    else if (n - last > 2) items.push(null)
    items.push(n)
    last = n
  }
  return items
}

/** Pagination des listes : rien à afficher quand tout tient sur une page. */
export function Pagination({
  page,
  count,
  href,
}: {
  page: number
  count: number
  href: (page: number) => string
}) {
  if (count <= 1) return null
  const disc = `${typography.cardTitleCompact} chip grid size-10 place-items-center rounded-pill focus-ring`

  return (
    <nav aria-label="Pagination" className="pager border-t border-[rgb(var(--color-border))] pt-8">
      <ul className="pager-list">
        {page > 1 ? (
          <li className="pager-prev">
            <Link to={href(page - 1)} rel="prev" className={`pager-step ${typography.uiLabel} hit focus-ring`}>
              <IconChevron direction="left" className="size-6" />
              <span className="hit-title">Précédent</span>
            </Link>
          </li>
        ) : null}
        <li className={`pager-status ${typography.uiLabel}`}>
          Page {page} sur {count}
        </li>
        {pageItems(page, count).map((item, index) =>
          item === null ? (
            <li key={`gap-${index}`} aria-hidden="true" className="pager-num pager-gap">
              …
            </li>
          ) : (
            <li key={item} className="pager-num">
              <Link
                to={href(item)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? 'page' : undefined}
                className={disc}
              >
                {item}
              </Link>
            </li>
          ),
        )}
        {page < count ? (
          <li className="pager-next">
            <Link to={href(page + 1)} rel="next" className={`pager-step ${typography.uiLabel} hit focus-ring`}>
              <span className="hit-title">Suivant</span>
              <IconChevron direction="right" className="size-6" />
            </Link>
          </li>
        ) : null}
      </ul>
    </nav>
  )
}
