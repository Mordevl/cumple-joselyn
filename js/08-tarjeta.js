/* TARJETA 3D - grosor, giro libre, inercia y giroscopio */

/* ---------- Tarjeta 3D (con grosor, giro libre e inercia) ---------- */
(function tarjeta3D(){
  const stage = $('#stage'), card = $('#card'), front = $('#cardFront');
  cargar($('#cardImg'), $('#cardImg').dataset.src, null, img => { img.remove(); front.classList.add('sin-imagen'); });
  // Reverso: si pones img/reverso.jpg se usa esa imagen; si no, queda el diseño propio
  cargar($('#backImg'), 'img/reverso', () => $('.face.back').classList.add('con-imagen'), img => img.remove());

  // Grosor: capas entre el frente y el reverso
  const CAPAS = 12, GROSOR = 6;
  for (let k=0; k<CAPAS; k++){
    const l = document.createElement('div'); l.className = 'layer slice';
    l.style.transform = `translateZ(${(-GROSOR/2 + k*GROSOR/(CAPAS-1)).toFixed(2)}px)`;
    card.insertBefore(l, card.firstChild);
  }

  let ry = 180, rx = 0, vy = 0, vx = 0;     // empieza mostrando el reverso
  let arrastrando = false, movido = 0, lx = 0, ly = 0;
  let revelada = false, t = 0;
  let hx = 0, hy = 0, thx = 0, thy = 0;   // inclinación por mouse o por giroscopio

  const norm = a => ((a % 360) + 540) % 360 - 180;   // ángulo en [-180, 180)

  function frame(){
    t += 1/60;
    if (!arrastrando){
      if (revelada){
        // resorte hacia el frente con un vaivén suave
        hx += (thx - hx) * 0.08; hy += (thy - hy) * 0.08;
        const objetivo = Math.round(ry / 360) * 360 + Math.sin(t*0.9) * 22 + hx * 32;
        vy += (objetivo - ry) * 0.02; vy *= 0.86;
        vx += ((Math.sin(t*.7) * 9 - hy * 26) - rx) * 0.03; vx *= 0.86;
      } else {
        // gira solita mientras nadie la toca
        vy = vy * 0.96 + 0.35 * 0.04;
        vx += (Math.sin(t*.9) * 8 - rx) * 0.02; vx *= 0.9;
      }
      ry += vy; rx += vx;
    }
    rx = Math.max(-35, Math.min(35, rx));
    card.style.transform = `translateY(${Math.sin(t*1.4)*8}px) rotateX(${rx}deg) rotateY(${ry}deg)`;

    // brillo holográfico según el ángulo
    const a = norm(ry) * Math.PI / 180;
    card.style.setProperty('--mx', (50 + Math.sin(a) * 60).toFixed(1) + '%');
    card.style.setProperty('--my', (40 - rx * 1.4).toFixed(1) + '%');
    card.style.setProperty('--ho', (0.35 + Math.abs(Math.sin(a)) * 0.4).toFixed(2));
    stage.style.setProperty('--sh', (0.55 + Math.abs(Math.cos(a)) * 0.45).toFixed(2));
    requestAnimationFrame(frame);
  }
  if (REDUCIDO){ ry = 180; card.style.transform = 'rotateY(180deg)'; } else requestAnimationFrame(frame);

  stage.addEventListener('pointerdown', e => {
    arrastrando = true; movido = 0; lx = e.clientX; ly = e.clientY; vy = 0; vx = 0;
    card.classList.add('drag'); stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', e => {
    if (!arrastrando){
      if (e.pointerType === 'mouse'){ const r = stage.getBoundingClientRect();
        thx = ((e.clientX - r.left) / r.width - .5) * 2; thy = ((e.clientY - r.top) / r.height - .5) * 2; }
      return;
    }
    const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
    movido += Math.abs(dx) + Math.abs(dy);
    ry += dx * 0.6; rx -= dy * 0.4; vy = dx * 0.6; vx = 0;
    if (REDUCIDO) card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  const soltar = () => {
    if (!arrastrando) return;
    arrastrando = false; card.classList.remove('drag');
    if (movido < 8) revelar();
  };
  stage.addEventListener('pointerup', soltar);
  stage.addEventListener('pointerleave', () => { thx = 0; thy = 0; });
  // En el celular: la tarjeta se mueve al inclinar el teléfono
  function giroscopio(e){
    if (e.gamma == null) return;
    thx = Math.max(-1, Math.min(1, e.gamma / 30));
    thy = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
  }
  function activarGiroscopio(){
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function'){
        DeviceOrientationEvent.requestPermission().then(r => { if (r === 'granted') addEventListener('deviceorientation', giroscopio); }).catch(() => {});
      } else addEventListener('deviceorientation', giroscopio);
    } catch(e) {}
  }
  stage.addEventListener('pointercancel', () => { arrastrando = false; card.classList.remove('drag'); });
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); revelar(); } });

  function revelar(){
    const r = stage.getBoundingClientRect();
    if (!revelada){
      revelada = true;
      activarGiroscopio();
      vy = 14;   // vuelta rápida antes de quedar de frente
      if (REDUCIDO){ ry = 0; card.style.transform = 'rotateY(0deg)'; }
      $('#tap').classList.add('hide');
      $('#mensaje').classList.add('show');
      card.setAttribute('aria-label', 'Tarjeta 3D vista de frente');
      setTimeout(() => { FX.burst(r.left + r.width/2, r.top + r.height/2, 120, 15); FX.lluvia(60); }, 700);
    } else {
      FX.burst(r.left + r.width/2, r.top + r.height/3, 40, 9);
    }
  }
})();
