/* Babe Killa TV queue search — vanilla JS, no external dependency */
(() => {
  const input = document.getElementById('tv-search');
  const list = document.getElementById('tv-items');
  const status = document.getElementById('tv-search-count');
  const empty = document.getElementById('tv-search-empty');
  if (!input || !list || !status || !empty) return;

  const isFrench = () => document.documentElement.lang.toLowerCase().startsWith('fr');
  const update = () => {
    const query = input.value.trim().toLocaleLowerCase();
    const rows = [...list.children];
    let visible = 0;
    rows.forEach((row) => {
      const match = !query || row.textContent.toLocaleLowerCase().includes(query);
      row.hidden = !match;
      if (match) visible += 1;
    });
    const total = rows.length;
    status.textContent = isFrench()
      ? (query ? visible + ' résultat(s) sur ' + total : total + ' programmes')
      : (query ? visible + ' result(s) of ' + total : total + ' programs');
    empty.hidden = visible !== 0;
    empty.textContent = isFrench()
      ? 'Aucun programme ne correspond à cette recherche.'
      : 'No programs match this search.';
  };

  input.addEventListener('input', update);
  document.addEventListener('bk:language', update);
  const observer = new MutationObserver(update);
  observer.observe(list, { childList: true });
  update();
})();
