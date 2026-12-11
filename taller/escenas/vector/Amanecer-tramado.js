// Amanecer tramado: un sol de coral a magenta sobre la cordillera, en trama de dithering ordenado
// (como los fondos tramados de GNOME y la risografía de la casa). Cordillera en capas de grafito.
window.ESCENA = () => {
  const L = P.modo === 'l';
  g.fillStyle = P.fondo; g.fillRect(0, 0, W, H);
  const cel = Math.max(2, Math.round(9 * u)), sx = X(2780), sy = Y(1180), R = 560 * u;
  const B = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
  // tonos de la trama, de fuera hacia el centro del sol
  const T = L ? [P.fondo, '#FBE3EC', '#F6B7CF', P.magenta, '#F4466C', P.coral] : [P.fondo, '#3A2530', '#5A2B45', '#A82E6A', P.magenta, P.coral];
  for (let y = 0; y < H; y += cel) for (let x = 0; x < W; x += cel) {
    const dx = (x - sx) / R, dy = (y - sy) / R, d = Math.sqrt(dx * dx + dy * dy);
    let v = d < 1 ? .72 + .28 * (1 - y / (sy + R)) * 1.2 : Math.max(0, .5 - (d - 1) * .55) * (y < sy + R ? 1 : 0);
    v = Math.max(0, Math.min(.999, v)) * (T.length - 1);
    const n = Math.floor(v), f = v - n, b = B[((y / cel | 0) % 8) * 8 + ((x / cel | 0) % 8)] / 64;
    const k = f > b ? n + 1 : n; if (k === 0) continue;
    g.fillStyle = T[k]; g.fillRect(x, y, cel, cel);
  }
  // cordillera: tres planos con el canto claro en la arista
  const r = rng(33);
  const capas = L ? ['#E9E9EE', '#D3D3DA', '#686872'] : ['#303037', '#2A2A30', '#1E1E22'];
  [[1400, 260, 7, 70], [1600, 200, 11, 60], [1800, 140, 17, 50]].forEach(([base, amp, seed, paso], i) => {
    const rr = rng(seed); g.beginPath(); g.moveTo(0, H); let x = -100;
    while (x <= 3940) { const t = x / 3840, y = base - amp * 1.6 * Math.pow(.5 + .5 * Math.sin(t * Math.PI * (2.2 + i * .9) + i * 2.3), 2) * (.75 + .25 * Math.sin(t * 23 + i)) - rr() * amp * .18; g.lineTo(X(x), Y(y)); x += paso * (.4 + rr()) }
    g.lineTo(W, H); g.closePath(); g.fillStyle = capas[i]; g.fill();
  });
};
