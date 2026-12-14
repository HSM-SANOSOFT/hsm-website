import { Component, Input } from '@angular/core'
import { Eyebrow } from './eyebrow'

@Component({ selector: 'app-section-heading', imports: [Eyebrow], template: `@if (eyebrow) { <app-eyebrow [tone]="tone">{{ eyebrow }}</app-eyebrow> } @if (level === 2) { <h2>{{ heading }}</h2> } @else { <h3>{{ heading }}</h3> }`, styles: `:host { display: block; } h2, h3 { margin: var(--hsm-space-1) 0 0; color: inherit; line-height: 1.2; font-weight: var(--hsm-weight-bold); } h2 { font-size: var(--hsm-type-38); } h3 { font-size: var(--hsm-type-30); } @media (max-width: 500px) { h2 { font-size: var(--hsm-type-25); } h3 { font-size: var(--hsm-type-22); } }` })
export class SectionHeading {
  @Input() eyebrow?: string
  @Input({ required: true }) heading!: string
  @Input() level: 2 | 3 = 2
  @Input() tone: 'light' | 'dark' = 'light'
}
