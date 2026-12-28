import { Component, signal } from '@angular/core'

@Component({ selector: 'app-bmi-calculator', styleUrl: './bmi-calculator.css', template: `<div class="bmi"><h2>Calculadora de IMC</h2><label for="height">Altura (cm)</label><input id="height" type="number" min="1" (input)="height.set(+$any($event.target).value)" /><label for="weight">Peso (kg)</label><input id="weight" type="number" min="1" (input)="weight.set(+$any($event.target).value)" />@if (height() > 0 && weight() > 0) { <p>IMC: {{ (weight() / ((height() / 100) ** 2)).toFixed(1) }}</p> }</div>` })
export class BmiCalculator { readonly height = signal(0); readonly weight = signal(0) }
