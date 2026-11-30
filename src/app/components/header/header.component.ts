import { Component } from '@angular/core';
import { NUMERO_WHATSAPP } from '../../config/contacto';

/**
 * HEADER: barra superior fija con el logo, el menú de navegación
 * y un botón de contacto directo por WhatsApp.
 */
@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  // El número ya no está aquí: se toma del archivo de configuración.
  readonly whatsapp = `https://wa.me/${NUMERO_WHATSAPP}`;
}