import { Component, Input } from '@angular/core'

@Component({
  selector: 'app-media-placeholder',
  host: { 'role': 'img', '[attr.aria-label]': 'label' },
  template: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">@if (kind === 'video') { <circle cx="24" cy="24" r="20"/><path d="m20 15 13 9-13 9z"/> } @else { <rect x="4" y="7" width="40" height="34" rx="4"/><circle cx="16" cy="18" r="4"/><path d="m5 36 11-11 8 7 8-13 11 17"/> }</svg><span aria-hidden="true">{{ label }}</span>`,
  styles: `:host { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--hsm-space-1); width: 100%; height: 100%; min-height: var(--hsm-dimension-210); border-radius: var(--hsm-radius); color: var(--hsm-blue-pressed); background: var(--hsm-shell-surface); text-align: center; font-size: var(--hsm-type-14); } svg { width: var(--hsm-dimension-48); height: var(--hsm-dimension-48); }`,
})
export class MediaPlaceholder {
  @Input({ required: true }) kind!: 'image' | 'video'
  @Input({ required: true }) label!: string
}
