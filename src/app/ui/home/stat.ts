import { Component, ElementRef, Input, OnDestroy, afterNextRender, inject } from '@angular/core'

@Component({ selector: 'app-stat', host: { '[attr.aria-label]': 'accessibleText', '[class.stat--caption]': 'value == null' }, template: `<strong>{{ displayValue ?? label }}{{ value == null ? '' : suffix }}</strong><span>{{ caption || (value == null ? '' : label) }}</span>`, styles: `:host { display: block; padding-left: var(--hsm-space-2); border-left: var(--hsm-dimension-4) solid var(--hsm-shell-red); color: var(--hsm-blue-pressed); } strong { display: block; color: var(--hsm-blue); font-size: var(--hsm-type-38); line-height: 1.2; font-weight: var(--hsm-weight-bold); } :host(.stat--caption) strong { font-size: var(--hsm-type-22); } span { font-size: var(--hsm-type-15); } @media (max-width: 500px) { :host { padding-left: var(--hsm-dimension-16); } strong { font-size: var(--hsm-dimension-34); } :host(.stat--caption) strong { font-size: var(--hsm-type-18); } }` })
export class Stat implements OnDestroy {
  @Input() value?: number
  @Input() suffix = ''
  @Input({ required: true }) label!: string
  @Input() caption?: string
  private readonly element = inject(ElementRef<HTMLElement>)
  private observer?: IntersectionObserver
  private frame?: number
  get displayValue() { return this.value }
  get accessibleText() { return `${this.value == null ? '' : this.value + this.suffix + ' '}${this.label}` }

  constructor() {
    afterNextRender(() => {
      if (this.value == null || typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      this.observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .5)) return
        this.observer?.disconnect()
        const final = this.value!
        const started = performance.now()
        const tick = (now: number) => {
          const current = Math.min(final, Math.round(final * (now - started) / 1100))
          this.element.nativeElement.querySelector('strong')!.textContent = `${current}${this.suffix}`
          if (current < final) this.frame = requestAnimationFrame(tick)
        }
        this.frame = requestAnimationFrame(tick)
      }, { threshold: .5 })
      this.observer.observe(this.element.nativeElement)
    })
  }
  ngOnDestroy() { this.observer?.disconnect(); if (this.frame) cancelAnimationFrame(this.frame) }
}
