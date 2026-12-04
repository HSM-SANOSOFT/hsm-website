export interface Section { heading?: string; text?: string; images?: Array<{ src: string; alt: string }>; links?: Array<{ text: string; href: string }> }
export interface Page { path: string; title: string; description?: string; sections: Section[]; images?: Array<{ src: string; alt: string }>; links?: Array<{ text: string; href: string }>; kind?: 'page' | 'post'; iframe?: string }

export function normalizePath(path: string): string {
  const clean = '/' + path.split('/').filter(Boolean).join('/')
  return clean === '/' ? clean : clean + '/'
}
