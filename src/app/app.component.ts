import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { ServiciosComponent } from './components/servicios/servicios.component';
import { SuministrosComponent } from './components/suministros/suministros.component';
import { ContactoComponent } from './components/contacto/contacto.component';
import { FooterComponent } from './components/footer/footer.component';

/**
 * COMPONENTE RAÍZ: aquí "colocamos los estantes" de la landing
 * en el orden en que se verán en la página.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    ServiciosComponent,
    SuministrosComponent,
    ContactoComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
})
export class AppComponent {}