export interface Section { heading?: string; text?: string; images?: Array<{ src: string; alt: string }>; links?: Array<{ text: string; href: string }> }
export interface LegacyNode { tag: string; attrs: Record<string, string>; children: Array<LegacyNode | string> }
export interface ContentBlock { type: string; text?: string; images?: Array<{ src: string; alt: string }>; links?: Array<{ href: string; text: string }>; children?: ContentBlock[]; background?: string; minHeight?: string; paddingTop?: string; paddingBottom?: string; iframe?: string; items?: Array<{ question: string; answer: string }>; promotions?: Array<{ text: string; image: { src: string; alt: string } }> }
export interface Page { path: string; title: string; description?: string; sections: Section[]; layout?: ContentBlock[]; legacy?: LegacyNode; styles?: string[]; images?: Array<{ src: string; alt: string }>; links?: Array<{ text: string; href: string }>; kind?: 'page' | 'post'; iframe?: string }

export function normalizePath(path: string): string {
  const clean = '/' + path.split('/').filter(Boolean).join('/')
  return clean === '/' ? clean : clean + '/'
}
