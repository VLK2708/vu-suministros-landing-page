import { Component } from '@angular/core';

/** Estructura de cada marca. */
interface Marca {
  nombre: string;
  logo?: string; // ruta del logo (opcional). Si no hay, se muestra el nombre en texto.
}

/**
 * MARCAS: cinta en movimiento con las marcas de impresoras y equipos de cómputo
 * que atiende la empresa. Para usar el logo real de una marca, agrega la propiedad "logo".
 * Ejemplo: { nombre: 'HP', logo: 'img/marcas/hp.svg' }
 */
@Component({
  selector: 'app-marcas',
  standalone: true,
  templateUrl: './marcas.component.html',
  styleUrl: './marcas.component.scss',
})
export class MarcasComponent {
  readonly marcas: Marca[] = [
    { nombre: 'HP', logo: 'img/marcas/hp.svg' },
    { nombre: 'KYOCERA', logo: 'img/marcas/kyocera.svg' },
    { nombre: 'EPSON', logo: 'img/marcas/epson.svg' },
    { nombre: 'CANON', logo: 'img/marcas/canon.svg' },
    { nombre: 'SAMSUNG', logo: 'img/marcas/samsung.svg' },
    { nombre: 'ACER', logo: 'img/marcas/acer.svg ' },
    { nombre: 'LENOVO', logo: 'img/marcas/lenovo.svg' },
    { nombre: 'DELL', logo: 'img/marcas/dell.svg' },
    { nombre: 'asus', logo: 'img/marcas/asus.svg' },
  ];

  // La lista se dibuja dos veces seguidas: eso permite el bucle infinito sin saltos.
  readonly copias = [0, 1];

  // Segundos que tarda la cinta por cada marca. Súbelo para que vaya más lenta.
  readonly segundosPorMarca = 4;
}