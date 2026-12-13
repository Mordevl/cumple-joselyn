/* PORTADA - contador de dias, brillitos, estrellas y decoraciones */

/* ---------- Contador ---------- */
(function contador(){
  const ini = new Date(FECHA_CLAVE.a, FECHA_CLAVE.m-1, FECHA_CLAVE.d);
  const hoy = new Date(); const h = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  let meses = (h.getFullYear()-ini.getFullYear())*12 + (h.getMonth()-ini.getMonth());
  let dias = h.getDate() - ini.getDate();
  if (dias < 0){ meses--; dias += new Date(h.getFullYear(), h.getMonth(), 0).getDate(); }
  const total = Math.round((h - ini) / 86400000);
  $('#cMeses').textContent = Math.max(0, meses);
  $('#cDias').textContent = Math.max(0, dias);
  $('#cTotal').textContent = Math.max(0, total).toLocaleString('es-CO');
})();

/* ---------- Brillitos de la portada y estrellas del final ---------- */
(function deco(){
  const hero = $('.hero');
  for (let i=0;i<20;i++){
    const s = document.createElement('span'); s.className = 'sparkle'; s.textContent = '✦'; s.setAttribute('aria-hidden','true');
    s.style.cssText = `left:${Math.random()*96}%;top:${Math.random()*92}%;font-size:${10+Math.random()*18}px;animation-delay:${-Math.random()*3}s;color:${['#A8D4F7','#6FB1EE','#D6A26A'][i%3]}`;
    hero.appendChild(s);
  }
  const st = $('#stars');
  for (let i=0;i<80;i++){
    const s = document.createElement('span'); s.className = 'star'; const z = Math.random()*2.5+1;
    s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;width:${z}px;height:${z}px;animation-delay:${-Math.random()*4}s`;
    st.appendChild(s);
  }
  document.querySelectorAll('img.decor').forEach(img => cargar(img, img.dataset.src, null, el => el.remove()));
})();
