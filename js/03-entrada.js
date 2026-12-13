/* ENTRADA - valida la fecha y abre la pagina */

/* ---------- Entrada ---------- */
(function gate(){
  const d = $('#selD'), m = $('#selM'), a = $('#selA');
  const opt = (sel, v, t) => { const o = document.createElement('option'); o.value = v; o.textContent = t; sel.appendChild(o); };
  opt(d, '', '—'); for (let i=1;i<=31;i++) opt(d, i, i);
  opt(m, '', '—'); MESES.forEach((n,i) => opt(m, i+1, n[0].toUpperCase()+n.slice(1)));
  opt(a, '', '—'); for (let y=2020;y<=2027;y++) opt(a, y, y);

  const paws = $('#paws');
  const paw = '<svg viewBox="0 0 40 40" width="22" height="22" fill="#D6A26A"><ellipse cx="20" cy="27" rx="9" ry="8"/><circle cx="9" cy="16" r="4"/><circle cx="16" cy="9" r="4"/><circle cx="24" cy="9" r="4"/><circle cx="31" cy="16" r="4"/></svg>';
  [[6,10,-20],[14,80,15],[84,18,25],[90,70,-10],[50,93,0]].forEach(([x,y,r]) => {
    const s = document.createElement('span'); s.innerHTML = paw;
    s.style.cssText = `position:absolute;left:${x}%;top:${y}%;opacity:.28;transform:rotate(${r}deg)`;
    paws.appendChild(s);
  });

  let intentos = 0;
  const pistas = [
    'Mmm… esa no es. Intenta otra vez.',
    'Pista: fue el día que nos escribimos por primera vez.',
    'Otra pista: fue en mayo de 2026.',
    'Última pista: el día es el 13.'
  ];
  function abrir(conEfecto){
    $('#gate').classList.add('open');
    document.body.classList.remove('locked');
    try { sessionStorage.setItem('jos-ok', '1'); } catch(e) {}
    if (conEfecto){ FX.burst(innerWidth/2, innerHeight/2, 110, 14); setTimeout(() => FX.lluvia(70), 400); }
  }
  try { if (sessionStorage.getItem('jos-ok') === '1') abrir(false); } catch(e) {}

  $('#gateForm').addEventListener('submit', e => {
    e.preventDefault();
    const ok = +d.value === FECHA_CLAVE.d && +m.value === FECHA_CLAVE.m && +a.value === FECHA_CLAVE.a;
    if (ok){ $('#gateMsg').textContent = '¡Sabía que lo recordarías! ✨'; setTimeout(() => abrir(true), 450); return; }
    const card = $('.gate-card'); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
    $('#gateMsg').textContent = pistas[Math.min(intentos, pistas.length-1)];
    intentos++;
  });
})();
