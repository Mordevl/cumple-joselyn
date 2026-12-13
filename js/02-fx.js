/* EFECTOS - estrellas y destellos en el lienzo #fx (expone FX.burst y FX.lluvia) */

/* ---------- Efectos: estrellas y destellos ---------- */
const FX = (() => {
  const c = $('#fx'), ctx = c.getContext('2d');
  const colors = ['#A8D4F7','#6FB1EE','#4F98E0','#FFFFFF','#D6A26A','#A99BE6'];
  let parts = [], raf = null, dpr = 1;
  function resize(){ dpr = Math.min(window.devicePixelRatio || 1, 2); c.width = innerWidth*dpr; c.height = innerHeight*dpr; }
  resize(); addEventListener('resize', resize);
  function star(s){ ctx.beginPath(); for (let k=0;k<10;k++){ const r = k%2 ? s*.42 : s; const a = k*Math.PI/5 - Math.PI/2;
    ctx.lineTo(Math.cos(a)*r, Math.sin(a)*r); } ctx.closePath(); ctx.fill(); }
  function destello(s){ ctx.beginPath(); for (let k=0;k<8;k++){ const r = k%2 ? s*.22 : s; const a = k*Math.PI/4;
    ctx.lineTo(Math.cos(a)*r, Math.sin(a)*r); } ctx.closePath(); ctx.fill(); }
  function loop(){
    ctx.clearRect(0,0,c.width,c.height);
    parts = parts.filter(p => p.life < p.max);
    for (const p of parts){
      p.life++; p.vy += p.g; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - p.life/p.max);
      ctx.translate(p.x*dpr, p.y*dpr); ctx.rotate(p.r); ctx.fillStyle = p.color;
      if (p.shape === 's') star(p.s*dpr*.7);
      else if (p.shape === 'd') destello(p.s*dpr*.8);
      else { ctx.beginPath(); ctx.arc(0,0,p.s*dpr*.25,0,Math.PI*2); ctx.fill(); }
      ctx.restore();
    }
    raf = parts.length ? requestAnimationFrame(loop) : (ctx.clearRect(0,0,c.width,c.height), null);
  }
  function burst(x, y, n = 70, power = 11){
    if (REDUCIDO) return;
    for (let i=0;i<n;i++){
      const a = Math.random()*Math.PI*2, v = Math.random()*power, t = Math.random();
      parts.push({x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v - power*.45, g:.2, life:0, max:80+Math.random()*70,
        s:7+Math.random()*9, r:Math.random()*6, vr:(Math.random()-.5)*.25,
        shape: t < .45 ? 's' : t < .8 ? 'd' : 'c', color: colors[(Math.random()*colors.length)|0]});
    }
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function lluvia(n = 90){ for (let i=0;i<n;i++) setTimeout(() => burst(Math.random()*innerWidth, -20, 1, 3), i*25); }
  return { burst, lluvia };
})();
