import { Component } from '@angular/core'

@Component({
  selector: 'app-site-footer',
  template: `<footer class="site-footer"><div><h2>Hospital Santamaria</h2><p>Lorenzo de Garaycoa 3209, Guayaquil, EC</p><p>098 089 2296 · 04 2404650</p></div><nav aria-label="Enlaces del pie"><h2>Atención al Paciente</h2><a href="/contactanos/">Contáctanos</a><a href="/guia-al-paciente-y-visitante/">Guía al paciente y visitante</a></nav><nav aria-label="Políticas"><h2>Políticas</h2><a href="/lopd-2/">Protección de datos</a><a href="/cookies/">Cookies</a></nav></footer>`,
})
export class SiteFooter {}
