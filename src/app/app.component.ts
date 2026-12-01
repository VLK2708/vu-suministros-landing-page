import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { MarcasComponent } from './components/marcas/marcas.component';
import { ServiciosComponent } from './components/servicios/servicios.component';
import { SuministrosComponent } from './components/suministros/suministros.component';
import { EquipoComponent } from './components/equipo/equipo.component';
import { ContactoComponent } from './components/contacto/contacto.component';
import { FooterComponent } from './components/footer/footer.component';
import { WhatsappFlotanteComponent } from './components/whatsapp-flotante/whatsapp-flotante.component';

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
    MarcasComponent,
    ServiciosComponent,
    SuministrosComponent,
    EquipoComponent,
    ContactoComponent,
    FooterComponent,
    WhatsappFlotanteComponent,
  ],
  templateUrl: './app.component.html',
})
export class AppComponent {}