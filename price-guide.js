// Page 2 — guide-price card behaviour.
// Each "Book My Call" card button is a plain #calendar anchor (the calendar
// section is always visible; nothing is shown/hidden). This script only
// remembers which tier was clicked and highlights it.

const cards = document.querySelectorAll('[data-tier-card]');
const note = document.getElementById('selected-tier');

function selectTier(tier) {
  cards.forEach((card) => {
    card.classList.toggle('is-selected', card.dataset.tierCard === tier);
  });
  if (note) {
    note.textContent = `You're interested in: ${tier}`;
    note.hidden = false;
  }
  try {
    sessionStorage.setItem('us_selected_tier', tier);
  } catch (e) {
    /* storage unavailable — ignore */
  }
  // TODO: pass selected tier into the GHL calendar embed (e.g. a hidden
  // field / custom field on the booking form) once configured in GoHighLevel.
}

document.querySelectorAll('.tier-cta').forEach((btn) => {
  btn.addEventListener('click', () => selectTier(btn.dataset.tier));
});

try {
  const saved = sessionStorage.getItem('us_selected_tier');
  if (saved) selectTier(saved);
} catch (e) {
  /* storage unavailable — ignore */
}
