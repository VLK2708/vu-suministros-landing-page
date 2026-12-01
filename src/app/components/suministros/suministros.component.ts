import { Component } from '@angular/core';
import { IconoComponent, NombreIcono } from '../icono/icono.component';
import { enlaceWhatsApp } from '../../config/contacto';

interface Suministro {
  icono: NombreIcono;
  titulo: string;
  descripcion: string;
  etiqueta?: string;
}

@Component({
  selector: 'app-suministros',
  standalone: true,
  imports: [IconoComponent],
  templateUrl: './suministros.component.html',
  styleUrl: './suministros.component.scss',
})
export class SuministrosComponent {
  readonly suministros: Suministro[] = [
    {
      icono: 'original',
      titulo: 'Tóner Original',
      descripcion: 'Cartuchos de la marca de tu impresora, con la calidad del fabricante.',
    },
    {
      icono: 'dinero',
      titulo: 'Tóner Genérico',
      descripcion: 'Una alternativa económica para imprimir sin gastar de más.',
    },
    {
      icono: 'recarga',
      titulo: 'Tóner Recargado',
      descripcion: 'Recargamos tu cartucho: ahorras dinero y cuidas el ambiente.',
    },
    {
      icono: 'gota',
      titulo: 'Tintas para Impresora',
      descripcion: 'Tintas de alta calidad para tu impresora.',
      etiqueta: 'Originales y Genéricas',
    },
  ];

    /** Arma el enlace de WhatsApp con el mensaje de cotización ya escrito. */
  enlaceCotizar(titulo: string): string {
    return enlaceWhatsApp(`Hola, quisiera cotizar: ${titulo}.`);
  }
}