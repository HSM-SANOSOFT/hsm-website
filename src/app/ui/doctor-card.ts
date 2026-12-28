import { Component, input } from '@angular/core'

@Component({ selector: 'app-doctor-card', styleUrl: './doctor-card.css', template: `<article class="doctor-card"><a [href]="path()"><img [src]="portrait()" [alt]="name()" loading="lazy" /><h3>{{ name() }}</h3></a><p>{{ specialty() }}</p></article>` })
export class DoctorCard { readonly path = input.required<string>(); readonly name = input.required<string>(); readonly portrait = input.required<string>(); readonly specialty = input('') }
