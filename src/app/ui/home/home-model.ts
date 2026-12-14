import type { ContentBlock } from '../../domain/page'

export interface HomeModel {
  specialties: { name: string; href: string }[]
  stories: { heading: string; text: string; moreHref: string; cards: { title: string; image: string }[] }
  news: { title: string; date: string; href: string; image: string }[]
}

const months: Record<string, string> = { January: 'enero', February: 'febrero', March: 'marzo', April: 'abril', May: 'mayo', June: 'junio', July: 'julio', August: 'agosto', September: 'septiembre', October: 'octubre', November: 'noviembre', December: 'diciembre' }

export function homeModel(layout: ContentBlock[]): HomeModel {
  const story = layout[6]?.children?.[0]?.children?.[0]?.children ?? []
  const storyRows = layout[6]?.children?.[1]?.children ?? []
  const post = layout[8]?.children?.[1]
  return {
    specialties: (layout[4]?.children?.[2]?.children ?? []).map(card => ({
      name: card.text?.split('\n')[0] ?? '',
      // The source misspells this slug, while the published destination uses "cirugia".
      href: card.links?.[0]?.href === '/servicios/cirguia-bariatrica/' ? '/servicios/cirugia-bariatrica/' : card.links?.[0]?.href ?? '/servicios/',
    })),
    stories: {
      heading: story[1]?.text ?? '',
      text: story[2]?.text ?? '',
      moreHref: story[3]?.links?.[0]?.href ?? '/noticia/',
      cards: storyRows.flatMap(row => (row.children ?? []).filter(card => card.children?.[1]?.text).map(card => ({ title: card.children![1].text!, image: card.background ?? '' }))),
    },
    news: (post?.links ?? []).slice(0, 3).map((link, index) => {
      const [heading = '', rawDate = ''] = link.text.trim().split(/\n/)
      return {
        title: heading.trim().toLocaleLowerCase('es').replace(/^./, letter => letter.toLocaleUpperCase('es')).replace(/\.$/, ''),
        date: rawDate.trim().replace(/\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\b/g, month => months[month]),
        href: link.href,
        image: post?.images?.[index]?.src ?? '',
      }
    }),
  }
}
