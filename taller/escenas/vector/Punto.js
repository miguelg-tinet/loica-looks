// Punto: el ave maestra entera, tono sobre tono, y el punto en coral, el único color.
// Es la regla de la firma («el color de producto va solo en el punto del ave») llevada a la pared.
window.ESCENA = () => {
  const Lc = P.modo === 'l';
  g.fillStyle = P.fondo; g.fillRect(0, 0, W, H);
  const k = 31 * u, ox = X(2160), oy = Y(500), K = 9 * u; // escala, esquina del ave y canto
  const cuerpo = Lc ? '#EDEDF1' : '#34343B', canto = Lc ? '#DCDCE2' : '#1D1D21';
  const ave = (dx, dy, f) => { g.save(); g.translate(ox + dx, oy + dy); g.scale(k, k); g.fillStyle = f; g.fill(AVE); g.restore() };
  ave(K, 2 * K, canto);
  const gr = g.createLinearGradient(ox, oy, ox, oy + 36 * k);
  gr.addColorStop(0, Lc ? '#F2F2F5' : '#3A3A41'); gr.addColorStop(1, cuerpo); ave(0, 0, gr);
  const cx = ox + AVE_PUNTO.x * k, cy = oy + AVE_PUNTO.y * k, R = AVE_PUNTO.r * k;
  g.fillStyle = Lc ? '#C93B3A' : '#7A2626'; g.beginPath(); g.arc(cx + K, cy + 2 * K, R, 0, 7); g.fill();
  g.fillStyle = P.coral; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
};
