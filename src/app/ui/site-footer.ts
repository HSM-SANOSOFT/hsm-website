import { Component } from '@angular/core'

@Component({
  selector: 'app-site-footer',
  template: `<footer class="site-footer">
    <div class="footer-intro"><h2>Siempre estamos aquí para ayudar. Contáctanos hoy mismo.</h2><p>Comunícate con atención al cliente de lunes a viernes, de 7:30 am a 17:00 pm.</p><a class="footer-action" href="/contactanos/"><span aria-hidden="true">▣</span> Agenda una cita</a><img class="footer-mark" src="/media/2024/07/2.-ISOTIPO-Logo-HSM-2024.webp" alt="" /></div>
    <div class="footer-main"><div class="footer-contact"><h3>Contáctanos</h3><p>098 089 2296 · 04 2404650</p><h3>Ubicación</h3><p>Lorenzo de Garaycoa 3209, Guayaquil, EC</p></div>
      <nav aria-label="Sobre Nosotros"><h3>Sobre Nosotros</h3><a href="/nosotros/">Perfil corporativo</a><a href="/guia-al-paciente-y-visitante/resultados/">Resultados clínicos</a><a href="/contactanos/">Ubicaciones</a><a href="/contactanos/">Solicitudes de medios</a><a href="/contactanos/">Contáctanos</a></nav>
      <nav aria-label="Atención al Paciente"><h3>Atención al Paciente</h3><a href="/guia-al-paciente-y-visitante/">Educación para el paciente</a><a href="/servicios/">Especialidades y servicios</a><a href="/guia-al-paciente-y-visitante/">Tu visita al Hospital</a></nav>
      <nav aria-label="Carreras"><h3>Carreras</h3><a href="/nosotros/">Visión general</a><a href="/nosotros/">¿Por qué elegirnos?</a><a href="/contactanos/">Opciones de carrera</a><a href="/contactanos/">Patrocinios</a></nav>
      <nav aria-label="Políticas"><h3>Políticas</h3><a href="/cookies/">Cookies</a><a href="/lopd-2/">Privacidad</a></nav>
    </div><div class="footer-bottom"><span>Copyright © 2024 Hospital Santamaria</span><nav aria-label="Redes sociales"><a href="https://www.facebook.com/hospitalsantamariaec" aria-label="Facebook"><svg aria-hidden="true"><use href="/icons/social.svg#facebook" /></svg></a><a href="https://www.instagram.com/hospitalsantamariaec/" aria-label="Instagram"><svg aria-hidden="true"><use href="/icons/social.svg#instagram" /></svg></a><a href="https://www.tiktok.com/@hospitalsantamariaec" aria-label="TikTok"><svg aria-hidden="true"><use href="/icons/social.svg#tiktok" /></svg></a><a href="https://www.linkedin.com/company/hospital-santamaria" aria-label="LinkedIn"><svg aria-hidden="true"><use href="/icons/social.svg#linkedin" /></svg></a><a href="https://x.com/HospiSantamaria" aria-label="X"><svg aria-hidden="true"><use href="/icons/social.svg#x" /></svg></a><a href="https://www.youtube.com/@hospitalsantamariaec" aria-label="YouTube"><svg aria-hidden="true"><use href="/icons/social.svg#youtube" /></svg></a></nav></div>
  </footer>`,
})
export class SiteFooter {}
