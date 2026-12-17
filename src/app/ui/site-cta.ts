import { Component, input } from '@angular/core'

@Component({ selector: 'app-site-cta', styleUrl: './site-cta.css', template: `<a class="site-cta" [href]="href()">{{ label() }}</a>` })
export class SiteCta { readonly label = input.required<string>(); readonly href = input.required<string>() }
