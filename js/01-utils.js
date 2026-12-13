/* UTILES - atajos compartidos por el resto de archivos */

const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const $ = s => document.querySelector(s);
const REDUCIDO = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Carga de imágenes probando extensiones ---------- */
function cargar(img, base, onOk, onFail){
  let i = 0;
  img.onload = () => onOk && onOk(img);
  img.onerror = () => { i++; if (i < EXTENSIONES.length) img.src = base + '.' + EXTENSIONES[i]; else onFail && onFail(img); };
  img.src = base + '.' + EXTENSIONES[0];
}
