import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  template: '<main><h1>Hospital Santamaria</h1></main>',
})
export class Home {
  private readonly title = inject(Title);
  constructor() { this.title.setTitle('Inicio - Hospital Santamaria'); }
}
