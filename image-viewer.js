(() => {
  const links = [...document.querySelectorAll('a[href]')].filter(link =>
    /\.(png|jpe?g|webp|gif|avif)(?:[?#].*)?$/i.test(link.getAttribute('href'))
  );
  if (!links.length || typeof HTMLDialogElement === 'undefined') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'image-viewer';
  dialog.setAttribute('aria-label', 'Full-size image');
  dialog.innerHTML = '<div class="viewer-toolbar"><a class="viewer-original" target="_blank" rel="noopener">Open original ↗</a><button type="button" class="viewer-close" aria-label="Close image viewer">Close ×</button></div><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const original = dialog.querySelector('.viewer-original');
  const close = () => dialog.close();
  dialog.querySelector('button').addEventListener('click', close);
  dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
  dialog.addEventListener('close', () => { document.documentElement.classList.remove('viewer-open'); });
  links.forEach(link => {
    link.classList.add('image-link');
    const thumbnail = link.querySelector('img');
    if (!link.hasAttribute('aria-label')) link.setAttribute('aria-label', `Enlarge ${thumbnail?.alt || link.dataset.imageCaption || 'image'}`);
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = thumbnail?.alt || link.dataset.imageCaption || 'Full-size image';
      caption.textContent = image.alt;
      original.href = link.href;
      dialog.showModal();
      document.documentElement.classList.add('viewer-open');
    });
  });
})();
