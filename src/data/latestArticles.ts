import uneA from '@/assets/home/une-a.png'
import uneB from '@/assets/home/une-b.png'
import uneC from '@/assets/home/une-c.png'
import uneD from '@/assets/home/une-d.png'
import introCadre from '@/assets/home/intro-cadre.jpg'
import introFigures from '@/assets/home/intro-figures.jpg'
import introHistoires from '@/assets/home/intro-histoires.jpg'
import introLitterature from '@/assets/home/intro-litterature.jpg'
import introMusiques from '@/assets/home/intro-musiques.jpg'
import { gabaritPath } from '@/data/editorialArticle'
import type { ArticleHit } from '@/data/articleSearch'

export const LATEST_ARTICLES_PATH = '/derniers-articles'

/** Une page en demande cinquante articles. La suite s'ajoute sur la même page. */
export const LATEST_BATCH = 50

type Space = { label: string; image: string; href: string; tags: string[] }

/** Les tags de chaque espace, dans l’ordre de ses pastilles. */
const musiques: Space = {
  label: 'Musiques',
  image: introMusiques,
  href: gabaritPath('musique'),
  tags: ['Nova cançon', 'Œuvres musicales', 'Chansons actuelles', 'Organologie / Lutherie', 'Collectages'],
}
const vivante: Space = {
  label: 'Culture vivante',
  image: uneB,
  href: gabaritPath('fetes'),
  tags: ['Fêtes', 'Carnaval', 'Sports & jeux', 'Gastronomie', 'Savoir-faire', 'Danses', 'Chants'],
}
const figures: Space = {
  label: "Figures d'oc",
  image: introFigures,
  href: gabaritPath('portraits'),
  tags: ['Félibrige', 'Littérature et poésie', 'Chanson et musique', 'Théâtre', 'Arts visuels', 'Presse et médias'],
}
const litterature: Space = {
  label: 'Littérature',
  image: introLitterature,
  href: gabaritPath('langue'),
  tags: ['Poésie', 'Théâtre', 'Linguistique', 'Troubadours', 'Renaissance d’oc', 'Contes & fables'],
}
const histoires: Space = {
  label: 'Histoires de…',
  image: introHistoires,
  href: gabaritPath('histoires'),
  tags: ['Histoire des idées', 'Politique et société', 'Événements', 'Lieux'],
}
const cadre: Space = {
  label: 'Plein cadre',
  image: introCadre,
  href: gabaritPath('cadre'),
  tags: ['Photographie', 'Arts plastiques', 'Cinéma', 'Affiches et éphémères', "Films d'archives"],
}

function hit(space: Space, title: string, tag: string, href = space.href, image = space.image): ArticleHit {
  return { title, author: 'CIRDOC', space: space.label, tag, image, href }
}

/** Les articles d’une liste reçoivent tour à tour les tags de leur espace. */
function pool(space: Space, titles: string[]) {
  return titles.map((title, index) => hit(space, title, space.tags[index % space.tags.length]))
}

const FEATURED: ArticleHit[] = [
  hit(histoires, 'Dix années de mobilisation', 'Événements', '/espaces/histoires/dix-annees-de-mobilisation'),
  hit(histoires, 'Le projet d’extension du camp', 'Politique et société', '/espaces/histoires/le-projet-de-camp'),
  hit(histoires, 'Les traces imprimées de la lutte', 'Événements', '/espaces/histoires/les-traces-conservees'),
  hit(
    vivante,
    'Le feu de la Saint-Jean rassemble encore les villages, d’un bout à l’autre du pays',
    'Fêtes',
    gabaritPath('fetes'),
    uneA,
  ),
  hit(
    litterature,
    'Les troubadours et la fin’amor, une poésie d’amour et de guerre qui voyage encore',
    'Troubadours',
  ),
  hit(
    figures,
    'Bernard Lubat, une vie de musicien entre l’improvisation, la scène et la transmission',
    'Chanson et musique',
  ),
  hit(
    musiques,
    'La boha des Landes, une cornemuse que l’on fait encore sonner de village en village',
    'Organologie / Lutherie',
    '/espaces/musique/boha',
  ),
  hit(cadre, 'Le carnaval de Limoux saisi en images : les bandes, les costumes, tout un hiver', 'Photographie'),
  hit(musiques, 'Les rondeaux gascons', 'Collectages', gabaritPath('musique'), uneC),
  hit(vivante, 'Danses et instruments', 'Danses'),
  hit(vivante, 'Célébrer au fil des saisons', 'Fêtes', gabaritPath('fetes'), uneA),
  hit(vivante, 'Les gestes qui se transmettent', 'Savoir-faire', gabaritPath('fetes'), uneD),
  hit(figures, 'Alain Cadeillan', 'Chanson et musique'),
]

const POOLS: ArticleHit[][] = [
  pool(vivante, [
    'La course landaise, un spectacle qui se joue encore dans les arènes des villages',
    'Les joutes de Sète, un combat de rivière transmis de barque en barque',
    'La bodega, chanter assis autour d’une table après le repas',
    'Le carnaval biarnés et la chasse à l’ours',
    'Les fêtes votives du Gers, le temps d’un week-end de village',
    'La transhumance en Barèges, quand les troupeaux reprennent la montagne',
    'Les quilles de neuf, un jeu de place publique',
    'La soule gasconne, une partie qui engage tout le village',
    'Les herbes cueillies la veille de la Saint-Jean',
    'Le marché au gras de Samatan et les gestes qui l’entourent',
    'La rouelle, un pain que l’on cuit pour la fête',
    'Les sonnailles, reconnaître un troupeau au son',
    'La lessive au lavoir, un rendez-vous qui a disparu',
    'Les ostals, ces maisons qui portent un nom',
    'Le pèlerinage de la Saint-Roch dans les vallées',
    'La cuisine du mounjetado, un plat de fête ariégeois',
    'Les bandes à pied, danser sans scène ni programme',
    'Le brassage dans les brasseries de village',
    'Les jeux des fêtes votives',
    'La vendange à la main dans le Minervois',
    'Les chants de labour repris lors des veillées',
    'Le tournoi des villages du Lauragais',
    'La confection des costumes de fête, d’une génération à l’autre',
  ]),
  pool(litterature, [
    'Max Rouquette, une œuvre écrite au rythme du pays',
    'Bernard Manciet et le grand poème des Landes',
    'Les contes recueillis au fil des veillées',
    'Félix Arnaudin, une vie à noter ce qui se disait',
    'La renaissance d’oc et les revues du début du siècle',
    'Les prix littéraires qui font circuler les livres d’aujourd’hui',
    'Le théâtre en occitan, des tréteaux aux places',
    'Une grammaire pour celles et ceux qui apprennent',
    'Les fables réécrites pour les écoles',
    'Joan Bodon, romans d’un pays qui s’en va',
    'La chanson écrite, quand le poème devient air',
    'Les manuscrits des troubadours conservés loin d’ici',
    'Traduire un roman contemporain vers l’occitan',
    'Les almanachs, une lecture de l’année',
    'Le conte de l’ours et ses variantes pyrénéennes',
    'Une maison d’édition qui ne publie qu’en langue d’oc',
    'Les dictionnaires, du provençal au gascon',
    'L’écriture des femmes dans les revues d’oc',
    'Lire à voix haute, une pratique qui revient',
    'Les chroniques publiées dans la presse régionale',
    'Un recueil de nouvelles du pays toulousain',
    'La langue des enfants dans les calandretas',
    'Les correspondances des écrivains félibréens',
  ]),
  pool(figures, [
    'Marcelle Delpastre, poète et paysanne du Limousin',
    'Simin Palay, du dictionnaire à la grammaire',
    'René Nelli et l’étude des cathares',
    'Déodat de Séverac, composer depuis la campagne',
    'Louisa Paulin, une institutrice devenue poète',
    'Robert Lafont, une vie entre langue et engagement',
    'Mans de Breish, chanter les luttes du Sud',
    'Claude Marti, de la chanson à la scène',
    'Rosina de Pèira et les voix du Comminges',
    'Joan de Nadau, les Pyrénées en chansons',
    'Pierre Bec, décrire la langue pour la transmettre',
    'Frédéric Mistral et le Félibrige',
    'Joseph d’Arbaud, écrire la Camargue',
    'André Minvielle, la voix comme instrument',
    'Eric Fraj, un auteur entre deux langues',
    'Léon Cordes, poète des Cévennes',
    'Valère Bernard, peindre et écrire en provençal',
    'Une collectrice de chants en Couserans',
    'Un imprimeur de Béziers au service des revues',
    'Un maître d’école calandreta à Pau',
    'Une éditrice qui publie les voix nouvelles',
    'Un archiviste du CIRDOC et les fonds oraux',
    'Une conteuse qui reprend les veillées',
  ]),
  pool(musiques, [
    'Le galoubet-tambourin, une paire qui fait danser la Provence',
    'L’accordéon diatonique dans les bals d’aujourd’hui',
    'Les cantèras, trois voix et rien d’autre',
    'La craba, une cornemuse du Couserans',
    'Collecter un chant avant qu’il ne se taise',
    'La graile, hautbois du Rouergue',
    'Une école de musique traditionnelle à Toulouse',
    'Les polyphonies béarnaises autour de la table',
    'La flûte à trois trous et son tambourin',
    'Le rondeau, une danse qui tourne encore',
    'Des violoneux dans les Landes',
    'Le chant de la passion transmis dans une vallée',
    'Une fanfare en tournée d’été',
    'Le tambourin à cordes',
    'Apprendre la boha aujourd’hui',
    'Les noëls chantés à la messe de minuit',
    'Un atelier de lutherie pour les cornemuses',
    'La musique des fêtes votives',
    'Danser la courante en Béarn',
    'Les enregistrements de terrain des années 1970',
    'Un bal sur la place du village',
    'Le répertoire des montagnards du Comminges',
    'Chanter en chœur sans partition',
  ]),
  pool(histoires, [
    'La guerre des Demoiselles en Ariège',
    '1907, la révolte des vignerons du Midi',
    'Les calandretas, une école qui commence dans une cuisine',
    'La création du CIRDOC et des fonds qu’il rassemble',
    'Les mines de Carmaux et le pays autour',
    'Le canal du Midi et les gens qui l’ont creusé',
    'Une grève de vendangeurs dans l’Aude',
    'Le Félibrige, une société littéraire devenue institution',
    'Les réfugiés espagnols dans les villages du Sud',
    'La radio en occitan, des ondes locales aux podcasts',
    'Un maquis dans les Cévennes',
    'Les crues et la mémoire qu’elles laissent',
    'Fonder une revue militante dans les années 1960',
    'Le pastoralisme face aux projets de l’État',
    'Une coopérative viticole née d’un conflit',
    'Les femmes dans les luttes paysannes',
    'L’enseignement de la langue, une loi après l’autre',
    'Le chemin de fer des Causses',
    'Une usine textile des vallées et sa fermeture',
    'Les archives orales d’un village de l’Aveyron',
    '1968 dans les lycées du Midi',
    'Les foires anciennes et le commerce des bêtes',
    'Un syndicat paysan né sur le causse',
  ]),
  pool(cadre, [
    'Le portrait d’un berger avant la montée',
    'Une noce photographiée en Bigorre',
    'Les affiches des fêtes de Béziers',
    'Un carnaval saisi sur plaque de verre',
    'La vigne en hiver, une série',
    'Les visages du marché de Samatan',
    'Un reportage sur la transhumance',
    'Les costumes de la Saint-Jean',
    'Photographier un bal du samedi',
    'Les façades peintes des villages gersois',
    'Une famille posant devant l’ostal',
    'Le travail du liège dans les Albères',
    'Les gradins d’une arène landaise',
    'Un atelier de potier au tournage',
    'La neige sur un village de haute vallée',
    'Les mains d’une dentellière',
    'Une procession vue de la rue',
    'Le fleuve en crue, images d’archives',
    'Des enfants devant l’école communale',
    'Le four banal, le jour de la cuisson',
    'Une troupe en répétition',
    'Le portrait d’un félibre',
    'Une place de village un matin de fête',
  ]),
]

function interleave(columns: ArticleHit[][]) {
  const length = Math.max(...columns.map((column) => column.length))
  const rows: ArticleHit[] = []
  for (let index = 0; index < length; index += 1) {
    for (const column of columns) {
      const item = column[index]
      if (item) rows.push(item)
    }
  }
  return rows
}

/** Du plus récent au plus ancien. Cent cinquante articles, pour voir la suite s'ajouter. */
export const LATEST_ARTICLES: ArticleHit[] = [...FEATURED, ...interleave(POOLS)].slice(0, 150)
