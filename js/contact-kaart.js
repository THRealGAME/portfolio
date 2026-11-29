// Controleer deze coordinaten in Google Maps (rechtermuisknop op de plek) en pas ze zo nodig aan.
const lat = 51.2305;
const lng = 4.4265;

const kaart = L.map('kaart').setView([lat, lng], 16);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(kaart);

L.marker([lat, lng])
  .addTo(kaart)
  .bindPopup('AP Hogeschool, Campus Spoor Noord')
  .openPopup();
