const lat = 51.23017;
const lng = 4.416005;

const kaart = L.map('kaart').setView([lat, lng], 16);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(kaart);

const mijnIcoon = L.icon({
  iconUrl: 'images/logo-marker.svg',
  iconSize: [48, 48],
  iconAnchor: [24, 24],
  popupAnchor: [0, -24]
});

L.marker([lat, lng], {
  icon: mijnIcoon,
  alt: 'Logo van Ayman Elomari op AP Hogeschool, campus Ellermanstraat',
  title: 'AP Hogeschool, campus Ellermanstraat'
})
  .addTo(kaart)
  .bindPopup('AP Hogeschool, campus Ellermanstraat')
  .openPopup();
