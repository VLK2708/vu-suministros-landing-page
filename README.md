# VU Suministros & Servicios · Landing Page

Landing page oficial de **VU Suministros & Servicios**, empresa dedicada a la reparación de impresoras y equipos de cómputo, la venta y alquiler de impresoras de todas las marcas, y la venta de suministros (tóner original, genérico y recargado, y papelería sobre pedido).

El proyecto está construido con **Angular 18** usando componentes *standalone*, estilos en **SCSS**, botones de cotización que abren WhatsApp con el mensaje ya escrito y un formulario de contacto que envía las solicitudes directamente al correo de la empresa.

---

## Tabla de contenido

1. [Características](#características)
2. [Tecnologías](#tecnologías)
3. [Requisitos previos](#requisitos-previos)
4. [Instalación y ejecución](#instalación-y-ejecución)
5. [Configuración](#configuración)
6. [Estructura del proyecto](#estructura-del-proyecto)
7. [Descripción de los componentes](#descripción-de-los-componentes)
8. [Estilos globales y tipografía](#estilos-globales-y-tipografía)
9. [Cómo personalizar el contenido](#cómo-personalizar-el-contenido)
10. [Botones de WhatsApp](#botones-de-whatsapp)
11. [Formulario de contacto](#formulario-de-contacto)
12. [Imágenes y favicon](#imágenes-y-favicon)
13. [Comandos disponibles](#comandos-disponibles)
14. [Compilación y despliegue](#compilación-y-despliegue)
15. [Seguridad](#seguridad)
16. [Solución de problemas](#solución-de-problemas)
17. [Próximas mejoras](#próximas-mejoras)
18. [Licencia y autoría](#licencia-y-autoría)

---

## Características

- Diseño de una sola página (*landing page*) con navegación por secciones y desplazamiento suave.
- Encabezado fijo con el logo de la empresa y menú de navegación.
- Sección principal (*hero*) con el mensaje central de la empresa y llamadas a la acción.
- **Cinta de marcas** en movimiento continuo (HP, Kyocera, Epson, Canon, Samsung, Acer y Lenovo), de derecha a izquierda y en bucle infinito. Se pausa al pasar el mouse.
- Sección de **servicios**: reparación de impresoras, mantenimiento de equipos de cómputo, alquiler y venta de impresoras.
- Sección de **suministros**: tóner original, genérico y recargado, y papelería sobre pedido.
- Botón **"Cotizar"** en cada tarjeta de servicios y suministros, que abre WhatsApp con el mensaje de cotización ya escrito.
- **Botón flotante de WhatsApp** visible mientras se recorre la página.
- Sección de **equipo** para generar confianza, con foto o iniciales de cada integrante.
- Sección de **contacto** con datos de la empresa y formulario que envía el mensaje por correo.
- Formulario con validaciones (nombre, correo, teléfono, servicio y mensaje) y protección básica contra spam.
- Iconos de línea en SVG, sobrios y profesionales, sin dependencias externas.
- Tipografía **Montserrat** en todo el sitio.
- Diseño adaptable (*responsive*) a computador, tablet y celular.
- Datos de contacto centralizados en un único archivo de configuración.
- Código documentado en español para facilitar el mantenimiento.

---

## Tecnologías

| Tecnología | Uso |
|---|---|
| [Angular 18](https://angular.dev) | Framework principal (componentes standalone, `@for`, `@if`, `@switch`, signals) |
| TypeScript | Lógica de los componentes |
| SCSS | Estilos y variables de diseño |
| CSS Animations | Cinta de marcas y efecto del botón flotante |
| Reactive Forms | Formulario de contacto y validaciones |
| [Web3Forms](https://web3forms.com) | Servicio que reenvía los mensajes del formulario al correo |
| [Google Fonts](https://fonts.google.com/specimen/Montserrat) | Tipografía Montserrat |
| SVG en línea | Iconos de la página |

---

## Requisitos previos

- **Node.js** 18.19 o superior (se recomienda la versión 20 LTS).
- **npm** (se instala junto con Node.js).
- **Angular CLI 18**.
- Una cuenta gratuita en Web3Forms para obtener la *Access Key* del formulario.

Verifica tus versiones:

```bash
node -v
npm -v
```

Instala Angular CLI de forma global:

```bash
npm install -g @angular/cli@18
ng version
```

---

## Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/TU-USUARIO/vu-suministros-landing-page.git
   cd vu-suministros-landing-page
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Configura los datos de contacto (ver la sección [Configuración](#configuración)).

4. Inicia el servidor de desarrollo:

   ```bash
   ng serve
   ```

5. Abre el navegador en `http://localhost:4200`. La página se recarga automáticamente al guardar cambios.

---

## Configuración

Todos los datos de contacto viven en un único archivo:

**`src/app/config/contacto.ts`**

```ts
// Solo números, con indicativo de Colombia (57) y sin el signo +
export const NUMERO_WHATSAPP = '57XXXXXXXXXX';

// Teléfono tal como se mostrará en pantalla
export const TELEFONO_VISIBLE = '+57 XXX XXX XXXX';

export const CORREO = 'correo@ejemplo.com';
export const DIRECCION = 'Tu dirección, Ciudad';
export const HORARIO = 'Lunes a viernes: 8:00 a.m. - 6:00 p.m.';

// Clave de Web3Forms para recibir los mensajes del formulario por correo
export const WEB3FORMS_ACCESS_KEY = 'PEGA_AQUI_TU_ACCESS_KEY';

// Función que arma un enlace de WhatsApp con el mensaje ya escrito
export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}
```

| Elemento | Descripción | Dónde se usa |
|---|---|---|
| `NUMERO_WHATSAPP` | Número de WhatsApp en formato internacional, solo dígitos | Botón flotante y botones "Cotizar" |
| `TELEFONO_VISIBLE` | Teléfono con formato legible | Sección de contacto |
| `CORREO` | Correo público de la empresa | Sección de contacto |
| `DIRECCION` | Dirección del local | Sección de contacto |
| `HORARIO` | Horario de atención | Sección de contacto |
| `WEB3FORMS_ACCESS_KEY` | Clave del servicio que envía el formulario por correo | Formulario de contacto |
| `enlaceWhatsApp()` | Genera el enlace de WhatsApp con un mensaje prellenado | Botón flotante y botones "Cotizar" |

> **Importante:** reemplaza los valores de ejemplo por los reales antes de publicar la página.

### Cómo obtener la Access Key de Web3Forms

1. Entra a [web3forms.com](https://web3forms.com).
2. Escribe el correo donde quieres **recibir** las solicitudes de los clientes.
3. Recibirás la *Access Key* en ese correo.
4. Pégala en `WEB3FORMS_ACCESS_KEY`.

Revisa en el sitio de Web3Forms las condiciones vigentes del plan gratuito.

---

## Estructura del proyecto

```
vu-suministros-landing-page/
├── public/
│   └── img/
│       ├── favicon-vu-2.png        # Favicon de la página
│       ├── logo-vu.png             # Logo del header
│       ├── marcas/                 # (Opcional) Logos de las marcas
│       └── equipo/                 # (Opcional) Fotos del equipo
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── header/             # Barra superior con logo y menú
│   │   │   ├── hero/               # Sección principal
│   │   │   ├── marcas/             # Cinta animada de marcas
│   │   │   ├── servicios/          # Tarjetas de servicios con botón "Cotizar"
│   │   │   ├── suministros/        # Tarjetas de suministros con botón "Cotizar"
│   │   │   ├── equipo/             # Presentación del equipo
│   │   │   ├── contacto/           # Datos de contacto y formulario
│   │   │   ├── footer/             # Pie de página
│   │   │   ├── icono/              # Componente reutilizable de iconos SVG
│   │   │   └── whatsapp-flotante/  # Botón flotante de WhatsApp
│   │   ├── config/
│   │   │   └── contacto.ts         # Datos de contacto y enlace de WhatsApp
│   │   ├── app.component.ts        # Componente raíz: ordena las secciones
│   │   └── app.component.html
│   ├── index.html                  # Favicon y carga de la fuente Montserrat
│   └── styles.scss                 # Estilos globales (colores, botones, tipografía)
├── angular.json
├── package.json
└── README.md
```

---

## Descripción de los componentes

Cada sección de la página es un componente independiente. El componente raíz (`app.component`) los coloca en este orden:

```html
<app-header />
<main>
  <app-hero />
  <app-marcas />
  <app-servicios />
  <app-suministros />
  <app-equipo />
  <app-contacto />
</main>
<app-footer />
<app-whatsapp-flotante />
```

| Componente | Descripción |
|---|---|
| `HeaderComponent` | Barra fija superior con el logo (enlace a `#inicio`) y el menú de navegación (Servicios, Suministros, Equipo, Contacto). En pantallas menores a 700 px el menú se oculta. |
| `HeroComponent` | Mensaje principal sobre fondo degradado verde-azul, con los botones "Solicitar servicio" y "Ver suministros". |
| `MarcasComponent` | Cinta en movimiento con las marcas que atiende la empresa. Muestra el nombre en texto o el logo si se configura. |
| `ServiciosComponent` | Genera una tarjeta por cada servicio de una lista definida en el `.ts`, usando `@for`. Cada tarjeta incluye un botón "Cotizar". |
| `SuministrosComponent` | Igual que servicios, para las categorías de tóner y papelería. Soporta una etiqueta opcional (por ejemplo, "Sobre pedido"). |
| `EquipoComponent` | Tarjetas con foto, nombre, cargo y descripción de cada integrante. Si no hay foto, muestra las iniciales sobre el degradado de la marca. |
| `ContactoComponent` | Muestra los datos de la empresa y el formulario reactivo con validaciones y envío por correo. |
| `FooterComponent` | Pie de página con el nombre de la empresa y el año, que se calcula automáticamente. |
| `IconoComponent` | Dibuja un icono SVG según el nombre recibido: `<app-icono nombre="impresora" />`. |
| `WhatsappFlotanteComponent` | Botón circular verde fijo en la esquina inferior derecha, con un anillo animado y un mensaje al pasar el mouse. |

### Iconos disponibles

`llave`, `monitor`, `impresora`, `etiqueta`, `original`, `dinero`, `recarga`, `gota`, `telefono`, `correo`, `ubicacion`, `reloj`, `whatsapp`.

El icono toma el tamaño de la letra del elemento que lo contiene (`font-size`) y su color (`color`), por lo que se ajusta con CSS normal.

---

## Estilos globales y tipografía

Los estilos globales están en **`src/styles.scss`** y definen la identidad visual mediante variables CSS:

```scss
:root {
  --color-verde: #1fa67a;
  --color-azul: #1e6fd9;
  --degradado: linear-gradient(135deg, var(--color-verde), var(--color-azul));
  --color-texto: #1f2937;
  --color-fondo: #ffffff;
  --color-fondo-suave: #f3f7fa;
  --radio: 12px;
  --ancho-max: 1100px;
}
```

Para cambiar los colores de toda la página, edita estas variables. Los componentes las usan con `var(--nombre)`.

También define:

- **Clase `.contenedor`:** centra el contenido y limita su ancho.
- **Clases de botones:** `.boton` (base), `.boton-principal` (degradado), `.boton-secundario` (contorno blanco), `.boton-contorno` (contorno de color, usado en "Cotizar") y `.boton-pequeno` (versión compacta).
- **Desplazamiento suave** al hacer clic en el menú.
- **Margen de anclaje** (`scroll-margin-top`) para que el header fijo no tape el título de la sección a la que se salta.

### Tipografía

La fuente **Montserrat** se carga desde Google Fonts en `src/index.html` (pesos 400, 500, 600, 700 y 800) y se aplica al `body` en `styles.scss`. Los campos de formulario y botones heredan la fuente con la regla `font-family: inherit`.

---

## Cómo personalizar el contenido

### Agregar o editar un servicio

Abre `src/app/components/servicios/servicios.component.ts` y modifica la lista:

```ts
readonly servicios: Servicio[] = [
  {
    icono: 'llave',
    titulo: 'Reparación de impresoras',
    descripcion: 'Diagnóstico y reparación de impresoras de todas las marcas y tipos.',
  },
  // Agrega un nuevo bloque aquí
];
```

La página genera la tarjeta, con su botón "Cotizar", automáticamente.

### Agregar o editar un suministro

Es igual, en `src/app/components/suministros/suministros.component.ts`. Puedes usar el campo opcional `etiqueta` para mostrar un distintivo, como "Sobre pedido".

### Agregar o quitar una marca

Edita la lista `marcas` en `src/app/components/marcas/marcas.component.ts`:

```ts
readonly marcas: Marca[] = [
  { nombre: 'HP' },
  { nombre: 'EPSON', logo: 'img/marcas/epson.svg' }, // con logo
];
```

Si una marca tiene la propiedad `logo`, se muestra la imagen; si no, se muestra el nombre en texto. Los logos son marcas registradas de sus propietarios: descárgalos desde los sitios oficiales de cada marca y revisa sus condiciones de uso. Lo ideal es usar archivos SVG, o PNG con fondo transparente, guardados en `public/img/marcas/`.

### Ajustar la velocidad de la cinta de marcas

En `marcas.component.ts` cambia `segundosPorMarca` (por defecto `4`). Un valor mayor hace la cinta más lenta. La velocidad se mantiene igual aunque agregues o quites marcas.

### Agregar o editar integrantes del equipo

Edita la lista `equipo` en `src/app/components/equipo/equipo.component.ts`:

```ts
{
  nombre: 'Nombre Apellido',
  cargo: 'Técnico en impresoras',
  descripcion: 'Frase corta sobre su experiencia.',
  foto: 'img/equipo/persona-1.jpg', // opcional
},
```

Guarda las fotos en `public/img/equipo/`. Lo ideal son imágenes cuadradas (por ejemplo, 400 × 400 px) y livianas. Antes de publicarlas, confirma con cada persona que está de acuerdo en que su foto y nombre aparezcan en la página.

### Agregar un icono nuevo

1. Añade el nombre al tipo `NombreIcono` en `icono.component.ts`.
2. Agrega un bloque `@case ('nombre')` con el dibujo SVG en `icono.component.html`.

### Cambiar las opciones del formulario

Edita la lista `opciones` en `contacto.component.ts`.

### Cambiar los textos principales

Los textos del hero están en `hero.component.html` y los del footer en `footer.component.html`.

---

## Botones de WhatsApp

La página tiene dos tipos de botones que abren WhatsApp con un mensaje ya escrito. Ambos usan la función `enlaceWhatsApp()` y el número definido en `NUMERO_WHATSAPP`.

### Botones "Cotizar"

Aparecen en cada tarjeta de servicios y de suministros. El mensaje se arma con el nombre del elemento. Por ejemplo, para "Reparación de impresoras" se abre el chat con: *"Hola, quisiera cotizar el servicio de: Reparación de impresoras."*

Para cambiar la redacción, edita el método `enlaceCotizar()` en `servicios.component.ts` o en `suministros.component.ts`.

### Botón flotante

Es un círculo verde fijo en la esquina inferior derecha que acompaña al visitante mientras recorre la página. Al pasar el mouse muestra el mensaje "¿Necesitas ayuda? Escríbenos". Tiene un anillo animado que se desactiva automáticamente si el dispositivo del cliente tiene activada la opción de reducir movimiento.

Para cambiar el mensaje con el que se abre el chat, edita la propiedad `enlace` en `whatsapp-flotante.component.ts`.

---

## Formulario de contacto

El formulario solicita:

| Campo | Validación |
|---|---|
| Nombre | Obligatorio, mínimo 3 caracteres |
| Correo electrónico | Obligatorio, formato de correo válido |
| Teléfono / WhatsApp | Obligatorio, solo números, espacios o `+`, entre 7 y 15 caracteres |
| ¿Qué necesitas? | Obligatorio, lista desplegable |
| Mensaje | Obligatorio, mínimo 10 caracteres |

### Cómo funciona el envío

1. El cliente completa el formulario y presiona **Enviar mensaje**.
2. Si hay errores, se muestran en rojo bajo cada campo y no se envía nada.
3. Si todo es válido, la página envía los datos a la API de Web3Forms (`https://api.web3forms.com/submit`) mediante una petición `POST`.
4. Web3Forms reenvía un correo a la dirección registrada, con el nombre, correo, teléfono, servicio y mensaje del cliente. El asunto es `Nueva solicitud web: <servicio>`.
5. Al responder ese correo, la respuesta llega directamente al cliente.
6. La pantalla muestra un mensaje de éxito (verde) o de error (rojo), y el botón se desactiva mientras se envía.

### Protección anti-spam

El formulario incluye un campo trampa (*honeypot*) llamado `botcheck`, oculto para las personas. Si un robot lo marca, el envío se ignora.

---

## Imágenes y favicon

Los archivos estáticos viven en la carpeta `public/`. Angular los publica en la raíz del sitio, por eso las rutas empiezan en `img/` y no incluyen `public`.

| Archivo | Uso | Referencia |
|---|---|---|
| `public/img/favicon-vu-2.png` | Icono de la pestaña del navegador | `src/index.html` |
| `public/img/logo-vu.png` | Logo del header | `header.component.html` |
| `public/img/marcas/` | Logos de las marcas (opcional) | `marcas.component.ts` |
| `public/img/equipo/` | Fotos del equipo (opcional) | `equipo.component.ts` |

Para cambiar el logo, reemplaza el archivo conservando el nombre o actualiza la ruta en `header.component.html`. La altura del logo se ajusta en `header.component.scss` (clase `.header__logo-img`, por defecto `46px`).

---

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm install` | Instala las dependencias del proyecto |
| `ng serve` | Servidor de desarrollo en `http://localhost:4200` |
| `ng build` | Compila el proyecto para producción |
| `ng generate component components/nombre --skip-tests` | Crea un componente nuevo |

---

## Compilación y despliegue

Para generar la versión de producción:

```bash
ng build
```

Los archivos finales quedan en `dist/vu-suministros-landing-page/browser/`. Esa carpeta es la que se sube al hosting.

Como la landing no tiene servidor propio (es solo HTML, CSS y JavaScript), puede publicarse en cualquier hosting estático:

- **Netlify o Vercel:** conecta el repositorio de GitHub, usa `ng build` como comando de compilación y `dist/vu-suministros-landing-page/browser` como carpeta de publicación.
- **GitHub Pages:** compila indicando la ruta base del repositorio y publica el contenido de la carpeta `browser`:

  ```bash
  ng build --base-href /vu-suministros-landing-page/
  ```

- **Hosting tradicional (cPanel u otro):** sube el contenido de la carpeta `browser` a la carpeta pública del dominio (por ejemplo, `public_html`).

Al desplegar, confirma que las rutas de las imágenes (`img/...`) carguen correctamente, que los botones de WhatsApp abran el chat con el número correcto y que el formulario envíe un correo de prueba.

---

## Seguridad

- La *Access Key* de Web3Forms queda visible en el código que descarga el navegador. Es normal en esta herramienta, ya que su función es solo reenviar mensajes a tu correo, y por eso el formulario incluye el campo anti-spam. Revisa en el panel de Web3Forms las opciones de protección disponibles.
- No guardes en el repositorio contraseñas, claves privadas ni tokens de otros servicios.
- Antes de subir el proyecto, confirma qué datos reales de contacto (teléfono, correo, dirección) quieres hacer públicos en el repositorio. Si el repositorio es público, esos valores serán visibles para cualquiera.
- Los logos de las marcas y las fotos del equipo deben usarse con autorización de sus propietarios.

---

## Solución de problemas

| Problema | Posible causa y solución |
|---|---|
| El favicon o el logo no aparecen | Verifica que la carpeta `img` esté dentro de `public` y que la extensión coincida con la del código. Reinicia `ng serve` y haz recarga forzada (Ctrl + Shift + R). |
| El formulario no recibe estilos | Confirma que `contacto.component.ts` use `styleUrl: './contacto.component.scss'` y que el `.scss` tenga el bloque completo de estilos. |
| Error `app-icono is not a known element` | Falta agregar `IconoComponent` al arreglo `imports` del componente que lo usa. |
| Error `app-whatsapp-flotante is not a known element` | Falta importar `WhatsappFlotanteComponent` en `app.component.ts` y agregarlo al arreglo `imports`. |
| El botón flotante de WhatsApp no aparece | Verifica que `<app-whatsapp-flotante />` esté en `app.component.html`, fuera de `<main>`, y que no haya errores rojos en la terminal de `ng serve`. |
| Error `Property 'destacado' does not exist` | El HTML de `servicios` aún usa `[class.tarjeta--destacada]`. Déjalo como `<article class="tarjeta">`. |
| Los botones "Cotizar" no se alinean abajo | Revisa que `.tarjeta` tenga `display: flex` y `flex-direction: column`, y que exista el bloque `.tarjeta__accion` en el `.scss`. |
| La cinta de marcas se corta o deja huecos | Verifica que el HTML repita el grupo de marcas dos veces y que `.marcas__pista` tenga la animación `desplazar` en el `.scss`. |
| El formulario muestra error al enviar | Revisa que `WEB3FORMS_ACCESS_KEY` sea la real, que haya conexión a internet y que la clave esté activa en Web3Forms. |
| Los correos no llegan | Revisa la carpeta de spam y confirma que el correo registrado en Web3Forms sea el correcto. |
| WhatsApp dice que el número no es válido | Verifica `NUMERO_WHATSAPP`: solo dígitos, con indicativo (57) y sin `+`. |
| La fuente no cambia | Confirma que las líneas de Google Fonts estén en `index.html` y recarga con Ctrl + Shift + R. |
| Los cambios en `index.html` no se ven | Detén `ng serve` con Ctrl + C y vuelve a iniciarlo. |

---

## Próximas mejoras

- Menú adaptado para celular (actualmente el menú se oculta en pantallas menores a 700 px).
- Cifras de la empresa y testimonios de clientes.
- Metaetiquetas para SEO y vista previa al compartir en redes.
- Integración con el backend de la empresa para guardar las solicitudes.

---

## Licencia y autoría

Proyecto desarrollado para **VU Suministros & Servicios**. Todos los derechos reservados.

Desarrollado por: _(Marcos Fontanilla)_.
