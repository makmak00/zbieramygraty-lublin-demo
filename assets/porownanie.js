(() => {
  const section = document.getElementById('przed-po');
  const slider = section.querySelector('.suwak');
  const input = slider.querySelector('input');
  const update = () => {
    const percent = input.valueAsNumber;
    slider.style.setProperty('--podzial', percent + '%');
    input.setAttribute('aria-valuetext', percent + '% przed, ' + (100 - percent) + '% po');
  };
  if (CSS.supports('clip-path', 'inset(0)')) {
    input.hidden = false;
    input.addEventListener('input', update);
    window.addEventListener('pageshow', update);
    update();
    slider.classList.add('aktywny');
  }
  const menu = document.querySelector('.menu');
  menu.querySelector('a[href$="#przed-po"]').addEventListener('click', () => { menu.open = false; });
  const dialog = section.querySelector('dialog');
  if (!dialog.showModal) return;
  const big = dialog.querySelector('img');
  for (const link of section.querySelectorAll('a.ujecie')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      big.src = link.href;
      big.alt = link.querySelector('img').alt;
      dialog.querySelector('strong').textContent = link.getAttribute('aria-label').split(': ')[1];
      dialog.showModal();
    });
  }
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
})();
