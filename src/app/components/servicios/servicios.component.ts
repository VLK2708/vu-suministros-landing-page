import { Component } from '@angular/core';
import { IconoComponent, NombreIcono } from '../icono/icono.component';
import { enlaceWhatsApp } from '../../config/contacto';

interface Servicio {
  icono: NombreIcono; // ahora es el nombre de un icono, no un emoji
  titulo: string;
  descripcion: string;
}

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [IconoComponent], // necesario para usar <app-icono> en el HTML
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.scss',
})
export class ServiciosComponent {
  readonly servicios: Servicio[] = [
    {
      icono: 'llave',
      titulo: 'Reparación de Impresoras',
      descripcion: 'Diagnóstico y reparación de impresoras de todas las marcas y tipos.',
    },
    {
      icono: 'monitor',
      titulo: 'Mantenimiento de Equipos de Cómputo',
      descripcion: 'Reparación y mantenimiento de computadores de escritorio y portátiles.',
    },
    {
      icono: 'impresora',
      titulo: 'Alquiler de Impresoras',
      descripcion: 'Impresoras de diferentes marcas en alquiler para tu casa, oficina o evento.',
    },
    {
      icono: 'etiqueta',
      titulo: 'Venta de Impresoras',
      descripcion: 'Venta de impresoras de todo tipo de marcas, según tus necesidades.',
    },
  ];

    /** Arma el enlace de WhatsApp con el mensaje de cotización ya escrito. */
  enlaceCotizar(titulo: string): string {
    return enlaceWhatsApp(`Hola, quisiera cotizar el servicio de: ${titulo}.`);
  }
}