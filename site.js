document.documentElement.classList.add('js');

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
if (menu && navigation) {
  menu.hidden = false;
  menu.addEventListener('click', () => {
    const open = navigation.toggleAttribute('data-open');
    menu.setAttribute('aria-expanded', String(open));
  });
  navigation.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      navigation.removeAttribute('data-open');
      menu.setAttribute('aria-expanded', 'false');
      menu.focus();
    }
  });
}

document.querySelectorAll('[data-video]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = link.dataset.video;
    if (!/^[\w-]{11}$/.test(id)) return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.className = 'media-frame';
    frame.title = link.dataset.title;
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    link.replaceWith(frame);
    frame.focus();
  });
});

document.querySelectorAll('[data-filters]').forEach((filters) => {
  const grid = document.getElementById(filters.getAttribute('aria-controls'));
  if (!grid) return;
  const buttons = [...filters.querySelectorAll('button[data-filter]')];
  const cards = [...grid.querySelectorAll('[data-genre]')];
  const status = document.getElementById(grid.id + '-empty');
  function showGenre(button) {
    const genre = button.dataset.filter;
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    let visible = 0;
    for (const card of cards) {
      card.hidden = genre !== 'all' && !card.dataset.genre.split(' ').includes(genre);
      if (!card.hidden) visible++;
    }
    if (status) status.hidden = visible !== 0;
  }

  for (const button of buttons) button.addEventListener('click', () => showGenre(button));
  const initial = buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
  const dance = buttons.find(button => button.dataset.filter === 'dance');
  if (dance && location.hash === '#dance') showGenre(dance);
  else if (initial) showGenre(initial);
  filters.hidden = false;
});
