// L'invito si apre da solo poco dopo il caricamento (o toccandolo) e resta aperto.
const invito = document.getElementById('invito');
const apri = () => invito.classList.remove('chiuso');
invito.addEventListener('click', apri);
// Aspetta che le immagini siano pronte, per non animare pannelli vuoti.
Promise.all([...invito.querySelectorAll('img')].map((i) => i.decode().catch(() => {})))
  .then(() => setTimeout(apri, 1500));
