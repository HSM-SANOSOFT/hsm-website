import { Component, input } from '@angular/core'

@Component({ selector: 'app-site-section', template: `<section class="site-section">@if (heading()) { <h2>{{ heading() }}</h2> }<p>{{ text() }}</p></section>` })
export class SiteSection { readonly heading = input(''); readonly text = input('') }
