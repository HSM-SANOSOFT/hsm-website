import { Component, Input } from '@angular/core'

@Component({
  selector: 'a[appButton]',
  host: { '[class]': '`btn btn--${variant}`' },
  template: '<ng-content />',
  styles: `
    :host { display: inline-flex; min-height: var(--hsm-dimension-44); align-items: center; justify-content: center; gap: var(--hsm-dimension-8); padding: var(--hsm-dimension-9) var(--hsm-space-2); border: var(--hsm-dimension-2) solid transparent; border-radius: var(--hsm-radius); text-decoration: none; font-size: var(--hsm-type-14); font-weight: var(--hsm-weight-semibold); line-height: 1.4; white-space: nowrap; }
    :host(.btn--solid) { color: var(--hsm-white); background: var(--hsm-blue); }
    :host(.btn--solid:hover) { background: var(--hsm-blue-hover); }
    :host(.btn--outline) { color: var(--hsm-blue); border-color: var(--hsm-blue); background: var(--hsm-white); }
    :host(.btn--outline:hover) { color: var(--hsm-white); background: var(--hsm-blue); }
    :host(.btn--on-dark) { color: var(--hsm-blue-pressed); background: var(--hsm-white); }
    :host(.btn--on-dark:hover) { background: var(--hsm-shell-surface); }
    :host(.btn--emergency) { color: var(--hsm-white); border-color: var(--hsm-red); border-radius: var(--hsm-radius-pill); background: var(--hsm-red); font-size: var(--hsm-type-19); font-weight: var(--hsm-weight-bold); }
    :host(.btn--emergency:hover) { background: var(--hsm-red); }
    :host(:focus-visible) { outline: var(--hsm-dimension-3) solid var(--hsm-focus); outline-offset: var(--hsm-dimension-3); }
  `,
})
export class SiteButton {
  @Input() variant: 'solid' | 'outline' | 'on-dark' | 'emergency' = 'solid'
}
