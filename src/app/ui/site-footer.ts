import { Component } from '@angular/core'

@Component({
  selector: 'app-site-footer',
  template: `<footer class="site-footer">
    <div class="footer-intro"><h2>Siempre estamos aquí para ayudar. Contáctanos hoy mismo.</h2><p>Comunícate con nosotros para conocer nuestros servicios.</p><a class="footer-action" href="/contactanos/">Contáctanos</a></div>
    <div class="footer-main"><div class="footer-contact"><img src="/media/2024/07/2.-Logo-HSM-2025.webp" alt="Hospital Santamaria" /><h3>Contáctanos</h3><p>098 089 2296 · 04 2404650</p><h3>Ubicación</h3><p>Lorenzo de Garaycoa 3209, Guayaquil, EC</p></div>
      <nav aria-label="Sobre Nosotros"><h3>Sobre Nosotros</h3><a href="/nosotros/">Nosotros</a><a href="/nosotros/mision-vision-valores/">Misión, visión y valores</a><a href="/nosotros/investigacion-y-docencia/">Investigación y Docencia</a></nav>
      <nav aria-label="Atención al Paciente"><h3>Atención al Paciente</h3><a href="/guia-al-paciente-y-visitante/">Guía al paciente</a><a href="/encuentra-a-un-medico/">Encuentra un médico</a><a href="/contactanos/">Contáctanos</a></nav>
      <nav aria-label="Información"><h3>Carreras</h3><a href="/noticia/">Noticias</a><h3>Políticas</h3><a href="/lopd-2/">Protección de datos</a><a href="/cookies/">Cookies</a></nav>
    </div><div class="footer-bottom"><span>© Hospital Santamaria. Todos los derechos reservados.</span><nav aria-label="Redes sociales"><a href="https://www.facebook.com/hospitalsantamariaec" aria-label="Facebook"><svg aria-hidden="true"><use href="/icons/social.svg#facebook" /></svg></a><a href="https://www.instagram.com/hospitalsantamariaec/" aria-label="Instagram"><svg aria-hidden="true"><use href="/icons/social.svg#instagram" /></svg></a><a href="https://www.tiktok.com/@hospitalsantamariaec" aria-label="TikTok"><svg aria-hidden="true"><use href="/icons/social.svg#tiktok" /></svg></a><a href="https://www.linkedin.com/company/hospital-santamaria" aria-label="LinkedIn"><svg aria-hidden="true"><use href="/icons/social.svg#linkedin" /></svg></a><a href="https://x.com/HospiSantamaria" aria-label="X"><svg aria-hidden="true"><use href="/icons/social.svg#x" /></svg></a></nav></div>
  </footer>`,
})
export class SiteFooter {}
