const viewer = document.querySelector('.viewer');

if (typeof viewer.showModal === 'function') {
  const fullImage = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  let opener;

  document.querySelectorAll('.art-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      opener = link;
      fullImage.src = link.href;
      fullImage.alt = link.querySelector('img').alt;
      caption.textContent = link.closest('figure').querySelector('figcaption span').textContent.trim();
      viewer.showModal();
      event.preventDefault();
    });
  });

  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    opener?.focus();
  });
}
