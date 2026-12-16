import { Component, input } from '@angular/core'

@Component({ selector: 'app-site-hero', styleUrl: './site-hero.css', template: `<div class="site-hero"><h1>{{ title() }}</h1>@if (subtitle()) { <p>{{ subtitle() }}</p> }</div>` })
export class SiteHero { readonly title = input.required<string>(); readonly subtitle = input('') }
