import { Component, input } from '@angular/core'

@Component({ selector: 'app-service-card', styleUrl: './service-card.css', template: `<article class="service-card"><h3>{{ name() }}</h3><p>{{ description() }}</p><a [href]="href()">Conoce más</a></article>` })
export class ServiceCard { readonly name = input.required<string>(); readonly description = input(''); readonly href = input.required<string>() }
