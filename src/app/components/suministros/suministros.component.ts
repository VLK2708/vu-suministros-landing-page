import { Component } from '@angular/core';
import { IconoComponent, NombreIcono } from '../icono/icono.component';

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
      titulo: 'Tóner original',
      descripcion: 'Cartuchos de la marca de tu impresora, con la calidad del fabricante.',
    },
    {
      icono: 'dinero',
      titulo: 'Tóner genérico',
      descripcion: 'Una alternativa económica para imprimir sin gastar de más.',
    },
    {
      icono: 'recarga',
      titulo: 'Tóner recargado',
      descripcion: 'Recargamos tu cartucho: ahorras dinero y cuidas el ambiente.',
    },
    {
      icono: 'clip',
      titulo: 'Papelería',
      descripcion: 'Artículos de papelería para tu oficina o negocio.',
      etiqueta: 'Sobre pedido',
    },
  ];
}