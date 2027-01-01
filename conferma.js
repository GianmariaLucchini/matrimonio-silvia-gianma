// Incollare qui l'indirizzo dell'app web di Google (vedi conferme/ISTRUZIONI.md).
const INDIRIZZO_CONFERME = 'https://script.google.com/macros/s/AKfycbyNnKn5xFzb7VS9B8Hy0WJuR8as9JPGhtdh28g0ZP-O8ukqe23cMvYEwufUt4Sv3LsYQQ/exec';

const modulo = document.getElementById('rsvp');
const stato = document.getElementById('stato');
const presenza = document.getElementById('dettagli-presenza');

// Se non partecipano, i campi sugli ospiti non servono.
modulo.addEventListener('change', (e) => {
  if (e.target.name !== 'partecipa') return;
  presenza.hidden = presenza.disabled = e.target.value === 'No';
});

modulo.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!INDIRIZZO_CONFERME) {
    stato.textContent = 'Le conferme online non sono ancora attive: la risposta non è stata inviata.';
    return;
  }
  const bottone = modulo.querySelector('button');
  bottone.disabled = true;
  stato.textContent = 'Invio in corso…';
  try {
    const risposta = await fetch(INDIRIZZO_CONFERME, { method: 'POST', body: new URLSearchParams(new FormData(modulo)) });
    const esito = await risposta.json();
    if (!esito.ok) throw new Error('rifiutata');
    modulo.reset();
    presenza.hidden = presenza.disabled = false;
    stato.textContent = 'Grazie! Abbiamo ricevuto la vostra risposta.';
  } catch {
    stato.textContent = 'Non siamo riusciti a registrare la risposta. Riprovate tra poco o scriveteci.';
  }
  bottone.disabled = false;
});
