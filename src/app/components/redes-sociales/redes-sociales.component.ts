import { Component, Input } from '@angular/core';
import { REDES_SOCIALES } from '../../config/contacto';
import { IconoComponent } from '../icono/icono.component';

/**
 * REDES SOCIALES: fila de iconos con enlaces a los perfiles de la empresa.
 * Solo muestra las redes que tienen enlace en config/contacto.ts.
 * Uso: <app-redes-sociales titulo="Síguenos" [centrado]="true" />
 */
@Component({
  selector: 'app-redes-sociales',
  standalone: true,
  imports: [IconoComponent],
  templateUrl: './redes-sociales.component.html',
  styleUrl: './redes-sociales.component.scss',
})
export class RedesSocialesComponent {
  // Texto opcional sobre los iconos, ej: "Síguenos"
  @Input() titulo = '';

  // Si es true, los iconos se centran (útil en el footer)
  @Input() centrado = false;

  // Solo las redes que tienen un enlace escrito
  readonly redes = REDES_SOCIALES.filter((red) => red.url.trim() !== '');
}