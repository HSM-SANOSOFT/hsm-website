import { Component, Input } from '@angular/core'

@Component({ selector: 'app-eyebrow', host: { '[class.eyebrow--dark]': 'tone === "dark"' }, template: '<ng-content />', styles: `:host { display: block; padding-left: var(--hsm-dimension-12); border-left: var(--hsm-dimension-4) solid var(--hsm-shell-red); color: var(--hsm-blue); font-size: var(--hsm-type-13); font-weight: var(--hsm-weight-semibold); letter-spacing: .1em; text-transform: uppercase; line-height: 1.5; } :host(.eyebrow--dark) { color: var(--hsm-white); }` })
export class Eyebrow { @Input() tone: 'light' | 'dark' = 'light' }
