const melding = document.querySelector('#melding');
const lijst = document.querySelector('#lijst');
const sjabloon = document.querySelector('#project-sjabloon');

function toonProjecten(projecten) {
  if (projecten.length === 0) {
    melding.textContent = 'Er zijn nog geen projecten.';
    return;
  }

  for (const project of projecten) {
    const kaartje = sjabloon.content.cloneNode(true);

    const afbeelding = kaartje.querySelector('.afbeelding');
    afbeelding.src = project.afbeelding;
    afbeelding.alt = project.alt;

    const link = kaartje.querySelector('.link');
    link.href = project.link;
    link.textContent = project.titel;

    kaartje.querySelector('.samenvatting').textContent = project.samenvatting;

    lijst.appendChild(kaartje);
  }

  melding.textContent = '';
}

fetch('json/projecten.json')
  .then(function (response) {
    if (!response.ok) {
      throw new Error('Laden mislukt, status ' + response.status);
    }
    return response.json();
  })
  .then(function (data) {
    toonProjecten(data.projecten);
  })
  .catch(function (fout) {
    melding.textContent = 'De projecten konden niet geladen worden.';
    console.error(fout);
  });
