import { Component } from '@angular/core';

/** Estructura de cada integrante del equipo. */
interface Miembro {
  nombre: string;
  cargo: string;
  descripcion: string;
  foto?: string; // ruta de la imagen (opcional). Si no hay, se muestran las iniciales.
}

/**
 * EQUIPO: presenta a las personas de la empresa para generar confianza.
 * Para agregar a alguien, añade un bloque a la lista.
 */
@Component({
  selector: 'app-equipo',
  standalone: true,
  templateUrl: './equipo.component.html',
  styleUrl: './equipo.component.scss',
})
export class EquipoComponent {
  // DATOS DE EJEMPLO: reemplázalos por los reales de tu equipo.
  readonly equipo: Miembro[] = [
    {
      nombre: 'Robinson Vargas',
      cargo: 'CEO - Gerente',
      descripcion: 'Líder estratégico con visión técnica y comercial, encargado de dirigir la operación integral de la empresa para garantizar soluciones ágiles en soporte de cómputo e impresión y un abastecimiento confiable de suministros tecnológicos.',
      foto: 'img/CEO.png',
    },
     {
      nombre: 'Andrea',
      cargo: 'Dpto. Administrativo',
      descripcion: 'Área encargada de la gestión financiera, facturación, control de inventarios y adquisición oportuna de repuestos y suministros para garantizar la operatividad de la empresa.',
      foto: 'img/DPTO.png',
    },
    {
      nombre: 'Omar de Oro',
      cargo: 'Coordinador de Técnicos',
      descripcion: 'Coordinador técnico encargado de supervisar al equipo de soporte, asignar servicios y garantizar diagnósticos y reparaciones eficientes en cómputo e impresión.',
      foto: 'img/JEFE TECNICO.png',
    },
    {
      nombre: 'Marcos Fontanilla',
      cargo: 'Técnico en Equipos de Cómputo',
      descripcion: 'Especialista en diagnóstico, mantenimiento preventivo y reparación de hardware y software en equipos de cómputo, asegurando su óptimo funcionamiento y rendimiento.',
      foto: 'img/TECNICO.png',
    }
  ];

  /** Devuelve las iniciales de un nombre. Ej: "Juan Pérez" → "JP". */
  iniciales(nombre: string): string {
    return nombre
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((palabra) => palabra[0].toUpperCase())
      .join('');
  }
}