import { Component, input } from '@angular/core'
import type { ContentBlock } from '../domain/page'

@Component({
  selector: 'app-home-hero',
  template: `<section class="home-hero"><div><h1>{{ heading() }}</h1><p class="hero-subtitle">{{ subtitle() }}</p><div class="hero-actions"><a href="/contactanos/">Pedir una cita</a><a href="/contactanos/">Emergencia</a></div></div></section>`,
})
export class HomeHero { readonly heading = input.required<string>(); readonly subtitle = input.required<string>() }

@Component({
  selector: 'app-quick-access',
  template: `<div class="quick-access">@for (item of items(); track item.title) { <div><h2>{{ item.title }}</h2><a class="site-cta" [href]="item.href">{{ item.action }}</a></div> }</div>`,
})
export class QuickAccess { readonly items = input.required<Array<{ title: string; href: string; action: string }>>() }

@Component({
  selector: 'app-service-tiles',
  template: `<div class="service-tiles">@for (tile of tiles(); track tile.title) { <article class="service-tile" [style.background-image]="'linear-gradient(var(--hsm-overlay-clear), var(--hsm-overlay-tile)), url(' + tile.src + ')'"><h2>{{ tile.title }}</h2><a href="/contactanos/">Más información</a></article> }</div>`,
})
export class ServiceTiles { readonly tiles = input.required<Array<{ title: string; src: string }>>() }

@Component({
  selector: 'app-excellence',
  template: `<section class="excellence"><p class="eyebrow">Especialidades & servicios</p><div class="excellence-title"><img [src]="iso()" alt="Certificado ISO" /><h2>{{ title() }}</h2><img [src]="aimis()" alt="Certificación AIMIS Latin America" /></div><div class="specialty-grid">@for (card of specialties(); track card.name) { <a class="specialty-card" [href]="card.href"><img [src]="card.icon" alt="" /><span>{{ card.name }}</span><small>MÁS INFORMACIÓN</small></a> }</div></section>`,
})
export class Excellence { readonly title = input.required<string>(); readonly iso = input.required<string>(); readonly aimis = input.required<string>(); readonly specialties = input.required<Array<{ name: string; href: string; icon: string }>>() }

export function homeTiles(layout: ContentBlock[]): Array<{ title: string; src: string }> {
  const columns = layout[3]?.children ?? []
  const ordered = [columns[0]?.children?.[0], columns[1]?.children?.[0], columns[0]?.children?.[1], columns[1]?.children?.[1]]
  return ordered.filter((child): child is ContentBlock => !!child?.background).map(child => ({ title: child.children?.[0]?.text || '', src: child.background! }))
}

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
