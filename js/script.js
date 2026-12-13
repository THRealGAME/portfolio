const jaar = new Date().getFullYear();

for (const plek of document.querySelectorAll('[data-jaar]')) {
  plek.textContent = jaar;
}
