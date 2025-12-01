document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('overlay');
  const overlayImg = document.getElementById('overlay-img');
  const overlayText = document.getElementById('overlay-text');
  const overlayClose = document.getElementById('overlay-close');

  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const text = card.querySelector('p');

      overlayImg.src = img.src;
      overlayImg.alt = img.alt;
      overlayText.textContent = text.textContent;

      overlay.style.display = 'flex';
    });
  });

  overlayClose.addEventListener('click', () => {
    overlay.style.display = 'none';
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.style.display = 'none';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      overlay.style.display = 'none';
    }
  });
});