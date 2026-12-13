/* HISTORIA - arma los capitulos con sus fotos y el aparecer al hacer scroll */

/* ---------- Secciones de fotos ---------- */
(function historia(){
  const tl = $('#timeline');
  const cam = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/></svg>';
  SECCIONES.forEach((sec, idx) => {
    const art = document.createElement('article');
    art.className = 'capitulo reveal' + (sec.destacado ? ' destacado' : '');
    art.innerHTML = `
      <div class="num">${String(idx+1).padStart(2,'0')}</div>
      <div class="cap-card">
        <h3>${sec.titulo}</h3>
        ${sec.fecha ? `<span class="fecha">${sec.fecha}</span>` : ''}
        ${sec.destacado ? `<div><span class="badge">${sec.destacado}</span></div>` : ''}
        <p class="txt">${sec.texto}</p>
        <div class="galeria"></div>
      </div>`;
    const gal = art.querySelector('.galeria');
    for (let n=1; n<=sec.fotos; n++){
      const fig = document.createElement('figure'); fig.className = 'polaroid';
      fig.style.setProperty('--rot', ((n*37 + idx*13) % 7 - 3) + 'deg');
      const frame = document.createElement('div'); frame.className = 'frame';
      const img = document.createElement('img'); img.loading = 'lazy'; img.alt = `${sec.titulo}, foto ${n}`;
      frame.appendChild(img); fig.appendChild(frame);
      const cap = document.createElement('figcaption'); cap.textContent = sec.pies[n-1] || ''; fig.appendChild(cap);
      gal.appendChild(fig);
      const base = `fotos/${sec.carpeta}/${n}`;
      cargar(img, base,
        () => fig.classList.add('ok'),
        () => { frame.innerHTML = `<div class="ph">${cam}<span>Foto ${n}</span><small>${base}.jpg</small></div>`; });
    }
    tl.appendChild(art);
  });
})();

/* ---------- Aparecer al hacer scroll ---------- */
(function reveal(){
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
