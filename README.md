# Al Toque · Minimarket Sarahi «Señor de Huanca»

Sistema web del proyecto **Al Toque** (curso Herramientas de Prototipado, UTP Arequipa, 2026-2).
Tiene tres vistas que comparten los mismos datos en tiempo real:

| Vista | Dónde se usa | Enlace |
|---|---|---|
| **Cliente** (morado `#6A3FA0`) | Celular, se instala como app | `https://jhonkeev.github.io/al-toque/#cliente` |
| **Cajero** (verde `#0F7A52`) | Computadora del mostrador | `https://jhonkeev.github.io/al-toque/#cajero` |
| **Dueño** (azul `#23406E`) | Computadora de la administradora | `https://jhonkeev.github.io/al-toque/#dueno` |

Al Toque **nunca cobra**: solo registra si el cliente pagó en efectivo, con POS o con el QR de Yape/Plin del mostrador.

## Datos de prueba

- Cliente: Juan Pérez, código **AT-4821** (o celular 987 654 321), contraseña `1234`, 1,250 puntos.
- Cajera: **Avigail**, PIN `1234`.
- Administradora: **Sra. Kelly Díaz La Cita**, clave `2026`.
- Catálogo real: 579 productos en 15 categorías. Los apartados duran 2 horas y el primero sale **R-315**.

Antes de cada demostración: vista del dueño › Configuración › **Reiniciar datos de prueba**.

**Colores en vivo:** en vista del dueño › Configuración › **Colores de la tienda** se cambia el color de cada vista (con su contraste WCAG). Al guardar, el cambio llega al instante a todos los dispositivos; «Volver a los colores originales» lo deshace.

## Instalar la app del cliente en el celular

- **Android (Chrome):** abre el enlace del cliente › menú ⋮ › **Agregar a la pantalla principal** (o **Instalar app**).
- **iPhone (Safari):** abre el enlace › botón Compartir › **Agregar a inicio**.

## Cómo está hecho

| Parte | Tecnología |
|---|---|
| Interfaz de las 3 vistas | HTML, CSS y JavaScript (sin frameworks) |
| Datos en tiempo real | Firebase Cloud Firestore 10.12.2 (plan gratuito Spark), incluido en `js/lib` |
| App instalable | Web App Manifest (PWA) |
| Código QR | qrcodejs 1.0.0 (MIT), incluido en `js/lib` |
| Publicación | GitHub Pages |

```
index.html              Página única; la vista se elige con #cliente, #cajero o #dueno
css/estilos.css         Tokens de color y tipografía del design system (Poppins / Inter)
js/catalogo.js          Catálogo real y rutas de las fotos
js/app.js               Pantallas, reglas (puntos, apartados, cupones, stock) y modo de pruebas
js/nube.js              Conexión con Firestore
js/firebase-config.js   Configuración del proyecto de Firebase
firestore.rules         Reglas de seguridad para la demostración
img/                    Logo, íconos de la app y fotos de productos
```

Si `js/firebase-config.js` no tiene configuración, el sistema funciona igual pero solo dentro de un navegador
(las pestañas se sincronizan entre sí, no entre dispositivos).

## Equipo

Jhon Kevin Merma Vilca y Jose Alonso Roque Cahuana. Docente: Ing. Johnny Tomas Astete Llerena.
