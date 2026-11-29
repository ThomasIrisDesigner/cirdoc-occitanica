import col1 from '@/assets/home/col-1.png'
import col2 from '@/assets/home/col-2.png'
import col3 from '@/assets/home/col-3.png'
import col4 from '@/assets/home/col-4.png'
import col5 from '@/assets/home/col-5.png'
import col6 from '@/assets/home/col-6.png'
import col7 from '@/assets/home/col-7.png'
import col8 from '@/assets/home/col-8.png'
import col9 from '@/assets/home/col-9.png'
import introCadre from '@/assets/home/intro-cadre.jpg'
import introFigures from '@/assets/home/intro-figures.jpg'
import introHistoires from '@/assets/home/intro-histoires.jpg'
import introLitterature from '@/assets/home/intro-litterature.jpg'
import introMusiques from '@/assets/home/intro-musiques.jpg'
import uneA from '@/assets/home/une-a.png'
import uneB from '@/assets/home/une-b.png'
import uneC from '@/assets/home/une-c.png'
import uneD from '@/assets/home/une-d.png'
import vivaA from '@/assets/home/viva-a.png'
import vivaB from '@/assets/home/viva-b.png'
import vivaC from '@/assets/home/viva-c.png'

/** Visuels de remplissage. Les rails éditoriaux n’ont que trois cartes : on complète pour occuper la ligne. */
export const RAIL_FILL_IMAGES = [
  uneA,
  uneB,
  uneC,
  uneD,
  vivaA,
  vivaB,
  vivaC,
  introCadre,
  introFigures,
  introHistoires,
  introLitterature,
  introMusiques,
  col1,
  col2,
  col3,
  col4,
  col5,
  col6,
  col7,
  col8,
  col9,
]

export const RAIL_FILL_TITLES = [
  'Lorem ipsum dolor sit amet',
  'Consectetur adipiscing elit sed',
  'Eiusmod tempor incididunt ut labore',
  'Ut enim ad minim veniam quis',
  'Duis aute irure dolor reprehenderit',
  'Excepteur sint occaecat cupidatat',
]

const RAIL_LENGTH = 6

export function padRailCards<T extends { title: string; tag: string }>(
  cards: T[],
  offset = 0,
): Array<T & { image: string }> {
  const out: Array<T & { image: string }> = cards.map((card, index) => ({
    ...card,
    image: RAIL_FILL_IMAGES[(offset + index) % RAIL_FILL_IMAGES.length],
  }))
  let cursor = cards.length
  let titleIndex = 0
  while (out.length < RAIL_LENGTH && titleIndex < RAIL_FILL_TITLES.length * 2) {
    const title = RAIL_FILL_TITLES[titleIndex % RAIL_FILL_TITLES.length]
    titleIndex += 1
    if (out.some((card) => card.title === title)) continue
    out.push({
      ...cards[0],
      title,
      tag: cards[0]?.tag ?? '',
      image: RAIL_FILL_IMAGES[(offset + cursor) % RAIL_FILL_IMAGES.length],
    })
    cursor += 1
  }
  return out
}
