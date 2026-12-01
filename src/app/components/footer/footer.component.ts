import { Component } from '@angular/core';
import { RedesSocialesComponent } from '../redes-sociales/redes-sociales.component';

/**
 * FOOTER: pie de página con el nombre de la empresa, las redes sociales y el año actual.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RedesSocialesComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  // El año se calcula solo, así nunca queda desactualizado.
  readonly anio = new Date().getFullYear();
}