import { CdkAccordionModule } from '@angular/cdk/accordion'
import { Component, input } from '@angular/core'

@Component({ selector: 'app-site-accordion', imports: [CdkAccordionModule], styles: '', template: `<div cdkAccordion>@for (item of items(); track item.question) { <div cdkAccordionItem #entry="cdkAccordionItem"><button type="button" (click)="entry.toggle()" [attr.aria-expanded]="entry.expanded">{{ item.question }}</button>@if (entry.expanded) { <p>{{ item.answer }}</p> }</div> }</div>` })
export class SiteAccordion { readonly items = input<Array<{ question: string; answer: string }>>([]) }
