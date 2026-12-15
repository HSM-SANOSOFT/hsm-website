import { Component, Input } from '@angular/core'
import { MediaPlaceholder } from '../media-placeholder'
import { Eyebrow } from '../eyebrow'

@Component({ selector: 'app-feature-block', imports: [MediaPlaceholder, Eyebrow], host: { '[class.feature--reverse]': 'reverse' }, template: `<div class="feature-media">@if (media.src) { <img [src]="media.src" [alt]="media.alt" loading="lazy" /> } @else { <app-media-placeholder kind="image" [label]="media.alt" /> }</div><div class="feature-copy"><app-eyebrow>{{ eyebrow }}</app-eyebrow><h3>{{ heading }}</h3>@if (text !== linkLabel) { <p>{{ text }}</p> }<a [href]="href">{{ linkLabel }} <span aria-hidden="true">→</span></a></div>`, styles: `:host { display: grid; grid-template-columns: 1fr 1fr; overflow: hidden; background: var(--hsm-shell-surface); border-radius: var(--hsm-dimension-28); color: var(--hsm-blue-pressed); } :host(.feature--reverse) .feature-media { order: 2; } .feature-media { min-height: var(--hsm-dimension-300); } img { display: block; width: 100%; height: 100%; object-fit: cover; } .feature-copy { align-self: center; padding: var(--hsm-dimension-48); } h3 { margin: var(--hsm-space-1) 0; font-size: var(--hsm-type-30); line-height: 1.2; } p { margin: 0 0 var(--hsm-space-2); line-height: 1.5; } a { display: inline-flex; min-height: var(--hsm-dimension-44); align-items: center; margin-block: calc(-1 * var(--hsm-space-1)); color: var(--hsm-blue); font-weight: var(--hsm-weight-semibold); text-decoration: none; } a:focus-visible { outline: var(--hsm-dimension-3) solid var(--hsm-focus); } @media (max-width: 800px) { :host { grid-template-columns: 1fr; border-radius: var(--hsm-dimension-20); } :host(.feature--reverse) .feature-media { order: 0; } .feature-media { min-height: 0; aspect-ratio: 16 / 9; } .feature-copy { padding: var(--hsm-space-2); } h3 { font-size: var(--hsm-type-22); } p { display: none; } } @media (max-width: 500px) { .feature-media { aspect-ratio: 3 / 1; } }` })
export class FeatureBlock {
  @Input({ required: true }) eyebrow!: string
  @Input({ required: true }) heading!: string
  @Input({ required: true }) text!: string
  @Input({ required: true }) href!: string
  @Input({ required: true }) linkLabel!: string
  @Input({ required: true }) media!: { src: string | null; alt: string }
  @Input() reverse = false
}
