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
        <header className="flex flex-col gap-4 bg-[rgb(var(--color-surface-emphasis))] p-6">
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
          <p className={`${typography.uiCaption} text-[rgb(var(--color-text-secondary))]`}>
            {authorLine(dossier.author)}
          </p>
        </header>

        <figure className="bg-[rgb(var(--color-background-warm))]">
          <div className="h-[220px] overflow-hidden bg-[rgb(var(--color-text))]">
            <img src={dossier.heroSrc} alt="" className="size-full object-cover" />
          </div>
        </figure>

        <div className="px-6 pb-6 pt-10">
          <p className={typography.editorialIntro}>{dossier.chapo}</p>
        </div>

        <div className="home-viva-list px-6 pb-10">
          {dossier.parts.map((part, index) => (
            <button
              key={part.article.slug}
              type="button"
              onClick={() => onPath(`/espaces/${part.article.espace}/${part.article.slug}`)}
              className={`home-compact hit flex w-full items-start gap-3 border-t border-border py-6 text-left last:pb-0 ${focusRing}`}
            >
              <img src={part.image} alt="" className="home-viva-thumb size-20 shrink-0 object-cover" />
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className={`${typography.uiCategory} text-[rgb(var(--color-text-brand))]`}>
                  Partie {index + 1}
                </span>
                <span className={`${typography.cardTitleCompact} hit-title line-clamp-2`}>{part.article.title}</span>
              </span>
            </button>
          ))}
        </div>
      </article>

      <SiteFooter go={onNavigate} />
    </div>
  )
}
