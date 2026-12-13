/* FLORES ASCII - ramo 3D en caracteres y mensajes que se escriben solos */

/* ---------- Ramo de flores 3D en ASCII ---------- */
(function floresASCII(){
  // Rampa densa de caracteres (de menos a más tinta), como en el ASCII de video
  const RAMPA = "`.-':_,^=;><+!rc*/z?sLTv)J7(|Fi{C}fI31tlu[neoZ5Yxjya]2ESwqkP6h9d4VpOGbUAKXHm8RD#$Bg0MNWQ%&@";
  const CODIGOS = [...RAMPA].map(c => c.charCodeAt(0)), NR = CODIGOS.length;
  const hex = h => [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)];
  const COLORES = [], PAL = {};
  const pal = (nombre, tonos) => { PAL[nombre] = COLORES.length/3; COLORES.push(...tonos); };
  pal('azul',    ['#1F5FA8','#3F8FE0','#7DBBF2']);
  pal('celeste', ['#2B88B5','#5CC0E8','#A8E4FA']);
  pal('lila',    ['#4B3FA0','#7D6FE0','#B4A8F5']);
  pal('blanco',  ['#7F95B3','#C2D2E6','#FFFFFF']);
  pal('rosa',    ['#A8326E','#E0609B','#FFB3D4']);
  pal('amarillo',['#A8801F','#E8C34A','#FFF0A8']);
  pal('rojo',    ['#8E1F2E','#D9384F','#FF9AA8']);
  pal('centro',  ['#A9733F','#D6A26A','#F3D3A6']);
  pal('tallo',   ['#3E7A63','#5E9E86','#8CC7AE']);
  pal('hoja',    ['#356B57','#5FA487','#9AD4BA']);
  pal('papel',   ['#6E482A','#B07A48','#E3C092']);
  pal('cinta',   ['#2E6DB0','#6FB1EE','#CFE8FB']);

  // Tabla de color por paleta: 32 tonos de oscuro a claro
  const LUT = [];
  for (let pid=0; pid<COLORES.length/3; pid++){
    const [a, b, c] = [hex(COLORES[pid*3]), hex(COLORES[pid*3+1]), hex(COLORES[pid*3+2])];
    for (let i=0;i<32;i++){ const t = i/31;
      const m = t < .5 ? a.map((x,j) => x + (b[j]-x)*t*2) : b.map((x,j) => x + (c[j]-x)*(t-.5)*2);
      const g = 0.62 + 0.8*t; LUT.push(m.map(x => Math.min(255, x*g)));
    }
  }

  /* --- matrices 3x3 --- */
  const rotX = a => { const c = Math.cos(a), s = Math.sin(a); return [1,0,0, 0,c,-s, 0,s,c]; };
  const rotY = a => { const c = Math.cos(a), s = Math.sin(a); return [c,0,s, 0,1,0, -s,0,c]; };
  const rotZ = a => { const c = Math.cos(a), s = Math.sin(a); return [c,-s,0, s,c,0, 0,0,1]; };
  const mul = (A, B) => { const R = new Array(9);
    for (let i=0;i<3;i++) for (let j=0;j<3;j++) R[i*3+j] = A[i*3]*B[j] + A[i*3+1]*B[3+j] + A[i*3+2]*B[6+j]; return R; };
  const apl = (M, v) => [M[0]*v[0]+M[1]*v[1]+M[2]*v[2], M[3]*v[0]+M[4]*v[1]+M[5]*v[2], M[6]*v[0]+M[7]*v[1]+M[8]*v[2]];

  /* --- geometría: nube de puntos con normales, calculada una sola vez --- */
  class Geo {
    constructor(){ this.d = []; this.p = []; this.o = []; this.q = []; this.grupo = Geo.sig++; }
    punto(x,y,z,nx,ny,nz,pid,ao=1){ this.d.push(x,y,z,nx,ny,nz); this.p.push(pid); this.o.push(ao); this.q.push(this.grupo); }
    sup(fn, u0,u1,nu, v0,v1,nv, pid, aoFn){
      this.grupo = Geo.sig++;          // cada pétalo es su propio grupo, para dibujar su contorno
      const A=[0,0,0], B=[0,0,0], C=[0,0,0], e=1e-3;
      for (let i=0;i<=nu;i++){ const u = u0+(u1-u0)*i/nu;
        for (let j=0;j<=nv;j++){ const v = v0+(v1-v0)*j/nv;
          fn(u,v,A); fn(u+e,v,B); fn(u,v+e,C);
          const ax=B[0]-A[0], ay=B[1]-A[1], az=B[2]-A[2], bx=C[0]-A[0], by=C[1]-A[1], bz=C[2]-A[2];
          this.punto(A[0],A[1],A[2], ay*bz-az*by, az*bx-ax*bz, ax*by-ay*bx, pid, aoFn ? aoFn(u,v) : 1);
        } }
    }
    fin(){ this.d = new Float32Array(this.d); this.p = new Uint8Array(this.p); this.o = new Float32Array(this.o); this.q = new Uint16Array(this.q); return this; }
  }
  Geo.sig = 1;

  // Rosa: ocho capas de pétalos en espiral; por dentro un botón cerrado, por fuera pétalos abiertos con el borde enrollado
  const suave = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a)/(b - a))); return t*t*(3 - 2*t); };
  function rosa(g, s, pid){
    const capas = [[3,.045,.34],[3,.085,.38],[4,.13,.40],[5,.18,.40],[5,.24,.38],[6,.31,.35],[7,.39,.30],[8,.47,.24]];
    capas.forEach(([n, r0, h], k) => {
      const abre = k/(capas.length-1), w = Math.PI*2/n*(1.38 - 0.18*abre);
      for (let j=0;j<n;j++){ const fi = j*Math.PI*2/n + k*2.39;          // ángulo áureo: espiral natural
        g.sup((u, v, o) => {
          const uu = 2*u, tope = 1 - 0.42*uu*uu;                           // la punta del pétalo es redondeada
          const vv = v*tope, ang = fi + u*w*(1 - 0.15*vv);
          const labio = suave(0.72, 1, vv);
          let r = r0*(0.62 + 0.38*vv) + abre*0.36*vv*vv + 0.07*(0.35 + abre)*labio;
          let y = h*vv - abre*0.07*labio - 0.03*abre*uu*uu*vv;
          o[0] = s*r*Math.cos(ang); o[1] = s*y; o[2] = s*r*Math.sin(ang); return o;
        }, -0.5, 0.5, 18, 0, 1, 16, pid, (u, v) => {
          const uu = Math.abs(2*u), vv = v*(1 - 0.42*uu*uu);
          return (0.5 + 0.5*vv) * (0.7 + 0.3*abre) * (1 - 0.35*Math.pow(uu, 4)) * (1 + 0.25*suave(0.8, 1, vv));
        });
      }
    });
    for (let j=0;j<5;j++){ const fi = j*Math.PI*2/5 + 0.3;     // sépalos
      g.sup((u, v, o) => { const ang = fi + u*0.35*(1-v), r = 0.08 + 0.32*v, y = -0.02 - 0.14*v*v;
        o[0] = s*r*Math.cos(ang); o[1] = s*y; o[2] = s*r*Math.sin(ang); return o; }, -0.5, 0.5, 6, 0, 1, 10, PAL.hoja);
    }
  }
  // Tulipán: seis pétalos en copa, con las puntas cerradas
  function tulipan(g, s, pid){
    for (let j=0;j<6;j++){ const fi = j*Math.PI/3, dentro = j%2 ? 0.9 : 1;
      g.sup((u, v, o) => {
        const ang = fi + u*0.62*(1 - 0.55*v*v*v);
        const r = dentro*0.36*Math.pow(Math.sin(Math.PI*(0.12 + 0.72*v)), 0.85)*(1 - 0.1*u*u) + 0.03;
        const y = 0.95*v - 0.1*u*u*v*v;
        o[0] = s*r*Math.cos(ang); o[1] = s*y; o[2] = s*r*Math.sin(ang); return o;
      }, -1, 1, 18, 0, 1, 24, pid, (u, v) => (0.7 + 0.3*v) * (dentro < 1 ? 0.85 : 1));
    }
  }
  // Margarita: muchos pétalos finos y un centro dorado
  function margarita(g, s, pid){
    const n = 14;
    g.sup((th, r, o) => {
      const forma = Math.pow(Math.abs(Math.cos(n*th/2)), 0.3), rad = r*(0.05 + 0.95*forma)*0.62;
      o[0] = s*rad*Math.cos(th); o[1] = s*(0.12*rad*rad - 0.02*Math.sin(n*th)*rad); o[2] = s*rad*Math.sin(th); return o;
    }, 0, Math.PI*2, 420, 0.1, 1, 18, pid, (u, v) => 0.6 + 0.4*v);
    g.sup((th, ph, o) => { const r = 0.13;
      o[0] = s*r*Math.sin(ph)*Math.cos(th); o[1] = s*(0.03 + r*0.55*Math.cos(ph)); o[2] = s*r*Math.sin(ph)*Math.sin(th); return o;
    }, 0, Math.PI*2, 40, 0, Math.PI*0.55, 12, PAL.centro);
  }
  // Ramita de florecitas blancas
  function nube(g, s, semilla){
    let r = semilla; const rnd = () => (r = (r*9301 + 49297) % 233280) / 233280;
    for (let k=0;k<34;k++){ const cx = (rnd()-.5)*0.55, cy = rnd()*0.3 - 0.05, cz = (rnd()-.5)*0.55;
      for (let i=0;i<12;i++){ const a = rnd()*Math.PI*2, b = Math.acos(2*rnd()-1), rr = 0.04;
        const nx = Math.sin(b)*Math.cos(a), ny = Math.cos(b), nz = Math.sin(b)*Math.sin(a);
        g.punto(s*(cx+nx*rr), s*(cy+ny*rr), s*(cz+nz*rr), nx, ny, nz, PAL.blanco); } }
  }
  const CONSTRUIR = { rosa, tulipan, margarita };

  // Ramo en forma de cúpula: muchas flores mirando hacia afuera, generadas con una semilla fija
  const FR = -Math.PI/2, PI = Math.PI;
  function generarRamo(){
    let sd = 20260513; const rnd = () => (sd = (sd*16807) % 2147483647) / 2147483647;
    const lista = [], N = 32, ga = PI*(3 - Math.sqrt(5)), tmax = 1.4;
    for (let i=0;i<N;i++){
      const tt = (i + 0.5)/N, th = Math.acos(1 - tt*(1 - Math.cos(tmax))), ph = i*ga;
      const dir = [Math.sin(th)*Math.cos(ph), Math.cos(th), Math.sin(th)*Math.sin(ph)];
      const h = [dir[0]*1.75, 1.35 + dir[1]*0.95, dir[2]*1.75];
      const r = rnd(), tipo = r < .5 ? 'rosa' : r < .66 ? 'tulipan' : r < .88 ? 'margarita' : 'nube';
      lista.push({ tipo, pal: COLORES_RAMO[(rnd()*COLORES_RAMO.length)|0], h, eje: dir,
                   e: tipo === 'nube' ? 1.0 : tipo === 'rosa' ? 0.6 + rnd()*0.1 : 0.44 + rnd()*0.08, semilla: 1 + ((rnd()*1000)|0) });
    }
    return lista;
  }
  const RAMO = generarRamo();

  function crearEscena(cv){
    const ctx = cv.getContext('2d');
    const tipo = cv.dataset.tipo || 'rosa', esRamo = tipo === 'ramo', fase = +cv.dataset.fase || 0;
    const flores = esRamo ? RAMO : [{tipo, pal: cv.dataset.paleta || 'azul', a:0, f:FR, l:2.2, e:0.85, ah: tipo === 'tulipan' ? 0.15 : 1.0}];
    const partes = [], fijo = new Geo();

    flores.forEach(fl => {
      const g = new Geo();
      if (fl.tipo === 'nube') nube(g, fl.e, fl.semilla || 1); else CONSTRUIR[fl.tipo](g, fl.e, PAL[fl.pal]);
      g.fin();
      let H, P;
      if (fl.eje){
        H = fl.h; let v = fl.eje;
        if (fl.tipo === 'tulipan') v = [v[0], v[1] + 0.8, v[2]];           // los tulipanes van más derechos
        const mv = Math.hypot(...v), ah = Math.acos(v[1]/mv), f = Math.atan2(v[2], v[0]);
        P = mul(rotY(-f), rotZ(-ah));
      } else {
        H = [0, fl.l, 0]; P = mul(rotY(-fl.f), rotZ(-fl.ah));
      }
      partes.push({ g, P, H, fase: partes.length*1.3 });
      // tallo curvo: sale del papel y se arquea hacia afuera antes de llegar a la flor
      const base = esRamo ? [H[0]*0.2, 1.05, H[2]*0.2] : [0, -0.05, 0];
      const curva = esRamo ? 0.22 : 0.18, lado = partes.length % 2 ? 1 : -1;
      const hl = Math.hypot(H[0], H[2]) || 1, sal = esRamo ? [H[0]/hl, H[2]/hl] : [lado, 0];
      const ctrl = [ (base[0]+H[0])/2 + sal[0]*curva, (base[1]+H[1])/2 - 0.08, (base[2]+H[2])/2 + sal[1]*curva ];
      for (let i=0;i<=80;i++){ const u = i/80, a1 = (1-u)*(1-u), b1 = 2*(1-u)*u, c1 = u*u;
        const bx = a1*base[0] + b1*ctrl[0] + c1*H[0], by = a1*base[1] + b1*ctrl[1] + c1*H[1], bz = a1*base[2] + b1*ctrl[2] + c1*H[2];
        const gr = 0.026 + 0.008*(1-u);
        for (let k=0;k<6;k++){ const th = k/6*PI*2; fijo.punto(bx + gr*Math.cos(th), by, bz + gr*Math.sin(th), Math.cos(th), 0, Math.sin(th), PAL.tallo); } }
    });

    if (esRamo){
      for (let i=0;i<9;i++){                                                     // hojas alrededor
        const ang = i*0.7 + (i%2)*0.35, c = Math.cos(ang), s2 = Math.sin(ang), alto = (i%3)*0.12;
        fijo.sup((u, w, o) => {
          const r = 0.7 + 0.95*u, y = 1.15 + alto + (0.3 + alto)*u - 0.5*u*u, ww = w*0.16*Math.sin(PI*Math.pow(u,0.8));
          o[0] = r*c - ww*s2; o[1] = y + 0.04*w*w; o[2] = r*s2 + ww*c; return o;
        }, 0, 1, 40, -1, 1, 8, PAL.hoja);
      }
      fijo.sup((th, v, o) => {                                                    // papel: cono largo
        const pl = 1 + 0.06*Math.sin(10*th)*v, r = (0.04 + v*0.98)*pl, y = -1.5 + v*2.85 + 0.05*Math.sin(5*th)*v*v;
        o[0] = r*Math.cos(th); o[1] = y; o[2] = r*Math.sin(th); return o;
      }, 0, PI*2, 320, 0, 1, 70, PAL.papel);
      fijo.sup((th, v, o) => {                                                    // cinta
        const vv = 0.46, r = 0.04 + vv*0.98 + 0.03, y = -1.5 + vv*2.85 + v*0.14;
        o[0] = r*Math.cos(th); o[1] = y; o[2] = r*Math.sin(th); return o;
      }, 0, PI*2, 150, 0, 1, 5, PAL.cinta);
      [-1, 1].forEach(sg => fijo.sup((u, v, o) => {                                // lazo
        const ang = u*PI*2, rr = 0.2;
        o[0] = sg*(0.14 + rr*(1 + Math.cos(ang))*0.9); o[1] = -0.12 + rr*0.7*Math.sin(ang); o[2] = -0.56 - v*0.07; return o;
      }, 0, 1, 60, 0, 1, 3, PAL.cinta));
      for (let i=0;i<=30;i++){ const y = -1.5 - i/30*0.45;                         // puntita de los tallos
        for (let k=0;k<6;k++){ const th = k/6*PI*2; fijo.punto(0.05*Math.cos(th), y, 0.05*Math.sin(th), Math.cos(th), 0, Math.sin(th), PAL.tallo); } }
    } else {
      [[-1, 0.7], [1, 1.2]].forEach(([lado, alto]) => fijo.sup((u, w, o) => {       // dos hojas en el tallo
        const ww = w*0.16*Math.sin(PI*u);
        o[0] = lado*(0.05 + 0.6*u); o[1] = alto + 0.35*u - 0.25*u*u; o[2] = ww; return o;
      }, 0, 1, 40, -1, 1, 8, PAL.hoja));
    }
    fijo.fin();

    let W, H, cols, rows, zb, chr, lumb, pidb, grb, dpr, cwPx, chPx, atlas, FS, CW, CH, off, offx, img, estrellas = [], estrellaColor = [];
    function medir(){
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight || W;
      cv.width = W*dpr; cv.height = H*dpr;
      FS = esRamo ? (W < 480 ? 3.1 : 3.6) : 4.5;
      // Celdas de tamaño fijo en píxeles reales: no depende de la fuente de cada celular
      cwPx = Math.max(2, Math.round(FS*0.6*dpr)); chPx = Math.max(3, Math.round(FS*1.15*dpr));
      CW = cwPx/dpr; CH = chPx/dpr;
      cols = Math.max(10, Math.floor(W*dpr/cwPx)); rows = Math.max(10, Math.floor(H*dpr/chPx));
      // Atlas: cada carácter dibujado una sola vez, centrado en su celda
      atlas = document.createElement('canvas'); atlas.width = cwPx*NR; atlas.height = chPx;
      const ax = atlas.getContext('2d');
      ax.fillStyle = '#fff'; ax.textAlign = 'center'; ax.textBaseline = 'middle';
      let fsz = chPx*0.95; ax.font = `${fsz}px ui-monospace, Menlo, Consolas, 'Courier New', monospace`;
      const anch = Math.max(...CODIGOS.map(c => ax.measureText(String.fromCharCode(c)).width));
      if (anch > cwPx){ fsz *= cwPx/anch; ax.font = `${fsz}px ui-monospace, Menlo, Consolas, 'Courier New', monospace`; }
      for (let i=0;i<NR;i++) ax.fillText(String.fromCharCode(CODIGOS[i]), i*cwPx + cwPx/2, chPx/2 + 0.5);
      zb = new Float32Array(cols*rows); chr = new Uint8Array(cols*rows); lumb = new Uint8Array(cols*rows); pidb = new Uint8Array(cols*rows); grb = new Uint16Array(cols*rows);
      off = document.createElement('canvas'); off.width = cols; off.height = rows; offx = off.getContext('2d', {willReadFrequently:true});
      img = offx.createImageData(cols, rows);
      estrellaColor = new Array(cols*rows);
      estrellas = [];
      const tonos = [[255,90,110],[255,255,255],[255,170,210],[150,200,255],[255,230,140]];
      for (let i=0;i<Math.round(cols*rows/140);i++)
        estrellas.push({ k: ((Math.random()*rows)|0)*cols + ((Math.random()*cols)|0), c: tonos[(Math.random()*tonos.length)|0], v: 0.8 + Math.random()*2.5, f: Math.random()*6.3 });
    }
    medir();
    let anchoPrevio = cv.clientWidth;
    addEventListener('resize', () => { if (cv.clientWidth !== anchoPrevio){ anchoPrevio = cv.clientWidth; medir(); } });

    const Lv = (() => { const v = [-0.6, 0.7, -0.4], m = Math.hypot(...v); return v.map(x => x/m); })();
    const D = esRamo ? 9 : 6;
    let F, cy, yc;
    let giro = 0, ultimoT = null, pausado = false, sentido = 1;   // giro del ramo completo

    function proyectar(geo, M, T){
      const d = geo.d, pp = geo.p, ao = geo.o, gq = geo.q, n = pp.length, W2 = W/2;
      for (let i=0;i<n;i++){
        const o = i*6, x = d[o], y = d[o+1], z = d[o+2];
        const X = M[0]*x + M[1]*y + M[2]*z + T[0], Y = M[3]*x + M[4]*y + M[5]*z + T[1], Z = M[6]*x + M[7]*y + M[8]*z + T[2];
        const ooz = 1/(Z + D), px = (W2 + F*X*ooz)/CW, py = (cy - F*Y*ooz)/CH;
        if (px < 0 || py < 0 || px >= cols || py >= rows) continue;
        const k = (py|0)*cols + (px|0);
        if (ooz <= zb[k]) continue;
        const nx = d[o+3], ny = d[o+4], nz = d[o+5];
        let a = M[0]*nx + M[1]*ny + M[2]*nz, b = M[3]*nx + M[4]*ny + M[5]*nz, c = M[6]*nx + M[7]*ny + M[8]*nz;
        const m = Math.hypot(a, b, c) || 1; if (c > 0){ a = -a; b = -b; c = -c; }
        let lum = (0.3 + 0.7*Math.max(0, (a*Lv[0] + b*Lv[1] + c*Lv[2])/m)) * ao[i]; lum = lum < 0 ? 0 : lum > 0.999 ? 0.999 : lum;
        zb[k] = ooz; chr[k] = 1; lumb[k] = (lum*255)|0; pidb[k] = pp[i]; grb[k] = gq[i];
      }
    }

    let dibujar = function(t){
      zb.fill(0); chr.fill(0);
      F = D*(esRamo ? 0.165 : 0.26)*H; cy = H*(esRamo ? 0.52 : 0.5); yc = esRamo ? 0.55 : 1.3;
      const dt = ultimoT === null ? 0 : Math.min(0.1, t - ultimoT); ultimoT = t;
      if (!pausado) giro += dt * 0.45 * sentido;
      const A = esRamo ? giro : Math.sin(t*0.5 + fase)*0.5;
      const G = mul(rotX((esRamo ? -0.2 : -0.22) + Math.sin(t*0.4 + fase)*0.03), mul(rotZ(Math.sin(t*0.7 + fase)*0.04), rotY(A)));
      proyectar(fijo, G, apl(G, [0, -yc, 0]));
      for (const pa of partes){
        const M = mul(G, mul(pa.P, rotX(Math.sin(t*0.9 + pa.fase)*0.04)));   // cada flor cabecea suavecito
        proyectar(pa.g, M, apl(G, [pa.H[0], pa.H[1] - yc, pa.H[2]]));
      }
      // lucecitas de fondo que titilan
      if (esRamo){
        for (const e of estrellas){ const k = e.k; if (chr[k]) continue;
          const b = 0.5 + 0.5*Math.sin(t*e.v + e.f); if (b < 0.25) continue;
          chr[k] = 1; pidb[k] = 255; lumb[k] = (b*255)|0; zb[k] = 0; estrellaColor[k] = e.c; }
      }
      // color de cada celda (tono según la luz) y contorno más oscuro
      const dat = img.data;
      for (let k=0;k<chr.length;k++){
        const o = k*4;
        if (!chr[k]){ dat[o+3] = 0; continue; }
        if (pidb[k] === 255){ const c = estrellaColor[k], b = lumb[k]/255;
          dat[o] = c[0]*b; dat[o+1] = c[1]*b; dat[o+2] = c[2]*b; dat[o+3] = 255; chr[k] = b > .8 ? 17 : b > .55 ? 13 : 2; pidb[k] = 0; continue; }
        let L = lumb[k], borde = false;
        const x = k % cols;
        if (x > 0 && x < cols-1 && k >= cols && k < chr.length-cols){
          const lim = zb[k]*0.985, gg = grb[k];
          borde = zb[k-1] < lim || zb[k+1] < lim || zb[k-cols] < lim || zb[k+cols] < lim;
          // contorno entre pétalos: el vecino es otro pétalo que queda detrás
          if (!borde && pidb[k] !== PAL.papel){
            const z0 = zb[k];
            borde = (chr[k-1] && grb[k-1] !== gg && zb[k-1] < z0) || (chr[k+1] && grb[k+1] !== gg && zb[k+1] < z0) ||
                    (chr[k-cols] && grb[k-cols] !== gg && zb[k-cols] < z0) || (chr[k+cols] && grb[k+cols] !== gg && zb[k+cols] < z0);
          }
        }
        const c = LUT[pidb[k]*32 + (L >> 3)], f = borde ? 0.38 : 1;
        dat[o] = c[0]*f; dat[o+1] = c[1]*f; dat[o+2] = c[2]*f; dat[o+3] = 255;
        chr[k] = 1 + Math.min(NR-1, (((0.28 + 0.72*L/255) * (borde ? 0.6 : 1)) * (NR-1))|0);
      }
      pintar();
    }

    // Pinta: cada carácter en su celda exacta (desde el atlas) y luego los tiñe con la imagen de colores
    function pintar(){
      ctx.setTransform(1,0,0,1,0,0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.imageSmoothingEnabled = false;
      for (let r=0;r<rows;r++){ const base = r*cols, y = r*chPx;
        for (let x=0;x<cols;x++){ const v = chr[base+x]; if (v) ctx.drawImage(atlas, (v-1)*cwPx, 0, cwPx, chPx, x*cwPx, y, cwPx, chPx); }
      }
      offx.putImageData(img, 0, 0);
      ctx.globalCompositeOperation = 'source-in';
      ctx.drawImage(off, 0, 0, cols, rows, 0, 0, cols*cwPx, rows*chPx);
      ctx.globalCompositeOperation = 'source-over';
    }

    // Modo video: si existe video/ramo.mp4 (o .webm), se convierte en ASCII en vivo
    let video = null;
    function dibujarVideo(){
      const vw = video.videoWidth, vh = video.videoHeight; if (!vw) return;
      const esc = Math.max(W/vw, H/vh), dw = vw*esc, dh = vh*esc;          // como "cover"
      offx.clearRect(0,0,cols,rows);
      offx.drawImage(video, (W-dw)/2 * cols/W, (H-dh)/2 * rows/H, dw*cols/W, dh*rows/H);
      const px = offx.getImageData(0, 0, cols, rows).data, dat = img.data;
      for (let k=0;k<cols*rows;k++){
        const o = k*4, r = px[o], g = px[o+1], b = px[o+2];
        const L = (0.299*r + 0.587*g + 0.114*b) / 255;
        if (L < 0.07){ chr[k] = 0; dat[o+3] = 0; continue; }
        const boost = 1.25;
        dat[o] = Math.min(255, r*boost); dat[o+1] = Math.min(255, g*boost); dat[o+2] = Math.min(255, b*boost); dat[o+3] = 255;
        chr[k] = 1 + Math.min(NR-1, (Math.pow(L, 0.8)*(NR-1))|0);
      }
      pintar();
    }
    if (esRamo){
      const fuentes = ['video/ramo.mp4', 'video/ramo.webm', 'video/ramo.mov'];
      let i = 0; const v = document.createElement('video');
      v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
      v.onerror = () => { i++; if (i < fuentes.length) v.src = fuentes[i]; };
      v.onloadeddata = () => {
        try { offx.drawImage(v, 0, 0, 1, 1); offx.getImageData(0, 0, 1, 1); video = v; v.play().catch(() => {}); } catch(e) { /* abierto como archivo local: se queda el ramo 3D */ }
      };
      v.src = fuentes[0];
    }
    if (esRamo){
      cv.addEventListener('click', () => { pausado = !pausado; });
      cv.addEventListener('dblclick', () => { sentido *= -1; pausado = false; });
    }
    const dibujar3D = dibujar;
    dibujar = t => video ? dibujarVideo() : dibujar3D(t);

    return { cv, dibujar, visible:false };
  }

  const escenas = [...document.querySelectorAll('canvas.flor')].map(crearEscena);
  const io = new IntersectionObserver(es => es.forEach(e => {
    const f = escenas.find(x => x.cv === e.target); if (f) f.visible = e.isIntersecting;
  }), {rootMargin:'100px'});
  escenas.forEach(f => io.observe(f.cv));

  if (REDUCIDO){ escenas.forEach(f => f.dibujar(1.2)); return; }
  let ultimo = 0;
  function loop(ms){
    if (ms - ultimo > 33){
      ultimo = ms;
      for (const f of escenas) if (f.visible && f.cv.offsetParent !== null) f.dibujar(ms/1000);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

/* ---------- Mensajes que se escriben solos ---------- */
(function maquina(){
  const el = $('#msgRamo'); if (!el) return;
  let i = 0, j = 0, borrando = false, activo = false;
  new IntersectionObserver(es => { activo = es[0].isIntersecting; }).observe(el.closest('.terminal'));
  function paso(){
    let espera = 55;
    if (activo){
      const m = MENSAJES_RAMO[i];
      if (!borrando){ j++; el.textContent = m.slice(0, j); if (j >= m.length){ borrando = true; espera = 2600; } }
      else { j -= 2; el.textContent = m.slice(0, Math.max(0, j)); espera = 22; if (j <= 0){ borrando = false; j = 0; i = (i+1) % MENSAJES_RAMO.length; espera = 500; } }
    } else espera = 300;
    setTimeout(paso, espera);
  }
  paso();
})();
