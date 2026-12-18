// Résumé: wire the Print button. Progressive enhancement; the PDF link works without JS.
const button = document.querySelector('[data-print]');
if (button instanceof HTMLButtonElement) {
  button.addEventListener('click', () => window.print());
}
