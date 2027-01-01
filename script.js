const menu = document.getElementById('menu');
menu.addEventListener('click', () => {
  const aperto = document.getElementById('voci').classList.toggle('aperto');
  menu.setAttribute('aria-expanded', aperto);
});

// Conto alla rovescia: 10 luglio 2027, 17:30 ora italiana.
if (document.getElementById('countdown')) {
  const DATA = new Date('2027-07-10T17:30:00+02:00');
  const aggiorna = () => {
    const s = Math.max(0, Math.floor((DATA - Date.now()) / 1000));
    const valori = { giorni: Math.floor(s / 86400), ore: Math.floor(s / 3600) % 24, minuti: Math.floor(s / 60) % 60, secondi: s % 60 };
    for (const [unita, n] of Object.entries(valori)) {
      document.querySelector(`[data-unita="${unita}"]`).textContent = n;
    }
  };
  aggiorna();
  setInterval(aggiorna, 1000);
}

document.getElementById('copia')?.addEventListener('click', async () => {
  const esito = document.getElementById('esito');
  try {
    await navigator.clipboard.writeText(document.getElementById('iban').textContent.replace(/\s/g, ''));
    esito.textContent = 'IBAN copiato.';
  } catch {
    esito.textContent = 'Copia non riuscita: selezionate l’IBAN a mano.';
  }
});

// Chi torna alla Home da un collegamento del sito non rivede l'invito.
document.addEventListener('click', (e) => {
  if (e.target.closest('a[href="index.html"]') && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    sessionStorage.setItem('saltaInvito', '1');
  }
});
