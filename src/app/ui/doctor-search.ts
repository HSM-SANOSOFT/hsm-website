import { Component, input, output } from '@angular/core'

@Component({ selector: 'app-doctor-search', styleUrl: './doctor-search.css', template: `<label for="doctor-query">Buscar médicos</label><input id="doctor-query" type="search" (input)="search.emit($any($event.target).value)" /><label for="specialty">Especialidad médica</label><select id="specialty" (change)="specialtyChange.emit($any($event.target).value)"><option value="">Todas las especialidades</option>@for (specialty of specialties(); track specialty) { <option [value]="specialty">{{ specialty }}</option> }</select>` })
export class DoctorSearch { readonly specialties = input<string[]>([]); readonly search = output<string>(); readonly specialtyChange = output<string>() }
