// The ways into the hidden game: "AI" in the home title, any [data-game-open]
// link, and ?play in the address. The game itself downloads only on opening.

async function play(opener) {
  const { openDriftPatrol } = await import('./element.js');
  await openDriftPatrol(() => {
    const credits = document.querySelector('dialog.credits[open]');
    if (credits) {
      credits.close();
      opener = document.querySelector('[data-credits-open]');
    }
    // The browser hands focus back to whatever had it. Safari doesn't focus a
    // button on click, so do that first.
    opener?.focus({ preventScroll: true });
  });
}

const word = document.querySelector('[data-game-word]');
if (word) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'game-word';
  button.textContent = word.textContent;
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => play(button).catch(console.warn));
  word.replaceWith(button);
}

document.addEventListener('click', event => {
  const link = event.target.closest?.('[data-game-open]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  play().catch(() => location.assign(link.href));
});

if (new URLSearchParams(location.search).has('play')) play().catch(console.warn);
