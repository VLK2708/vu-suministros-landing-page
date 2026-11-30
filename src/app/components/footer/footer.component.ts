import { Component } from '@angular/core';

/**
 * FOOTER: pie de página con el nombre de la empresa y el año actual.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  // El año se calcula solo, así nunca queda desactualizado.
  readonly anio = new Date().getFullYear();
}