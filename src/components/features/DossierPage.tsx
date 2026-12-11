import { SiteFooter, SiteHeader } from '@/components/features/HomeView'
import type { Dossier } from '@/data/dossiers'
import type { EspaceKey, Screen } from '@/lib/prototypeRoutes'
import { typography } from '@/styles/typography'

const focusRing = 'focus-ring'

const SPACE_LABEL: Partial<Record<EspaceKey, string>> = {
  histoires: 'Histoires de…',
}

function authorLine(author: string) {
  const comma = author.indexOf(',')
  if (comma < 0) return `Par ${author}`
  return `Par ${author.slice(0, comma).trim()} — ${author.slice(comma + 1).trim()}`
}

/**
 * Sommaire d'un dossier.
 * L'ouverture est celle d'un article. La liste des parties est celle de l'accueil.
 */
export function DossierPage({
  dossier,
  onNavigate,
  onPath,
}: {
  dossier: Dossier
  onNavigate: (screen: Screen) => void
  onPath: (path: string) => void
}) {
  return (
    <div className="bg-surface text-text">
      <SiteHeader go={onNavigate} onLogo={() => onNavigate('home')} tone="sand" />

      <article>
        <header className="page-intro-ground on-sand bg-[rgb(var(--color-surface-emphasis))]">
          <div className="article-sheet py-6">
            <div className="article-opener flex flex-col gap-4">
              <nav aria-label="Fil d'Ariane">
                <button
                  type="button"
                  onClick={() => onPath(`/espaces/${dossier.espace}`)}
                  className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))] ${focusRing}`}
                >
                  {SPACE_LABEL[dossier.espace] ?? 'Accueil'}
                </button>
              </nav>
              <h1 className={typography.articleTitle}>{dossier.title}</h1>
              <p className={`${typography.uiCaption} text-text`}>{authorLine(dossier.author)}</p>
            </div>
          </div>
        </header>

        <figure className="article-hero">
          <div className="article-hero-frame relative bg-[rgb(var(--color-text))]">
            <img src={dossier.heroSrc} alt="" className="size-full object-cover" />
          </div>
        </figure>

        <div className="article-sheet flex flex-col gap-10 py-10">
          <p className={`${typography.editorialIntro} article-measure`}>{dossier.chapo}</p>

          <div className="home-viva-list article-measure">
          {dossier.parts.map((part, index) => (
            <button
              key={part.article.slug}
              type="button"
              onClick={() => onPath(`/espaces/${part.article.espace}/${part.article.slug}`)}
              className={`home-compact hit flex w-full items-start gap-3 border-t border-border py-6 text-left last:pb-0 ${focusRing}`}
            >
              <img src={part.image} alt="" className="home-viva-thumb" />
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))]`}>
                  Partie {index + 1}
                </span>
                <span className={`${typography.cardTitleCompact} hit-title article-list-title`}>{part.article.title}</span>
              </span>
            </button>
          ))}
          </div>
        </div>
      </article>

      <SiteFooter go={onNavigate} />
    </div>
  )
}
