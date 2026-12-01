/**
 * DATOS DE CONTACTO DE LA EMPRESA
 * Se editan aquí una sola vez y se usan en header, contacto y footer.
 * IMPORTANTE: reemplaza los valores de ejemplo por los reales.
 */

// Clave de Web3Forms: es el "buzón" que reenvía los mensajes a tu correo.
// Se obtiene en web3forms.com con el correo que recibirá las solicitudes.
export const WEB3FORMS_ACCESS_KEY = '793027ad-75f3-47d7-82c4-d894de0caaae';

// Solo números, con indicativo de Colombia (57) y sin el signo +
export const NUMERO_WHATSAPP = '573245783648';

// Teléfono tal como se mostrará en pantalla
export const TELEFONO_VISIBLE = '+57 324 578 3648 • +57 304 382 9950';

export const CORREO = 'vusuministrosyservicios@gmail.com';
export const DIRECCION = 'Barranquilla, Atlantico.';
export const HORARIO = 'Lunes a viernes: 8:00 a.m. - 5:00 p.m. y sábados: 8:00 a.m. - 12:00 p.m.';

/**
 * Arma un enlace de WhatsApp con el mensaje ya escrito.
 * Ejemplo: enlaceWhatsApp('Hola, quiero cotizar') abre el chat con ese texto.
 */
export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

import type { NombreIcono } from '../components/icono/icono.component';

/** Estructura de cada red social. */
export interface RedSocial {
  nombre: string;
  icono: NombreIcono;
  url: string; // enlace al perfil de la empresa. Si queda vacío, la red no se muestra.
}

/**
 * REDES SOCIALES de la empresa.
 * Pega el enlace completo (con https://) solo en las redes que la empresa usa.
 * Ejemplo: url: 'https://www.instagram.com/nombre-de-la-empresa'
 */
export const REDES_SOCIALES: RedSocial[] = [
  { nombre: 'Facebook', icono: 'facebook', url: 'https://www.facebook.com/VUsuministros/' },
  { nombre: 'Instagram', icono: 'instagram', url: 'https://www.instagram.com/vusuministros.co/' },
  // { nombre: 'YouTube', icono: 'youtube', url: 'https://www.youtube.com/channel/UC_x5XG1V14603997890123' },
  // { nombre: 'LinkedIn', icono: 'linkedin', url: 'https://www.linkedin.com/company/vusuministros/' },
];