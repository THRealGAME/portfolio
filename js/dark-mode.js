const html = document.documentElement;
const modusKnop = document.querySelector('#modus-knop');

function zetKnoptekst() {
  if (html.classList.contains('dark')) {
    modusKnop.textContent = 'Lichte modus';
  } else {
    modusKnop.textContent = 'Donkere modus';
  }
}

const bewaardeModus = localStorage.getItem('modus');
const toestelDonker = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (bewaardeModus === 'donker' || (bewaardeModus === null && toestelDonker)) {
  html.classList.toggle('dark');
}

zetKnoptekst();

modusKnop.addEventListener('click', function () {
  html.classList.toggle('dark');

  if (html.classList.contains('dark')) {
    localStorage.setItem('modus', 'donker');
  } else {
    localStorage.setItem('modus', 'licht');
  }

  zetKnoptekst();
});
