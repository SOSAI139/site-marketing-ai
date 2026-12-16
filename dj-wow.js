/* Babe Killa TV — accessible program search and type filters */
(() => {
  const input = document.getElementById('tv-search');
  const list = document.getElementById('tv-items');
  const status = document.getElementById('tv-search-count');
  const empty = document.getElementById('tv-search-empty');
  const filters = [...document.querySelectorAll('[data-tv-filter]')];
  if (!input || !list || !status || !empty) return;

  let activeFilter = 'all';
  const isFrench = () => document.documentElement.lang.toLowerCase().startsWith('fr');

  function update() {
    const query = input.value.trim().toLocaleLowerCase();
    const rows = [...list.children];
    let visible = 0;

    rows.forEach(row => {
      const typeMatch = activeFilter === 'all' || row.dataset.kind === activeFilter;
      const textMatch = !query || row.textContent.toLocaleLowerCase().includes(query);
      const show = typeMatch && textMatch;
      row.hidden = !show;
      if (show) visible += 1;
    });

    const total = rows.length;
    status.textContent = isFrench()
      ? (query || activeFilter !== 'all' ? visible + ' résultat(s) sur ' + total : total + ' programmes')
      : (query || activeFilter !== 'all' ? visible + ' result(s) of ' + total : total + ' programs');

    empty.hidden = visible !== 0;
    empty.textContent = isFrench()
      ? 'Aucun programme ne correspond à cette sélection. Essaie un autre filtre ou une autre recherche.'
      : 'No programs match this selection. Try another filter or search.';
  }

  filters.forEach(button => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.tvFilter || 'all';
      filters.forEach(item => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      update();
    });
  });

  input.addEventListener('input', update);
  document.addEventListener('bk:language', update);
  window.addEventListener('pageshow', update);

  const observer = new MutationObserver(update);
  observer.observe(list, { childList: true, subtree: true });
  update();
})();
