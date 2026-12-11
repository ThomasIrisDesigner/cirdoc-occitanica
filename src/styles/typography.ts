export const typography = {
  projectKicker: 'text-xs tracking-widest text-text/70 uppercase',
  pageTitle: 'text-2xl font-semibold tracking-tight text-text',
  pageSubtitle: 'text-sm text-text/70',
  footer: 'text-xs text-text/50',

  /**
   * Gabarit article — échelle Yroise.
   * H1 32px semibold · chapô 19px · intertitre H2 24px bold · corps serif 19px.
   */
  editorialKicker:
    'font-ui text-xs font-bold uppercase tracking-[3px] leading-[1.4]',
  editorialTitle:
    'font-ui text-[2rem] font-semibold leading-[1.2] tracking-[0.1px] text-[rgb(var(--occ-dark))]',
  editorialChapo:
    'font-ui text-[1.1875rem] font-normal leading-[1.4] tracking-[0.1px] text-[rgb(var(--occ-dark))]',
  editorialByline:
    'font-ui text-xs font-normal uppercase tracking-[2px] leading-[1.5] text-[rgb(var(--occ-dark))]',
  editorialMeta:
    'font-ui text-xs font-normal uppercase tracking-[2px] leading-[1.5] text-[rgb(var(--occ-gray))]',
  editorialHeading:
    'font-ui text-2xl font-bold leading-[1.5] tracking-[0.5px] text-[rgb(var(--occ-dark))]',
  editorialBody:
    'font-editorial text-[1.1875rem] font-normal leading-[1.6] text-[rgb(var(--occ-dark))]',
  editorialQuote:
    'font-editorial text-xl font-semibold italic leading-[1.6] text-[rgb(var(--occ-dark))]',
  editorialCaption:
    'font-ui text-sm font-normal leading-[1.5] tracking-[0.1px] text-[rgb(var(--occ-gray))]',
  editorialCredit:
    'font-ui text-xs font-normal uppercase tracking-[2px] leading-[1.5] text-[rgb(var(--occ-dark))]',
  editorialLabel:
    'font-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[rgb(var(--occ-gray))]',
  editorialTag:
    'font-ui text-xs font-semibold uppercase tracking-[0.08em] text-[rgb(var(--occ-dark))]',
  editorialStack: 'flex flex-col gap-6',

  /**
   * DA mobile. L'interligne 1.2 des titres 40 et 34 px fige l'interligne auto de Figma
   * (le titre Boha tient dans 123 px sur 3 lignes).
   * `editorialSecondary` porte le rôle prévu sous le nom editorialMeta :
   * cette clé est encore le style meta de l'article wireframe.
   */
  display: 'type-display',
  title: 'type-title',
  articleTitle: 'type-article-title',
  resultTitle: 'type-result',
  heading: 'type-heading',
  menuItem: 'type-menu-item',
  menuItemQuiet: 'type-menu-item-quiet',
  cardTitle: 'type-card-title',
  cardTitleCompact: 'type-card-title-compact',
  tileTitle: 'type-tile-title',
  reading: 'type-reading',
  editorialIntro: 'type-editorial-intro',
  pullQuote: 'type-pull-quote',
  editorialQuoteMark: 'type-editorial-quote-mark',
  editorialLead: 'type-editorial-lead',
  editorialSecondary: 'type-editorial-secondary',
  uiAction: 'type-ui-action',
  uiLabel: 'type-ui-label',
  uiCategory: 'type-ui-category',
  uiCaption: 'type-ui-caption',
  uiCredit: 'type-ui-credit',
  uiLangActive: 'type-ui-lang-active',
  uiLangInactive: 'type-ui-lang-inactive',
  uiActionSecondary: 'type-ui-action-secondary',
  footerKicker: 'type-footer-kicker',
  footerTitle: 'type-footer-title',
  footerLink: 'type-footer-link',
  footerLinkQuiet: 'type-footer-link-quiet',
  footerCredit: 'type-footer-credit',
  field: 'type-field',
} as const

export const typeScale = [
  { label: 'display', className: typography.display, sizePx: 40, weight: 800, spec: 'Bricolage Grotesque 36pt ExtraBold · 40 px (2.5rem) / 1.2 · --font-size-display', sample: 'À la Une' },
  { label: 'title', className: typography.title, sizePx: 40, weight: 700, spec: 'Bricolage Grotesque 36pt Bold · 40 px (2.5rem) / 1.2 · --font-size-title', sample: 'Cultura viva !' },
  { label: 'articleTitle', className: typography.articleTitle, sizePx: 34, weight: 700, spec: 'Bricolage Grotesque 36pt Bold · 34 px (2.125rem) / 1.2 · --font-size-article-title', sample: 'Boha, la cornemuse des Landes de Gascogne' },
  { label: 'resultTitle', className: typography.resultTitle, sizePx: 24, weight: 700, spec: 'Bricolage Grotesque 36pt Bold · 24 px (1.5rem) / 1.2 · --font-size-result', sample: '2 articles' },
  { label: 'heading', className: typography.heading, sizePx: 20, weight: 700, spec: 'Bricolage Grotesque 14pt Bold · 20 px (1.25rem) / 24', sample: 'Fêtes et célébrations' },
  { label: 'menuItem', className: typography.menuItem, sizePx: 20, weight: 500, spec: 'Bricolage Grotesque 14pt Medium · 20 px (1.25rem) / 24', sample: 'Culture vivante' },
  { label: 'menuItemQuiet', className: typography.menuItemQuiet, sizePx: 16, weight: 400, spec: 'Bricolage Grotesque 14pt Regular · 16 px (1rem) / 24', sample: 'Territoire 1' },
  { label: 'cardTitle', className: typography.cardTitle, sizePx: 18, weight: 700, spec: 'Bricolage Grotesque 14pt Bold · 18 px (1.125rem) / 28', sample: 'Célébrer les cultures vivantes' },
  { label: 'cardTitleCompact', className: typography.cardTitleCompact, sizePx: 16, weight: 600, spec: 'Bricolage Grotesque 14pt SemiBold · 16 px (1rem) / 24', sample: 'Les rondeaux gascons' },
  { label: 'tileTitle', className: typography.tileTitle, sizePx: 22, weight: 700, spec: 'Bricolage Grotesque 14pt Bold · 22 px (1.375rem) / 22 · approche 1 px', sample: 'Culture vivante' },
  { label: 'reading', className: typography.reading, sizePx: 18, weight: 400, spec: 'Source Serif 4 18pt Regular · 18 px (1.125rem) / 30', sample: 'De toutes les cornemuses du domaine français, elle est la seule de type « clarinette ».' },
  { label: 'editorialIntro', className: typography.editorialIntro, sizePx: 20, weight: 600, spec: 'Source Serif 4 18pt SemiBold · 20 px (1.25rem) / 30', sample: 'La cornemuse connue aujourd’hui sous le nom de boha.' },
  { label: 'pullQuote', className: typography.pullQuote, sizePx: 30, weight: 600, spec: 'Source Serif 4 30pt SemiBold · 30 px (1.875rem) / 34 · approche −1 %', sample: 'La boha s’en distingue par son type organologique.' },
  { label: 'editorialQuoteMark', className: typography.editorialQuoteMark, sizePx: 96, weight: 700, spec: 'Source Serif 4 30pt Bold · 96 px (6rem) / 72', sample: '“' },
  { label: 'editorialLead', className: typography.editorialLead, sizePx: 14, weight: 400, spec: 'Source Serif 4 13pt Regular · 14 px (0.875rem) / 22', sample: 'Des cultures et des histoires à découvrir.' },
  { label: 'editorialSecondary', className: typography.editorialSecondary, sizePx: 13, weight: 400, spec: 'Source Serif 4 13pt Regular · 13 px (0.8125rem) / 20', sample: 'Une sélection issue des fonds patrimoniaux.' },
  { label: 'uiAction', className: typography.uiAction, sizePx: 13, weight: 700, spec: 'Bricolage Grotesque 14pt Bold · 13 px (0.8125rem) / 16 · approche 1 px · capitales', sample: 'Découvrir' },
  { label: 'uiLabel', className: typography.uiLabel, sizePx: 12, weight: 600, spec: 'Bricolage Grotesque 14pt SemiBold · 12 px (0.75rem) / 18', sample: 'Instruments' },
  { label: 'uiCategory', className: typography.uiCategory, sizePx: 11, weight: 600, spec: 'Bricolage Grotesque 14pt SemiBold · 11 px (0.6875rem) / 16 · approche 1 px · capitales', sample: 'Culture vivante' },
  { label: 'uiCaption', className: typography.uiCaption, sizePx: 12, weight: 400, spec: 'Bricolage Grotesque 14pt Regular · 12 px (0.75rem) / 16', sample: 'Joueur de boha · Occitanica' },
  { label: 'uiCredit', className: typography.uiCredit, sizePx: 10, weight: 400, spec: 'Bricolage Grotesque 14pt Regular · 10 px', sample: 'CIRDOC — Institut occitan de cultura' },
  { label: 'uiLangActive', className: typography.uiLangActive, sizePx: 12, weight: 700, spec: 'Bricolage Grotesque 14pt Bold · 12 px (0.75rem) / 18', sample: 'FR' },
  { label: 'uiLangInactive', className: typography.uiLangInactive, sizePx: 12, weight: 500, spec: 'Bricolage Grotesque 14pt Medium · 12 px (0.75rem) / 18', sample: 'OC' },
  { label: 'footerKicker', className: typography.footerKicker, sizePx: 12, weight: 700, spec: 'Bricolage Grotesque 14pt Bold · 12 px (0.75rem) / 18 · approche 1,5 px · capitales', sample: 'Nous contacter' },
  { label: 'footerTitle', className: typography.footerTitle, sizePx: 14, weight: 600, spec: 'Bricolage Grotesque 14pt SemiBold · 14 px (0.875rem) / 20', sample: 'Médiathèque occitane' },
  { label: 'footerLink', className: typography.footerLink, sizePx: 13, weight: 400, spec: 'Bricolage Grotesque 14pt Regular · 13 px (0.8125rem) / 20', sample: 'Mentions légales et crédits' },
  { label: 'footerLinkQuiet', className: typography.footerLinkQuiet, sizePx: 12, weight: 400, spec: 'Bricolage Grotesque 14pt Regular · 12 px (0.75rem) / 20', sample: 'Contacter l’équipe' },
  { label: 'footerCredit', className: typography.footerCredit, sizePx: 12, weight: 400, spec: 'Bricolage Grotesque 14pt Regular · 12 px (0.75rem) / 20', sample: '© CIRDOC · Institut occitan de cultura' },
  { label: 'field', className: typography.field, sizePx: 16, weight: 400, spec: 'Bricolage Grotesque 14pt Regular · 16 px (1rem) / 24 · --font-size-field', sample: 'Que recherchez-vous ?' },
] as const

