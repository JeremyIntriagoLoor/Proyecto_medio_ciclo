const Sede = [-1.047214, -80.457024];
const info = document.getElementById('info');
const estado = document.getElementById('estado');
const boton = document.getElementById('ubicar');

const mapa = L.map('mapa').setView(Sede, 15);
const capa = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
L.tileLayer(capa, {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap',
  referrerPolicy: 'strict-origin-when-cross-origin'
}).addTo(mapa);

L.marker(Sede).addTo(mapa).bindPopup('Sede');

const enlace = `https://www.google.com/maps?q=${Sede[0]},${Sede[1]}`;
const mensaje = `Ubicación de la sede: ${enlace}`;

boton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(mensaje);
    info.textContent = 'Mensaje copiado en el portapapeles. ';
  } catch (err) {
    info.textContent = 'No se pudo copiar. Use este enlace: ';
  }
  const link = document.createElement('a');
  link.href = enlace;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Ver ubicación de la sede';
  info.appendChild(link);
});

function actualizarConexion() {
  const enLinea = navigator.onLine;
  estado.textContent = enLinea ? 'En línea' : 'Sin conexión';
  estado.className = enLinea ? 'online' : 'offline';
}

window.addEventListener('online', actualizarConexion);
window.addEventListener('offline', actualizarConexion);
actualizarConexion();