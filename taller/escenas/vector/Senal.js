// Señal: la marca de Tinet extruida en profundidad, como el canto de la firma estirado.
// Las copias de atrás se apagan hacia el fondo; la de adelante es magenta Tinet.
window.ESCENA = () => {
  const Lc = P.modo === 'l';
  g.fillStyle = P.fondo; g.fillRect(0, 0, W, H);
  const k = 46 * u, cx = X(2880), cy = Y(980), mx = MARCA_CAJA.x + MARCA_CAJA.w / 2, my = MARCA_CAJA.y + MARCA_CAJA.h / 2;
  const N = 180, dx = 8 / 3 * u, dy = 2 * u;
  const lejos = Lc ? '#ECECF0' : '#2B2B31', cerca = Lc ? '#C24E91' : '#6E1849';
  for (let i = N; i >= 0; i--) {
    g.save(); g.translate(cx + dx * i, cy + dy * i); g.scale(k, k); g.translate(-mx, -my);
    if (i === 0) {
      const gr = g.createLinearGradient(0, 0, 0, MARCA_CAJA.h);
      gr.addColorStop(0, mezcla(P.tinet, '#FFFFFF', .12)); gr.addColorStop(1, P.tinet); g.fillStyle = gr;
    } else g.fillStyle = mezcla(cerca, lejos, Math.pow(i / N, .7));
    g.fill(MARCA); g.restore();
  }
};
