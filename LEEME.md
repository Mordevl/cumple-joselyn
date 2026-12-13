# Página de cumpleaños para Joselyn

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
- Si una sección tiene más o menos de 4 fotos, cambia `fotos: 4` en `index.html` (busca `EDITA AQUÍ`).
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
- Ojo: el modo video solo funciona ya publicado en GitHub Pages; si abres el `index.html`
  directo desde tu carpeta, el navegador lo bloquea y verás el ramo 3D.

## 4. Publicar en GitHub Pages (cuenta mordevl)
1. Entra a github.com **con la cuenta mordevl** y crea un repositorio nuevo llamado `cumple-joselyn`,
   **público** y **vacío** (sin README, sin .gitignore, sin licencia).
2. En esta carpeta, haz doble clic en **`publicar.bat`**. Hace el commit y el push.
   Si se abre una ventana de GitHub para iniciar sesión, entra con **mordevl**.
3. Ve a `https://github.com/mordevl/cumple-joselyn/settings/pages`, en "Source" elige
   **Deploy from a branch**, rama `main`, carpeta `/ (root)` y dale **Save**.
4. En uno o dos minutos la página queda en: `https://mordevl.github.io/cumple-joselyn/`

Para actualizarla después de poner fotos o imágenes, vuelve a hacer doble clic en `publicar.bat`.

## Ojo con la privacidad
La fecha de la entrada es un detalle bonito, pero **no es una contraseña de verdad**: la respuesta y las fotos
se pueden ver en el código y en el repositorio. Con una cuenta gratis, GitHub Pages solo funciona con
repositorios públicos, así que cualquiera que encuentre el repositorio puede ver las fotos.
Comparte el link solo con ella y no subas nada que no quieras que otros vean.
