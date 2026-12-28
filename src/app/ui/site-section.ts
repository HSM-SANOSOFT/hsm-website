import { Component, input } from '@angular/core'

@Component({ selector: 'app-site-section', styleUrl: './site-section.css', template: `<section class="site-section">@if (heading()) { <h2>{{ heading() }}</h2> }<p>{{ text() }}</p></section>` })
export class SiteSection { readonly heading = input(''); readonly text = input('') }
