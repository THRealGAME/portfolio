const item = document.querySelector('#menu-portfolio');
const knop = document.querySelector('#submenu-knop');
const submenu = document.querySelector('#submenu');

function openSubmenu() {
  submenu.hidden = false;
  knop.setAttribute('aria-expanded', 'true');
}

function sluitSubmenu() {
  submenu.hidden = true;
  knop.setAttribute('aria-expanded', 'false');
}

// Enter of spatie op de knop opent en sluit het submenu
knop.addEventListener('click', function () {
  if (submenu.hidden) {
    openSubmenu();
  } else {
    sluitSubmenu();
  }
});

// Escape sluit het submenu en zet de focus terug op de knop
item.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !submenu.hidden) {
    sluitSubmenu();
    knop.focus();
  }
});

// Het submenu sluit als de focus het menu-item verlaat (Tab voorbij de laatste link)
item.addEventListener('focusout', function (event) {
  if (!item.contains(event.relatedTarget)) {
    sluitSubmenu();
  }
});

// Klikken naast het menu sluit het ook
document.addEventListener('click', function (event) {
  if (!item.contains(event.target)) {
    sluitSubmenu();
  }
});
