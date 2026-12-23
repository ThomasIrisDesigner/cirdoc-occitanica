export const GALLICA_ADVANCED = 'https://gallica.bnf.fr/html/und/recherche-avancee'

export function gallicaResultsUrl(term: string) {
  const safe = term.replace(/"/g, '')
  const params = new URLSearchParams({
    operation: 'searchRetrieve',
    exactSearch: 'false',
    collapsing: 'true',
    version: '1.2',
    query: `(gallica all "${safe}")`,
    keywords: safe,
  })
  return `https://gallica.bnf.fr/services/engine/search/sru?${params}`
}

/** Champ de recherche de la page Collections, la seule barre Gallica de cette page. */
export const COLLECTIONS_FIELD_ID = 'recherche-collections'
