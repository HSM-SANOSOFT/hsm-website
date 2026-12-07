import { Component, inject, input } from '@angular/core'
import { SiteAccordion } from './site-accordion'
import { SiteCta } from './site-cta'
import type { ContentBlock as Block } from '../domain/page'
import { PatientFrameUrl } from './patient-frame-url'

@Component({
  selector: 'app-content-block',
  imports: [SiteAccordion, SiteCta],
  template: `
    @if (block().type === 'row' || block().type === 'column') {
      <div [class]="block().type === 'row' ? 'content-row' : 'content-column'" [style.background-image]="block().background ? 'url(' + block().background + ')' : null" [style.min-height]="safeHeight()" [style.padding-top]="safeSpacing(block().paddingTop)" [style.padding-bottom]="safeSpacing(block().paddingBottom)">
        @for (child of block().children ?? []; track $index) { <app-content-block [block]="child" /> }
      </div>
    } @else if (block().type === 'jkit_client_logo') {
      <div class="logo-strip">@for (image of (block().images ?? []).slice(0, 7); track image.src) { <img [src]="image.src" [alt]="image.alt" loading="lazy" /> }</div>
    } @else if (block().items?.length) {
      <app-site-accordion [items]="block().items!" />
    } @else if (block().iframe) {
      <iframe class="patient-frame" [src]="patientFrame.trust(block().iframe!)" title="Aplicación de pacientes" loading="lazy"></iframe>
    } @else {
      @if (block().text?.trim()) {
        @if (isHeading()) { <h2>{{ block().text }}</h2> }
        @else if (block().links?.length && block().text!.trim().length < 110) { <app-site-cta [label]="block().text!.trim()" [href]="block().links![0].href" /> }
        @else { <p>{{ block().text }}</p> }
      }
      @for (image of (block().images ?? []).slice(0, 9); track image.src) { <img [src]="image.src" [alt]="image.alt" loading="lazy" /> }
      @if (!block().text?.trim()) { @for (link of block().links ?? []; track link.href) { <a [href]="link.href">{{ link.text.trim() }}</a> } }
    }
  `,
})
export class ContentBlock {
  readonly patientFrame = inject(PatientFrameUrl)
  readonly block = input.required<Block>()
  isHeading() { return /heading|title/.test(this.block().type) }
  safeHeight() { return /^\d+(?:\.\d+)?(?:px|em|vh)$/.test(this.block().minHeight ?? '') ? this.block().minHeight : null }
  safeSpacing(value?: string) { return /^\d+(?:\.\d+)?(?:px|em)$/.test(value ?? '') ? value : null }
}
