/* Babe Killa Magazine — working country, genre and article search filters */
(() => {
  const grid = document.querySelector('.bk-grid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.bk-tile')];
  const country = document.getElementById('bk-country');
  const genre = document.getElementById('bk-genre');
  const search = document.getElementById('bk-discover-search');
  const results = document.getElementById('bk-results');
  if (!country || !genre || !search || !results) return;

  const language = () => document.documentElement.lang.toLowerCase().startsWith('fr') ? 'fr' : 'en';
  const genreMatches = (card, value) => {
    if (value === 'all') return true;
    const text = (card.querySelector('.bk-desc small')?.textContent || '') + ' ' +
      (card.querySelector('.bk-desc h2')?.textContent || '');
    const haystack = text.toLocaleLowerCase();
    const aliases = {
      'hip-hop': ['hip-hop', 'hip hop'],
      'r&b': ['r&b', 'r & b', 'rnb'],
      dj: ['dj culture', 'dj mix', 'dj '],
      business: ['music business', 'music industry']
    };
    return (aliases[value] || [value]).some(term => haystack.includes(term));
  };

  function translateControls() {
    const fr = language() === 'fr';
    document.querySelectorAll('.bk-discover [data-fr][data-en]').forEach(el => {
      const value = el.dataset[fr ? 'fr' : 'en'];
      if (value) el.textContent = value;
    });
    search.placeholder = fr ? 'Artiste, chanson ou article…' : 'Artist, song or story…';
    results.textContent = '';
  }

  function render() {
    const selectedCountry = country.value;
    const selectedGenre = genre.value;
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;

    cards.forEach(card => {
      const countryMatch = selectedCountry === 'all' || card.dataset.country === selectedCountry;
      const genreMatch = genreMatches(card, selectedGenre);
      const textMatch = !query || card.textContent.toLocaleLowerCase().includes(query);
      const show = countryMatch && genreMatch && textMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });

    const fr = language() === 'fr';
    results.textContent = visible
      ? (fr ? visible + (visible === 1 ? ' article trouvé' : ' articles trouvés') : visible + (visible === 1 ? ' article found' : ' articles found'))
      : (fr ? 'Aucun article ne correspond à ces filtres. Essaie un autre pays, genre ou mot-clé.' : 'No articles match these filters. Try another country, genre or keyword.');
  }

  country.addEventListener('change', render);
  genre.addEventListener('change', render);
  search.addEventListener('input', render);
  document.addEventListener('bk:language', () => { translateControls(); render(); });
  window.addEventListener('pageshow', () => { translateControls(); render(); });
  translateControls();
  render();
})();
