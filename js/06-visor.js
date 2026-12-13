/* VISOR - abrir fotos en grande, con flechas y teclado */

/* ---------- Visor de fotos ---------- */
(function lightbox(){
  const lb = $('#lb'), lbImg = $('#lbImg'); let lista = [], i = 0;
  const show = () => { lbImg.src = lista[i].src; lbImg.alt = lista[i].alt; };
  document.addEventListener('click', e => {
    const fig = e.target.closest('.polaroid.ok'); if (!fig) return;
    lista = [...document.querySelectorAll('.polaroid.ok img')]; i = lista.indexOf(fig.querySelector('img'));
    show(); lb.classList.add('open');
  });
  const close = () => lb.classList.remove('open');
  const mover = d => { i = (i + d + lista.length) % lista.length; show(); };
  $('#lbClose').onclick = close; $('#lbPrev').onclick = e => { e.stopPropagation(); mover(-1); }; $('#lbNext').onclick = e => { e.stopPropagation(); mover(1); };
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') mover(-1); if (e.key === 'ArrowRight') mover(1); });
})();
