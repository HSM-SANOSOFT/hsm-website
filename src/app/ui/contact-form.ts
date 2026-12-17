import { Component } from '@angular/core'
import { legacyCallCenterLabel } from '../domain/site-contact'

@Component({ selector: 'app-contact-form', styleUrl: './contact-form.css', template: `<form class="contact-form" (submit)="$event.preventDefault()" aria-label="Contáctenos">
  <div class="contact-fields"><label>Documento de Identidad<input type="text" autocomplete="off" /></label><label>Nombre<input type="text" autocomplete="given-name" /></label><label>Apellido<input type="text" autocomplete="family-name" /></label><label>Teléfono<input type="tel" autocomplete="tel" /></label><label>Ciudad<input type="text" autocomplete="address-level2" /></label><label>Email<input type="email" autocomplete="email" /></label><label>Dirección<input type="text" autocomplete="street-address" /></label><label>Servicios<select multiple aria-label="Servicios"><option>Consulta</option><option>Emergencia</option></select></label></div>
  <label>Pregunta o comentario<textarea rows="5"></textarea></label><label class="consent"><input type="checkbox" /> Acepto la política de privacidad</label>
  <button type="submit" disabled>Enviar (no disponible)</button><p>El formulario no está disponible temporalmente. Para asistencia, llama al {{ callCenter }}.</p>
</form>` })
export class ContactForm {
  readonly callCenter = legacyCallCenterLabel
}
