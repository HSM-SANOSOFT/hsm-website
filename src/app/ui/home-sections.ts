import { Component, input } from '@angular/core'
import type { ContentBlock } from '../domain/page'

@Component({
  selector: 'app-excellence',
  styleUrl: './home-sections.css',
  template: `<section class="excellence"><p class="eyebrow">Especialidades & servicios</p><div class="excellence-title"><img [src]="iso()" alt="Certificado ISO" /><h2>{{ title() }}</h2><img [src]="aimis()" alt="Certificación AIMIS Latin America" /></div><div class="specialty-grid">@for (card of specialties(); track card.name) { <a class="specialty-card" [href]="card.href"><img [src]="card.icon" alt="" /><span>{{ card.name }}</span><small>MÁS INFORMACIÓN</small></a> }</div></section>`,
})
export class Excellence { readonly title = input.required<string>(); readonly iso = input.required<string>(); readonly aimis = input.required<string>(); readonly specialties = input.required<Array<{ name: string; href: string; icon: string }>>() }

export function homeExcellence(layout: ContentBlock[]) {
  const section = layout[4]
  const badges = section?.children?.[1]?.children ?? []
  return {
    title: badges[1]?.children?.[0]?.text?.replace(/\s+/g, ' ').trim() ?? '',
    iso: badges[0]?.children?.[0]?.images?.[0]?.src ?? '',
    aimis: badges[2]?.children?.[0]?.images?.[0]?.src ?? '',
    specialties: (section?.children?.[2]?.children ?? []).map((card, index) => ({ name: card.text?.split('\n')[0] ?? '', href: card.links?.[0]?.href ?? '/servicios/', icon: `/icons/${['cirugia', 'cirugia-bariatrica', 'maternidad', 'radiologia', 'neurocirugia', 'gastroenterologia', 'urologia', 'ortopedia'][index]}.svg` })),
  }
}
