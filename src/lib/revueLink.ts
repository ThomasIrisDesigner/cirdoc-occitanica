/** Lien vers l'outil de revue (/revue/) : la page en cours, à la largeur la plus proche. */

const REVUE_WIDTHS = [390, 768, 1024, 1280, 1440, 1920] as const

/** Adresse du prototype → identifiant de page dans l'outil de revue. */
const REVUE_PAGES: Record<string, string> = {
  '/': 'home',
  '/collections': 'collections',
  '/collections/lutte-du-larzac': 'collection-larzac',
  '/articles/presentation-des-collections': 'article-presentation',
  '/recherche': 'recherche',
  '/derniers-articles': 'derniers-articles',
  '/mentions-legales': 'mentions-legales',
  '/partenaires': 'partenaires',
  '/espaces/musique/boha': 'article-boha',
  '/espaces/langue/titre-de-l-article': 'article-specimen',
  '/dossiers/lutte-du-larzac': 'dossier-larzac',
}

function revuePage(pathname: string): string {
  const exact = REVUE_PAGES[pathname]
  if (exact) return exact
  const espace = pathname.match(/^\/espaces\/([^/]+)$/)
  if (espace) return `espace-${espace[1]}`
  const territoire = pathname.match(/^\/territoires\/([^/]+)$/)
  if (territoire) return `territoire-${territoire[1]}`
  // Un autre article : le gabarit en tient lieu.
  if (/^\/espaces\/[^/]+\/[^/]+$/.test(pathname)) return 'article-specimen'
  return 'home'
}

function revueWidth(viewportWidth: number): number {
  let width: number = REVUE_WIDTHS[0]
  for (const w of REVUE_WIDTHS) if (viewportWidth >= w) width = w
  return width
}

export function revueHref(pathname: string, viewportWidth: number): string {
  return `/revue/#${revueWidth(viewportWidth)}-${revuePage(pathname)}`
}
