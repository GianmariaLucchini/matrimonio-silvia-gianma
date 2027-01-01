// All'arrivo sulla home due ante a tutto schermo, con G e S, si aprono sul sito.
(() => {
  const radice = document.documentElement;
  if (!radice.classList.contains('intro')) return;

  // Tempi in millisecondi.
  const PRIMA_DI_APRIRE = 600;
  // Apertura delle ante più la sosta sull'invito. Su schermi larghi restano
  // visibili anche le pagine laterali e serve un attimo in più per vederle.
  const LARGO = matchMedia('(min-width: 641px)').matches;
  const INVITO_VISIBILE = LARGO ? 2600 : 1700;
  const DISSOLVENZA = 1400;     // come la durata in style.css

  const ingresso = document.getElementById('ingresso');
  const sotto = document.querySelectorAll('body > nav, body > main, body > footer');
  sotto.forEach((e) => { e.inert = true; });

  let aperto = false;
  let uscito = false;
  let attesa;
  const entra = () => {
    if (uscito) return;
    uscito = true;
    clearTimeout(attesa);
    ingresso.classList.add('entra-nel-sito');
    setTimeout(() => {
      radice.classList.remove('intro');
      sotto.forEach((e) => { e.inert = false; });
    }, DISSOLVENZA);
  };
  // Il primo tocco apre le ante, il secondo passa subito al sito.
  const apri = () => {
    if (aperto) return entra();
    aperto = true;
    ingresso.classList.add('aperto');
    ingresso.querySelector('.invito-3d').classList.remove('chiuso');
    attesa = setTimeout(entra, INVITO_VISIBILE);
  };

  window.scrollTo(0, 0);
  ingresso.addEventListener('click', apri);
  document.addEventListener('keydown', apri, { once: true });
  // Si aspettano i font delle iniziali, ma senza bloccare chi ha una rete lenta.
  const pausa = (ms) => new Promise((fatto) => setTimeout(fatto, ms));
  const pronti = Promise.all([document.fonts.load('1em "Petit Formal Script"'), ...[...ingresso.querySelectorAll('.cuore img, .trittico img')].map((i) => i.decode())]);
  Promise.race([pronti, pausa(1500)])
    .catch(() => {})
    .then(() => pausa(PRIMA_DI_APRIRE))
    .then(() => { if (!aperto) apri(); });
})();
