const debianMelding = document.querySelector('#debian-melding');
const debianLijst = document.querySelector('#debian-lijst');
const debianSjabloon = document.querySelector('#debian-sjabloon');

function toonVersies(versies) {
  if (versies.length === 0) {
    debianMelding.textContent = 'Er zijn op dit moment geen versies om te tonen.';
    return;
  }

  for (const versie of versies.slice(0, 4)) {
    const kaartje = debianSjabloon.content.cloneNode(true);

    kaartje.querySelector('[data-veld="naam"]').textContent = 'Debian ' + versie.label;

    if (versie.latest) {
      kaartje.querySelector('[data-veld="laatste"]').textContent = versie.latest.name;
    } else {
      kaartje.querySelector('[data-veld="laatste"]').textContent = 'onbekend';
    }

    if (versie.isEol) {
      kaartje.querySelector('[data-veld="status"]').textContent = 'Geen updates meer';
      kaartje.querySelector('[data-veld="zin"]').textContent = 'Krijgt geen updates meer sinds ' + versie.eolFrom + '.';
    } else {
      kaartje.querySelector('[data-veld="status"]').textContent = 'Krijgt updates';
      kaartje.querySelector('[data-veld="zin"]').textContent = 'Krijgt updates tot ' + versie.eolFrom + '.';
    }

    debianLijst.append(kaartje);
  }

  debianMelding.textContent = '';
}

fetch('https://endoflife.date/api/v1/products/debian')
  .then(function (response) {
    if (response.ok) {
      return response.json();
    } else {
      return Promise.reject(response.status);
    }
  })
  .then(function (data) {
    toonVersies(data.result.releases);
  })
  .catch(function (fout) {
    debianMelding.textContent = 'De gegevens over Debian konden niet worden opgehaald. Probeer het later opnieuw.';
    console.error('Fout bij het ophalen: ' + fout);
  });
