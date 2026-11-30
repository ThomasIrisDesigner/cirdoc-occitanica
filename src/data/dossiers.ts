import col2 from '@/assets/home/col-2.png'
import col3 from '@/assets/home/col-3.png'
import col4 from '@/assets/home/col-4.png'
import larzacHero from '@/assets/home/col-1.png'
import type { EditorialArticleContent } from '@/data/editorialArticle'
import type { EspaceKey } from '@/lib/prototypeRoutes'

/**
 * Un dossier tient plusieurs articles dans l'ordre.
 * La page du dossier est le sommaire. Chaque partie reste un article.
 */

export type DossierPart = {
  image: string
  article: EditorialArticleContent
}

export type Dossier = {
  slug: string
  espace: EspaceKey
  title: string
  author: string
  chapo: string
  heroSrc: string
  parts: DossierPart[]
}

const AUTHOR = 'CIRDOC, Institut occitan de cultura'

function part(
  slug: string,
  title: string,
  chapo: string,
  image: string,
  paragraphs: string[],
): DossierPart {
  return {
    image,
    article: {
      espace: 'histoires',
      slug,
      kicker: 'Article',
      kickerColorVar: '--color-text-brand',
      title,
      chapo,
      author: AUTHOR,
      meta: '',
      heroSrc: image,
      heroCaption: '',
      heroCredit: 'CIRDOC',
      blocks: paragraphs.map((text) => ({ type: 'paragraph' as const, text })),
      suggestions: [],
      tags: [],
    },
  }
}

export const LARZAC_DOSSIER: Dossier = {
  slug: 'lutte-du-larzac',
  espace: 'histoires',
  title: 'Sur le Larzac, dix années d’une lutte racontée par celles et ceux qui l’ont tenue',
  author: AUTHOR,
  chapo:
    'Trois articles pour suivre la mobilisation des paysans du causse, du projet d’extension du camp militaire jusqu’aux documents conservés par le CIRDOC.',
  heroSrc: larzacHero,
  parts: [
    part(
      'le-projet-de-camp',
      'Le projet d’extension du camp',
      'En 1971, l’agrandissement du camp militaire menace une centaine d’exploitations.',
      col2,
      [
        'En 1971, le projet d’agrandir le camp militaire du Larzac menace une centaine d’exploitations du causse. Les terres visées sont celles de familles paysannes installées sur le plateau.',
        'Le projet est présenté comme une décision déjà prise. Sur place, il est reçu comme une mise en cause du droit de rester.',
      ],
    ),
    part(
      'dix-annees-de-mobilisation',
      'Dix années de mobilisation',
      'Les paysans s’organisent, et le mouvement occitan prend part à la lutte.',
      col3,
      [
        'Les paysans s’organisent. Des comités de soutien se créent dans toute la France, et le mouvement occitan prend part à la mobilisation.',
        'Dix années de rassemblements, de marches et de refus. Le projet est abandonné en 1981.',
      ],
    ),
    part(
      'les-traces-conservees',
      'Les traces imprimées de la lutte',
      'Affiches, tracts, photographies et articles de presse réunis par le CIRDOC.',
      col4,
      [
        'La collection conserve les traces imprimées et photographiques de cette décennie : affiches de rassemblement, tracts, clichés de manifestations et articles de presse.',
      ],
    ),
  ],
}

const DOSSIERS = [LARZAC_DOSSIER]

export function dossierPath(slug: string) {
  return `/dossiers/${slug}`
}

export function getDossier(slug: string): Dossier | undefined {
  return DOSSIERS.find((dossier) => dossier.slug === slug)
}

export function articleSeries(espace: string, slug: string) {
  const membership = findDossierPart(espace, slug)
  if (!membership) return undefined
  const { dossier, index } = membership
  const previous = dossier.parts[index - 1]
  const next = dossier.parts[index + 1]
  const partPath = (part: DossierPart) => `/espaces/${part.article.espace}/${part.article.slug}`
  return {
    title: dossier.title,
    to: dossierPath(dossier.slug),
    index: index + 1,
    total: dossier.parts.length,
    previous: previous ? { title: previous.article.title, to: partPath(previous) } : undefined,
    next: next ? { title: next.article.title, to: partPath(next) } : undefined,
  }
}

export function findDossierPart(espace: string, slug: string): { dossier: Dossier; index: number } | undefined {
  for (const dossier of DOSSIERS) {
    const index = dossier.parts.findIndex((part) => part.article.espace === espace && part.article.slug === slug)
    if (index >= 0) return { dossier, index }
  }
  return undefined
}
