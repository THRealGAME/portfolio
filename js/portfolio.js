const melding = document.querySelector('#melding');
const lijst = document.querySelector('#lijst');
const sjabloon = document.querySelector('#project-sjabloon');

function toonProjecten(projecten) {
  if (projecten.length === 0) {
    melding.textContent = 'Er staan nog geen projecten online. Kom binnenkort terug.';
    return;
  }

  for (const project of projecten) {
    const kaartje = sjabloon.content.cloneNode(true);

    const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');
    afbeelding.src = project.afbeelding;
    afbeelding.alt = project.alt;

    const link = kaartje.querySelector('[data-veld="link"]');
    link.href = project.link;
    link.textContent = project.titel;

    kaartje.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;

    lijst.append(kaartje);
  }

  melding.textContent = '';
}

fetch('json/projecten.json')
  .then(function (response) {
    if (response.ok) {
      return response.json();
    } else {
      return Promise.reject(response.status);
    }
  })
  .then(function (data) {
    toonProjecten(data.projecten);
  })
  .catch(function (fout) {
    melding.textContent = 'De projecten konden niet geladen worden. Probeer het later opnieuw.';
    console.error('Fout bij het ophalen: ' + fout);
  });
