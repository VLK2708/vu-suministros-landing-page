import { Component, Input } from '@angular/core';

/** Nombres de iconos disponibles. Para agregar uno nuevo, añade su nombre aquí y su dibujo en el HTML. */
export type NombreIcono =
  | 'llave'
  | 'monitor'
  | 'impresora'
  | 'etiqueta'
  | 'original'
  | 'dinero'
  | 'recarga'
  | 'gota'
  | 'telefono'
  | 'correo'
  | 'ubicacion'
  | 'reloj'
  | 'whatsapp'
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'linkedin';
  

/**
 * ICONO: dibuja un icono de línea (SVG) según el nombre recibido.
 * Uso: <app-icono nombre="impresora" />
 * El tamaño depende del font-size del elemento padre y el color del texto (currentColor).
 */
@Component({
  selector: 'app-icono',
  standalone: true,
  templateUrl: './icono.component.html',
  styleUrl: './icono.component.scss',
})
export class IconoComponent {
  // Nombre del icono a dibujar (obligatorio)
  @Input({ required: true }) nombre!: NombreIcono;
}