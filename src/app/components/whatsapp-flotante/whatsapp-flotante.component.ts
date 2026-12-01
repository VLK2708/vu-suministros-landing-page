import { Component } from '@angular/core';
import { enlaceWhatsApp } from '../../config/contacto';
import { IconoComponent } from '../icono/icono.component';

/**
 * WHATSAPP FLOTANTE: botón fijo en la esquina inferior derecha.
 * Acompaña al visitante mientras recorre la página y abre el chat con un mensaje inicial.
 */
@Component({
  selector: 'app-whatsapp-flotante',
  standalone: true,
  imports: [IconoComponent],
  templateUrl: './whatsapp-flotante.component.html',
  styleUrl: './whatsapp-flotante.component.scss',
})
export class WhatsappFlotanteComponent {
  readonly enlace = enlaceWhatsApp('Hola, quisiera más información sobre sus servicios.');
}