# Página de cumpleaños para Joselyn

Página estática, sin dependencias ni compilación. Se publica tal cual en GitHub Pages:
`https://mordevl.github.io/cumple-joselyn/`

---

## Estructura

```
cumple-joselyn/
├── index.html              solo el HTML (173 líneas). No tiene CSS ni JS adentro.
├── css/                    un archivo por sección. El número = orden de carga.
│   ├── 01-base.css         variables de color, reset, tipografía, lienzo de efectos
│   ├── 02-entrada.css      la puerta con la pregunta de la fecha
│   ├── 03-portada.css      título, contador, brillitos, decoraciones
│   ├── 04-historia.css     línea de tiempo, capítulos, polaroids
│   ├── 05-tarjeta.css      tarjeta 3D: caras, holograma, mensaje final
│   ├── 06-flores.css       terminal y lienzos del ramo ASCII
│   ├── 07-visor.css        visor de fotos (lightbox)
│   └── 08-tema-vidrio.css  ⚠ va de ÚLTIMO: reescribe el look de todo lo anterior
├── js/                     un archivo por sección. El número = orden de ejecución.
│   ├── 00-config.js        ⭐ TODO lo editable: textos, fotos, fecha, mensajes
│   ├── 01-utils.js         atajos que usan los demás ($, MESES, cargar, REDUCIDO)
│   ├── 02-fx.js            estrellas y destellos (expone FX.burst y FX.lluvia)
│   ├── 03-entrada.js       valida la fecha y abre la página
│   ├── 04-portada.js       contador de días, brillitos, estrellas
│   ├── 05-historia.js      arma los capítulos y el aparecer al hacer scroll
│   ├── 06-visor.js         abrir fotos en grande, flechas y teclado
│   ├── 07-flores.js        ramo 3D en ASCII + mensajes que se escriben solos
│   └── 08-tarjeta.js       tarjeta 3D: grosor, giro libre, inercia, giroscopio
├── fotos/                  las fotos, una carpeta por sección
├── img/                    tarjeta, reverso, ícono y decoraciones
├── video/                  opcional: ramo.mp4
├── publicar.bat            doble clic para subir los cambios
└── .nojekyll               le dice a GitHub Pages que no procese nada
```

### Dos cosas que hay que respetar

1. **El orden de los archivos importa.** Los `<link>` y los `<script>` de `index.html` están
   numerados a propósito. Si agregas un archivo nuevo, ponlo en el número que le corresponda y
   agrégalo también en `index.html`.
2. **`08-tema-vidrio.css` pisa a los demás.** Si cambias un color o un borde en, digamos,
   `04-historia.css` y no ves el cambio, es porque `08-tema-vidrio.css` lo está reescribiendo
   más abajo. Busca el selector ahí.

Los `.js` son scripts normales (no módulos): comparten variables entre ellos, por eso
`00-config.js` tiene que cargar primero.

### Dónde cambio cada cosa

| Quiero… | Archivo |
|---|---|
| Cambiar textos, fechas, cuántas fotos, pies de foto | `js/00-config.js` |
| Cambiar la fecha de la entrada | `js/00-config.js` → `FECHA_CLAVE` |
| Cambiar los mensajes que se escriben bajo el ramo | `js/00-config.js` → `MENSAJES_RAMO` |
| Cambiar los colores de las flores | `js/00-config.js` → `COLORES_RAMO` |
| Agregar o quitar una sección de fotos | `js/00-config.js` → `SECCIONES` (y crea la carpeta en `fotos/`) |
| Cambiar la paleta de colores de la página | `css/01-base.css` → `:root` |
| Tocar el look de vidrio (fondos, bordes, blur) | `css/08-tema-vidrio.css` |

### Ver los cambios antes de publicar

El ramo en video y algunos efectos necesitan `http://`, no `file://`. Con Node instalado:

```
npx --yes serve .
```

y abre la dirección que te imprima.

---

## 1. Pon tus fotos

Cada sección tiene su carpeta dentro de `fotos/`. Nombra las fotos 1, 2, 3, 4…

| Sección | Carpeta |
|---|---|
| Primera salida | `fotos/primera-salida/` |
| Segunda salida | `fotos/segunda-salida/` |
| Tercera salida | `fotos/tercera-salida/` |
| El día de entrenamiento | `fotos/entrenamiento/` |
| El jueves que me enamoré de ti | `fotos/jueves/` |
| Evento del sofá | `fotos/sofa/` |

- Formatos: `.jpg`, `.jpeg`, `.png` o `.webp`. Las fotos HEIC del iPhone no se ven en el navegador: conviértelas a JPG primero.
- Si una sección tiene más o menos de 4 fotos, cambia `fotos: 4` en `js/00-config.js`.
- Ahí mismo puedes cambiar los textos, poner la fecha de cada salida y escribir un pie para cada foto (`pies: ['texto 1', 'texto 2']`).
- Te recomiendo que cada foto pese menos de 1 o 2 MB para que la página cargue rápido.

## 2. Tus imágenes (carpeta `img/`)

- `img/tarjeta.webp` (o .png / .jpg) → la imagen del **frente** de la tarjeta 3D del final.
  Si no hay imagen, la tarjeta muestra un aviso.
- `img/reverso.jpg` (o .png / .webp) → la imagen del **reverso**. Si no la pones, el reverso queda
  con el diseño azul con la "J".
- `img/decor-1.png` y `img/decor-2.png` → imágenes decorativas opcionales que flotan
  en las esquinas de la portada (abajo a la izquierda y arriba a la derecha). Lo mejor es usar PNG con fondo transparente.
  Si no las pones, simplemente no se muestran.

## 3. (Opcional) Ramo desde un video, estilo TikTok

Si pones un video de flores en `video/ramo.mp4` (también sirve `.webm`), la página lo convierte en
ASCII a color en vivo dentro de la ventana de terminal. Si no hay video, se muestra el ramo 3D.

- Lo ideal: flores sobre **fondo negro u oscuro** (el fondo oscuro desaparece y solo quedan las flores).
- Corto (5 a 15 segundos), en vertical o cuadrado, y de menos de 10 MB para que cargue rápido.
- No tiene que tener sonido (se reproduce en silencio y en bucle).
- Ojo: el modo video solo funciona servido por `http://` (ya publicado, o con el `npx serve` de arriba).
  Si abres el `index.html` directo desde tu carpeta, el navegador lo bloquea y verás el ramo 3D.

## 4. Publicar

GitHub Pages ya está configurado en este repo: rama `main`, carpeta `/ (root)`.
**Publicar = hacer push.** Doble clic en `publicar.bat` y en uno o dos minutos la página
queda actualizada en `https://mordevl.github.io/cumple-joselyn/`.

Si alguna vez hay que reconfigurarlo: `https://github.com/mordevl/cumple-joselyn/settings/pages`
→ Source: **Deploy from a branch**, rama `main`, carpeta `/ (root)`.

## Ojo con la privacidad

La fecha de la entrada es un detalle bonito, pero **no es una contraseña de verdad**: la respuesta y las fotos
se pueden ver en el código y en el repositorio. Con una cuenta gratis, GitHub Pages solo funciona con
repositorios públicos, así que cualquiera que encuentre el repositorio puede ver las fotos.
Comparte el link solo con ella y no subas nada que no quieras que otros vean.
