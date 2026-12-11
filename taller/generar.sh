#!/bin/zsh
# Imprime una escena y, con "publicar", exporta los cuatro tamaños a las carpetas del sitio.
#   taller/generar.sh Chile-Chico            → solo deja la prueba en taller/.salida/
#   taller/generar.sh Chile-Chico publicar   → además escribe Vistas/, Videollamadas/ y Escritorio/
# La imagen base sale de escenas/<archivo>.js, de escenas/<archivo>.html, de escenas/vector/<archivo>.js
# (fondos vectoriales: <archivo>-noche dibuja la variante oscura) o, para fondos que no se
# dibujan por código, de originales/<archivo>.jpg (4K sin rótulo) y originales/<archivo>-video.jpg.
# Si el fondo tiene `ubicacion` en fondos.js, rotulo.html le imprime el lugar bajo el logo.
# Requiere Google Chrome, sips (macOS) y cwebp.
set -e
V=""; N="$1"; T="${0:A:h}"; R="${T:h}"; O="$T/.salida"; mkdir -p "$O"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
shot() { # ancho alto salida url
  "$CH" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=1 \
    --window-size=$1,$2 --virtual-time-budget=120000 --user-data-dir="$O/.perfil" --screenshot="$3" "$4" </dev/null >"$O/chrome.log" 2>&1 &
  local p=$!; for i in {1..100}; do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null || true
  [[ -s "$3" ]] || { echo "No se generó $3"; tail -3 "$O/chrome.log"; exit 1 }
}
rm -f "$O/$N.png" "$O/$N-limpio.png"
if [[ -f "$T/originales/$N.jpg" ]]; then sips -s format png "$T/originales/$N.jpg" --out "$O/$N-limpio.png" >/dev/null 2>&1
elif [[ -f "$T/escenas/vector/${N%-noche}.js" ]]; then V=1; M=l; [[ "$N" == *-noche ]] && M=d
  shot 3840 2160 "$O/$N-limpio.png" "file://$T/vector.html?e=${N%-noche}&modo=$M"
elif [[ -f "$T/escenas/$N.html" ]]; then shot 3840 2160 "$O/$N-limpio.png" "file://$T/escenas/$N.html"
else shot 3840 2160 "$O/$N-limpio.png" "file://$T/escena.html?e=$N"; fi
shot 3840 2160 "$O/$N.png" "file://$T/rotulo.html?img=.salida/$N-limpio.png&n=$N"
sips -s format jpeg -Z 1100 "$O/$N.png" --out "$O/$N-prueba.jpg" >/dev/null 2>&1
echo "Prueba: $O/$N-prueba.jpg"
[[ "$2" == publicar ]] || exit 0
rm -f "$O/$N-video.png"
if [[ -n "$V" ]]; then shot 1920 1080 "$O/$N-video.png" "file://$T/rotulo.html?img=.salida/$N.png&n=$N&w=1920&h=1080&logo=1"
elif [[ -f "$T/originales/$N-video.jpg" ]]; then shot 1920 1080 "$O/$N-video.png" "file://$T/rotulo.html?img=originales/$N-video.jpg&n=$N"
else shot 1920 1080 "$O/$N-video.png" "file://$T/logo.html?img=.salida/$N.png"; fi
sips -s format jpeg -s formatOptions 90 "$O/$N.png" --out "$R/Escritorio/$N.jpg" >/dev/null 2>&1
sips -z 1440 2560 "$O/$N.png" --out "$O/q.png" >/dev/null 2>&1
sips -s format jpeg -s formatOptions 90 "$O/q.png" --out "$R/Escritorio/QHD/$N.jpg" >/dev/null 2>&1
sips -s format jpeg -s formatOptions 90 "$O/$N-video.png" --out "$R/Videollamadas/$N.jpg" >/dev/null 2>&1
sips -z 810 1440 "$O/$N.png" --out "$O/v.png" >/dev/null 2>&1
cwebp -quiet -q 84 "$O/v.png" -o "$R/Vistas/$N.webp"
echo "Publicado: $N"
