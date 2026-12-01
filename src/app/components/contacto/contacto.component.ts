import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RedesSocialesComponent } from '../redes-sociales/redes-sociales.component';
import {
  CORREO,
  DIRECCION,
  HORARIO,
  TELEFONO_VISIBLE,
  WEB3FORMS_ACCESS_KEY,
} from '../../config/contacto';
import { IconoComponent } from '../icono/icono.component';

/** Nombres de campos del formulario, para validar con tipos seguros. */
type Campo = 'nombre' | 'correo' | 'telefono' | 'servicio' | 'mensaje';

/**
 * CONTACTO: datos de la empresa + redes sociales + formulario.
 * Al enviar, los datos viajan a Web3Forms, que los reenvía por correo
 * a la dirección registrada al obtener la Access Key.
 */
@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [ReactiveFormsModule, IconoComponent, RedesSocialesComponent],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss',
})
export class ContactoComponent {
  private fb = inject(FormBuilder);

  // Datos que se muestran en la columna de información
  readonly telefono = TELEFONO_VISIBLE;
  readonly correo = CORREO;
  readonly direccion = DIRECCION;
  readonly horario = HORARIO;

  // Opciones de la lista desplegable "¿Qué necesitas?"
  readonly opciones = [
    'Reparación de impresoras',
    'Mantenimiento de equipos de cómputo',
    'Alquiler de impresoras',
    'Venta de impresoras',
    'Tóner (original, genérico o recargado)',
    'Tintas para impresoras (original o genérica)',
    'Papelería (sobre pedido)',
  ];

  // Señales: variables reactivas que actualizan la pantalla al cambiar.
  readonly enviando = signal(false); // true mientras se envía
  readonly estado = signal<'inicial' | 'exito' | 'error'>('inicial');

  // Definición del formulario con las reglas de validación de cada campo
  readonly formulario = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    correo: ['', [Validators.required, Validators.email]],
    // Acepta números, espacios y "+" (ej: 300 123 4567 o +57 300 123 4567)
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9+\s]{7,15}$/)]],
    servicio: ['', Validators.required],
    mensaje: ['', [Validators.required, Validators.minLength(10)]],
    // Campo trampa anti-spam: está oculto y las personas nunca lo marcan.
    botcheck: [false],
  });

  /** Se ejecuta al presionar "Enviar mensaje". */
  async enviar(): Promise<void> {
    // Si hay errores, los mostramos y no continuamos
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();

    // Si el campo trampa está marcado, es un robot: ignoramos el envío.
    if (datos.botcheck) {
      return;
    }

    this.enviando.set(true);
    this.estado.set('inicial');

    try {
      // Enviamos los datos a Web3Forms con una petición POST en formato JSON
      const respuesta = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nueva solicitud web: ${datos.servicio}`, // asunto del correo
          from_name: 'Landing VU Suministros & Servicios',
          name: datos.nombre,
          email: datos.correo, // Web3Forms lo usa como "Responder a"
          phone: datos.telefono,
          servicio: datos.servicio,
          message: datos.mensaje,
        }),
      });

      const resultado = await respuesta.json();

      if (resultado.success) {
        this.estado.set('exito');
        this.formulario.reset(); // limpiamos el formulario
      } else {
        this.estado.set('error');
      }
    } catch {
      // Falla de internet u otro problema de red
      this.estado.set('error');
    } finally {
      this.enviando.set(false);
    }
  }

  /** Indica si un campo debe mostrar su mensaje de error. */
  tieneError(campo: Campo): boolean {
    const control = this.formulario.controls[campo];
    return control.invalid && control.touched;
  }
}