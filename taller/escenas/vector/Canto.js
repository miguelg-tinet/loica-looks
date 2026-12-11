// Canto: láminas diagonales apiladas, cada una con el canto desplazado de la firma
// (1 a la derecha, 2 abajo), en los grises de «Grafito suave». Una sola lleva el canto en coral.
window.ESCENA = () => {
  const Lc = P.modo === 'l';
  g.fillStyle = P.fondo; g.fillRect(0, 0, W, H);
  const ang = -0.56, Lg = 4200 * u, K = 22;
  const caras = Lc ? ['#F4F4F6', '#EEEEF2', '#F8F8FA', '#E9E9EE', '#F2F2F5', '#ECECF0', '#F6F6F8'] : ['#2F2F35', '#34343B', '#2B2B31', '#38383F', '#313137', '#2D2D33', '#3A3A41'];
  const cantos = Lc ? '#D3D3DA' : '#1D1D21';
  // [x, y, ancho] en diseño 3840 × 2160; se dibujan de atrás hacia adelante.
  const L = [[2050, 300, 230], [2500, 560, 300], [2950, 760, 200], [3250, 1060, 340], [3500, 1420, 240], [3800, 1700, 300], [4100, 2000, 260]];
  const ACENTO = 3;
  L.forEach(([x, y, w0], i) => {
    const w = w0 * u, rr = 28 * u;
    const lam = () => { g.beginPath(); g.roundRect(-Lg, -w / 2, Lg * 2, w, rr) };
    g.save(); g.translate(X(x) + K * u, Y(y) + 2 * K * u); g.rotate(ang); g.fillStyle = i === ACENTO ? P.coral : cantos; lam(); g.fill(); g.restore();
    g.save(); g.translate(X(x), Y(y)); g.rotate(ang);
    const gr = g.createLinearGradient(0, -w / 2, 0, w / 2);
    gr.addColorStop(0, Lc ? mezcla(caras[i], '#FFFFFF', .6) : mezcla(caras[i], '#4A4A52', .35)); gr.addColorStop(1, caras[i]);
    g.fillStyle = gr; lam(); g.fill(); g.restore();
  });
  // El lado izquierdo, donde va la persona en videollamada, se funde con el fondo.
  const v = g.createLinearGradient(X(1300), 0, X(2300), 0);
  v.addColorStop(0, P.fondo); v.addColorStop(1, mezcla(P.fondo, P.fondo, 0).replace('rgb', 'rgba').replace(')', ',0)'));
  g.fillStyle = v; g.fillRect(0, 0, X(2300), H);
};
