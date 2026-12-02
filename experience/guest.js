(() => {
  const menuTitle = document.getElementById('menu-title');
  const modeSwitch = document.getElementById('menu-modes');
  if (menuTitle && modeSwitch) menuTitle.parentElement.append(modeSwitch);
  if (new URLSearchParams(location.search).get('qr') !== '1') return;
  document.body.classList.add('table-menu');
  document.getElementById('menu')?.scrollIntoView();
})();
