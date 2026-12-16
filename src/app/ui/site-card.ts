import { Component, input } from '@angular/core'

@Component({ selector: 'app-site-card', styles: '', template: `<article class="site-card">@if (image()) { <img [src]="image()" [alt]="alt()" loading="lazy" /> }<h3>{{ title() }}</h3><p>{{ text() }}</p>@if (href()) { <a [href]="href()">Conoce más</a> }</article>` })
export class SiteCard { readonly title = input.required<string>(); readonly text = input(''); readonly image = input(''); readonly alt = input(''); readonly href = input('') }
