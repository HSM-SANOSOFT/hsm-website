import { DOCUMENT } from '@angular/common'
import { Component, ElementRef, inject, input, OnDestroy, signal, viewChild } from '@angular/core'
import { SITE_CONTACT, telHref } from '../domain/site-contact'
import { ONLINE_SERVICES } from './utility-bar'

@Component({
  selector: 'app-mobile-menu',
  template: `<button #toggle type="button" class="menu-toggle" aria-label="Abrir menú" [attr.aria-expanded]="open()" (click)="show()"><span></span><span></span><span></span></button>
    @if (open()) {
      <div #panel class="menu-panel" role="dialog" aria-modal="true" aria-label="Menú" (keydown)="onKeydown($event)">
        <div class="menu-head"><span>Menú</span><button type="button" aria-label="Cerrar menú" (click)="close()">×</button></div>
        <nav aria-label="Navegación móvil">
          @for (link of links(); track link.href) { <a [href]="link.href" [attr.aria-current]="link.current ? 'page' : null">{{ link.label }}</a> }
        </nav>
        <nav class="menu-services" aria-label="Servicios en línea">
          @for (service of services; track service.href) { <a [href]="service.href">{{ service.label }}</a> }
          <a href="/contactanos/">Ingreso</a>
        </nav>
        <div class="menu-contact"><a [href]="callHref">Call Center · {{ contact.callCenter.label }}</a><a [href]="emergencyHref">Emergencia · {{ contact.emergency.label }}</a><a [href]="contact.whatsapp.url">WhatsApp · {{ contact.whatsapp.label }}</a></div>
      </div>
    }`,
  styles: `
    :host { display: none; }
    .menu-toggle { display: grid; place-content: center; gap: var(--hsm-dimension-5); width: var(--hsm-dimension-44); height: var(--hsm-dimension-44); border: 1px solid var(--hsm-line); border-radius: var(--hsm-radius); background: var(--hsm-white); cursor: pointer; }
    .menu-toggle span { display: block; width: var(--hsm-dimension-24); border-top: var(--hsm-dimension-2) solid var(--hsm-blue-pressed); }
    .menu-panel { position: fixed; inset: 0; z-index: 30; height: 100dvh; overflow-y: auto; overscroll-behavior: contain; background: var(--hsm-white); color: var(--hsm-blue-pressed); padding: var(--hsm-dimension-16) var(--hsm-dimension-24) var(--hsm-dimension-48); }
    .menu-head { display: flex; align-items: center; justify-content: space-between; font-size: var(--hsm-type-18); font-weight: var(--hsm-weight-bold); border-bottom: 1px solid var(--hsm-line); }
    .menu-head button { width: var(--hsm-dimension-44); height: var(--hsm-dimension-44); border: 0; background: var(--hsm-white); color: var(--hsm-blue-pressed); font: inherit; font-size: var(--hsm-type-30); cursor: pointer; }
    nav { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 var(--hsm-dimension-12); margin-top: var(--hsm-dimension-16); }
    nav a, .menu-contact a { display: flex; align-items: center; min-height: var(--hsm-dimension-44); color: inherit; text-decoration: none; font-size: var(--hsm-type-14); font-weight: var(--hsm-weight-medium); }
    nav a[aria-current='page'] { text-decoration: underline; text-decoration-color: var(--hsm-shell-red); text-decoration-thickness: var(--hsm-dimension-2); }
    .menu-services { border-top: 1px solid var(--hsm-line); padding-top: var(--hsm-dimension-16); }
    .menu-contact { border-top: 1px solid var(--hsm-line); margin-top: var(--hsm-dimension-16); padding-top: var(--hsm-dimension-16); }
    .menu-contact a:nth-child(2) { color: var(--hsm-white); background: var(--hsm-red); font-size: var(--hsm-type-19); font-weight: var(--hsm-weight-bold); border-radius: var(--hsm-radius); padding-inline: var(--hsm-dimension-16); }
    .menu-contact a:nth-child(2):focus-visible { outline: var(--hsm-dimension-3) solid var(--hsm-focus); outline-offset: var(--hsm-dimension-3); }
    @media (max-width: 1023px) { :host { display: block; } }
  `,
})
export class MobileMenu implements OnDestroy {
  readonly links = input.required<ReadonlyArray<{ label: string; href: string; current: boolean }>>()
  readonly open = signal(false)
  readonly contact = SITE_CONTACT
  readonly services = ONLINE_SERVICES
  readonly callHref = telHref(SITE_CONTACT.callCenter.tel)
  readonly emergencyHref = telHref(SITE_CONTACT.emergency.tel)
  private readonly document = inject(DOCUMENT)
  private readonly toggle = viewChild<ElementRef<HTMLButtonElement>>('toggle')
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel')
  private previousOverflow = ''

  show() {
    this.previousOverflow = this.document.body.style.overflow
    this.document.body.style.overflow = 'hidden'
    this.open.set(true)
    setTimeout(() => this.panel()?.nativeElement.querySelector<HTMLButtonElement>('button')?.focus(), 0)
  }

  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      this.close(event)
      return
    }
    if (event.key !== 'Tab') return
    const elements = [...(this.panel()?.nativeElement.querySelectorAll<HTMLElement>('a[href], button') ?? [])]
    const first = elements[0]
    const last = elements[elements.length - 1]
    if (event.shiftKey && this.document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && this.document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  close(event?: Event) {
    event?.preventDefault()
    event?.stopPropagation()
    const toggle = this.toggle()?.nativeElement
    this.open.set(false)
    this.document.body.style.overflow = this.previousOverflow
    setTimeout(() => toggle?.focus(), 0)
  }

  ngOnDestroy() {
    if (this.open()) this.document.body.style.overflow = this.previousOverflow
  }
}
