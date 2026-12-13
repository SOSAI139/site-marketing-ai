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

const djPlayer = document.getElementById('dj-main-player');
const djPlayerTitle = document.getElementById('dj-now-title');
const djPlayerPlaceholder = document.getElementById('dj-player-placeholder');
document.querySelectorAll('#mixes [data-video]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = link.dataset.video;
    if (!djPlayer || !/^[\w-]{11}$/.test(id)) return;
    event.preventDefault();
    djPlayer.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1';
    djPlayer.title = link.dataset.title || 'DJ mix';
    djPlayer.hidden = false;
    if (djPlayerPlaceholder) djPlayerPlaceholder.hidden = true;
    if (djPlayerTitle) djPlayerTitle.textContent = link.dataset.title || 'Selected DJ mix';
    document.querySelectorAll('#mixes [data-video]').forEach((item) => {
      item.closest('.card')?.classList.toggle('is-playing', item === link);
      if (item === link) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
  });
});

function initFilters(){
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

}
initFilters();
document.addEventListener('news:loaded',initFilters);

document.querySelectorAll('footer .footer-nav').forEach(nav=>{
  const link=document.createElement('a');
  link.href='legal.html';
  link.textContent='Mentions légales et confidentialité / Legal & Privacy';
  link.style.whiteSpace='normal';
  nav.append(link);
});

document.querySelectorAll('.bk-player [data-clip]').forEach(button=>{
  const id=button.dataset.clip;
  if(!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
  button.hidden=false;
  button.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    const frame=document.createElement('iframe');
    frame.title=button.querySelector('strong').textContent;
    frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen=true;
    frame.src='https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1&autoplay=1';
    button.replaceWith(frame);
    frame.focus({preventScroll:true});
    frame.scrollIntoView({block:'center',behavior:'instant'});
  },{once:true});
});

const topics=document.querySelector('#bk-topics'),queryField=document.querySelector('#bk-search');
if(topics&&queryField){
 const cards=[...document.querySelectorAll('.bk-tile')],buttons=[...topics.querySelectorAll('button')];
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function filter(){
 const tab=topics.querySelector('[aria-pressed=true]').dataset.tab;
 const terms=norm(queryField.value.trim()).split(/\s+/);
 let count=0;
 for(const card of cards){
 card.hidden=(tab!=='0'&&card.dataset.topic!==tab)||!terms.every(word=>norm(card.textContent).includes(word));
 if(!card.hidden)count++;
 }
 topics.querySelector('span').textContent=count?count+(count===1?' story':' stories'):'No matches. Try All stories or clear your search.';
 }
 buttons.forEach(b=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()});
 queryField.oninput=filter;topics.hidden=queryField.hidden=false;filter();
}
