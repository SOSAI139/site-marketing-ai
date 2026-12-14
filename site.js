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


/* Shared language preference for Babe Killa Magazine. */
(function(){
  const key='bk-site-language';
  const get=()=>{try{return localStorage.getItem(key)||sessionStorage.getItem('bk-article-language')||'en'}catch(e){return 'en'}};
  const set=(lang)=>{try{localStorage.setItem(key,lang);sessionStorage.setItem('bk-article-language',lang)}catch(e){};document.documentElement.lang=lang;document.dispatchEvent(new CustomEvent('bk:language',{detail:{lang}}));};
  const switcher=document.createElement('div');
  switcher.className='bk-global-language';
  switcher.setAttribute('role','group');
  switcher.setAttribute('aria-label','Website language / Langue du site');
  switcher.style.cssText='display:flex;gap:.35rem;align-items:center;margin-left:auto;padding:.35rem .5rem;font:600 13px system-ui;white-space:nowrap';
  ['fr','en'].forEach(lang=>{const b=document.createElement('button');b.type='button';b.textContent=lang.toUpperCase();b.dataset.siteLang=lang;b.style.cssText='padding:.35rem .55rem;border:1px solid currentColor;border-radius:5px;background:transparent;color:inherit;cursor:pointer';b.addEventListener('click',()=>{set(lang);refresh();});switcher.append(b)});
  function refresh(){const lang=get();document.documentElement.lang=lang;switcher.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.siteLang===lang)));document.querySelectorAll('button[data-lang]').forEach(b=>{if(b.dataset.lang===lang&&b.getAttribute('aria-pressed')!=='true')b.click()});}
  const header=document.querySelector('header .container, header .wrap, .site-header .container, header');
  if(header){header.append(switcher);refresh();}
  window.addEventListener('pageshow',refresh);
})();


/* Hide redundant article language selectors; keep their buttons in the DOM so the header switcher still controls translations. */
(function(){const style=document.createElement('style');style.textContent='.bk-language:has(button[data-lang]), .languages:has(button[data-lang]){display:none!important}';document.head.append(style)})();

/* Global bilingual navigation and interface; preserve existing article layouts. */
(function(){
 const translations={
 'Home':'Accueil','Music':'Musique','Videos':'Vidéos','DJ Mixes':'Mix DJ','News':'Actualités','About':'À propos','Fan Club':'Club des fans','Contact':'Contact','Listen on Spotify':'Écouter sur Spotify','Skip to content':'Aller au contenu','Menu':'Menu',
 'Caribbean Music News':'Actualités musicales caribéennes','Explore Caribbean Music News':'Explorer les actualités musicales caribéennes','Discover stories by country and music style.':'Découvrez les articles par pays et par genre musical.','Search articles':'Rechercher des articles','All stories':'Tous les articles','Search artists or stories':'Rechercher un artiste ou un article','Featured video':'Vidéo à la une','All videos':'Toutes les vidéos','Babe Killa originals':'Créations de Babe Killa','Explore music':'Explorer la musique','Read News':'Lire les actualités','Watch on YouTube':'Regarder sur YouTube','Open access':'Accès libre','Behind the music':'Dans les coulisses','Visit Patreon':'Visiter Patreon','Choose your platform':'Choisissez votre plateforme','Release':'Sortie','Coming soon':'Bientôt disponible','Dancehall':'Dancehall','Reggae':'Reggae','Kompa':'Kompa','Dembow':'Dembow','Soca':'Soca','Reggaeton':'Reggaeton','Music business':'Industrie musicale','DJ culture':'Culture DJ','AI & tools':'IA et outils','All countries':'Tous les pays','All genres':'Tous les genres',
 'Babe Killa is an independent Caribbean music magazine based in Montréal. We cover dancehall, kompa, dembow and reggae through news, features and original productions.':'Babe Killa est un magazine indépendant consacré aux musiques caribéennes. Nous couvrons le dancehall, le kompa, le dembow et le reggae avec des actualités, des dossiers et des productions originales.',
 'Follow the project and find Babe Killa’s posts on Patreon.':'Suivez le projet et retrouvez les publications de Babe Killa sur Patreon.'
 };
 const reverse=Object.fromEntries(Object.entries(translations).map(([a,b])=>[b,a]));
 const key='bk-site-language';
 const original=new WeakMap();
 function translate(lang){
  document.documentElement.lang=lang;
  const nodes=document.querySelectorAll('nav a, .mobile-picks a, .actions a, .section-head a, .feature-copy a, .join a, .back, .kicker, .lead, h1, h2, h3, .filters button, .bk-discover-head p, .bk-search-label, .skip, .header-listen, footer p');
  nodes.forEach(el=>{
   if(el.children.length && !['A','BUTTON'].includes(el.tagName))return;
   if(!original.has(el))original.set(el,el.textContent);
   const base=original.get(el).trim();
   if(lang==='fr' && translations[base])el.textContent=translations[base];
   else if(lang==='en' && translations[base])el.textContent=base;
  });
  document.querySelectorAll('input[placeholder]').forEach(el=>{
   if(!el.dataset.bkOriginalPlaceholder)el.dataset.bkOriginalPlaceholder=el.placeholder;
   el.placeholder=lang==='fr'?(translations[el.dataset.bkOriginalPlaceholder]||el.dataset.bkOriginalPlaceholder):el.dataset.bkOriginalPlaceholder;
  });
 }
 function current(){try{return localStorage.getItem(key)||'en'}catch(e){return'en'}}
 function apply(){translate(current())}
 document.addEventListener('bk:language',e=>translate(e.detail.lang));
 document.addEventListener('news:loaded',apply);
 window.addEventListener('pageshow',apply);
 apply();
})();


/* Complete bilingual magazine UI translations v2 */
(function(){
const dictionary={
'Caribbean Music Magazine · Montréal':'Magazine de musique caribéenne',
'Babe Killa Magazine · Montréal':'Magazine Babe Killa',
'Explore Caribbean Music News':'Explorer les actualités musicales caribéennes',
'Discover stories by country and music style.':'Découvrez les articles par pays et par style musical.',
'Country':'Pays','Music & topics':'Genres et sujets','Search articles':'Rechercher des articles',
'All countries':'Tous les pays','All stories':'Tous les articles','All genres':'Tous les genres',
'Jamaica':'Jamaïque','Haiti':'Haïti','Dominican Republic':'République dominicaine',
'Trinidad & Tobago':'Trinité-et-Tobago','Puerto Rico':'Porto Rico','Canada':'Canada',
'Ukraine':'Ukraine','International / guides':'International / guides','Local scenes':'Scènes locales',
'Music business':'Industrie musicale','DJ culture':'Culture DJ','AI & tools':'IA et outils',
'Join on Patreon':'Rejoindre sur Patreon','Dance · 18+':'Danse · 18+',
'Read News':'Lire les actualités','DJ Mixes · Coming soon':'Mix DJ · Bientôt disponible',
'Watch DOWNLOAD':'Regarder DOWNLOAD','The After Dark Party Album':"L’album After Dark Party",
'More music stories':'Autres articles musicaux','More Caribbean music stories':'Autres articles sur les musiques caribéennes',
'Search artists or stories':'Rechercher un artiste ou un article','Artist, song or story…':'Artiste, chanson ou article…',
'Open access':'Accès gratuit','Featured video':'Vidéo à la une',
'All videos':'Toutes les vidéos','Babe Killa originals':'Créations originales de Babe Killa',
'Explore music':'Explorer la musique','Choose your platform':'Choisissez votre plateforme',
'Behind the music':'Dans les coulisses','Visit Patreon':'Visiter Patreon',
'Release':'Sortie','Coming soon':'Bientôt disponible',
'Independent Caribbean Music Magazine':'Magazine indépendant de musique caribéenne',
'Shabba Ranks — “Ting-A-Ling”: The Sound of Classic Dancehall':'Shabba Ranks — « Ting-A-Ling » : le son du dancehall classique',
'Revisit a dancehall favourite and the distinctive style that helped bring Jamaican music to the world.':'Redécouvrez un classique du dancehall et le style qui a contribué à faire rayonner la musique jamaïcaine.',
'Harmonik’s “Fracas”: A Window into Modern Haitian Kompa':'Harmonik — « Fracas » : le kompa haïtien moderne',
'Harmonik’s official music video and the storytelling behind modern kompa.':'Le clip officiel d’Harmonik et les histoires racontées par le kompa moderne.',
'Ranet — “Це все не те”: Heartbreak and Independence':'Ranet — « Це все не те » : rupture et indépendance',
'Discover how a painful breakup becomes a message of dignity and self-respect.':'Découvrez comment une rupture douloureuse devient un message de dignité et de respect de soi.',
'El Alfa, Yandel and Myke Towers: Where Dembow Meets Reggaeton':'El Alfa, Yandel et Myke Towers : quand le dembow rencontre le reggaeton',
'A cross-genre collaboration connecting Caribbean urban sounds.':'Une collaboration qui réunit plusieurs sonorités urbaines caribéennes.',
'Machel Montano’s “Encore”: Soca, Carnival and Visual Storytelling':'Machel Montano — « Encore » : soca, carnaval et narration visuelle',
'The official music video and the creative team behind it.':'Le clip officiel et l’équipe créative à son origine.',
'Sean Paul: How Dancehall Reached the World':'Sean Paul : comment le dancehall a conquis le monde',
'Sean Paul, Dutty Rock and the Diwali riddim.':'Sean Paul, Dutty Rock et le riddim Diwali.',
'Bob Marley and the Two Lives of “One Love”':'Bob Marley et les deux vies de « One Love »',
'How a Kingston ska tune became the closing song on Exodus.':'Comment un morceau ska de Kingston est devenu la chanson finale d’Exodus.',
'Independent Music Distribution: Spotify, Apple Music and DistroKid':'Distribution musicale indépendante : Spotify, Apple Music et DistroKid',
'A release checklist for independent creators.':'Une liste de vérification pour les artistes indépendants.',
'Spice vs Shenseea: The Queen of Dancehall Debate Explained':'Spice contre Shenseea : le débat sur la reine du dancehall',
'How the Queen of Dancehall debate began and what each artist has said.':'L’origine du débat et les déclarations des deux artistes.',
'Exploring Montreal’s Caribbean Music and Creative Scene':'Découvrir la scène musicale et créative caribéenne de Montréal',
'A guide to connecting with Caribbean music communities in Montreal.':'Un guide pour découvrir les communautés musicales caribéennes de Montréal.',
'Creating Music Videos with Suno and OpenArt':'Créer des clips musicaux avec Suno et OpenArt',
'A production workflow for independent music videos.':'Une méthode de production pour les clips indépendants.',
'Buju Banton: From Dancehall to Roots Reggae':'Buju Banton : du dancehall au roots reggae',
'Buju Banton’s musical evolution and the message of Untold Stories.':'L’évolution musicale de Buju Banton et le message d’Untold Stories.',
'Spice Brings “Volcano” to the Forefront of Dancehall':'Spice met « Volcano » à l’honneur dans le dancehall',
'How to Become a TikTok DJ':'Comment devenir DJ sur TikTok',
'A practical route from bedroom practice to Caribbean DJ content.':'Un parcours pratique pour créer du contenu DJ caribéen.',
'“Soft Girl Era”: Spice Presents a New Visual Mood':'« Soft Girl Era » : Spice présente une nouvelle ambiance visuelle',
'AI and the Future of Caribbean Music':'L’IA et l’avenir des musiques caribéennes',
'How creative tools can support Caribbean music without replacing its cultural roots.':'Comment les outils créatifs peuvent soutenir la musique caribéenne sans effacer ses racines.',
'Mr. Vegas: The Energy of Jamaican Dancehall':'Mr. Vegas : l’énergie du dancehall jamaïcain',
'Organic Marketing Strategies for Independent DJs':'Stratégies de promotion organique pour les DJ indépendants',
'Grow a music audience without buying advertising.':'Développez votre public sans publicité payante.',
'Spice Shares “Clean and Fresh” on the WYFL Riddim':'Spice présente « Clean and Fresh » sur le riddim WYFL',
'Suno’s V6 Transition Demo Opens a Conversation About AI Music':'La démo de transition Suno V6 relance le débat sur la musique IA',
'Spice and Cjthechemist Pair Up on “Degree”':'Spice et Cjthechemist collaborent sur « Degree »',
'Shopify and AI: Opportunities for Small Businesses':'Shopify et l’IA : des possibilités pour les petites entreprises',
'Practical AI applications for independent online shops.':'Des applications pratiques de l’IA pour les boutiques indépendantes.',
'YowLevite and Spice Say “No Competition”':'YowLevite et Spice présentent « No Competition »',
'Free Digital Marketing Training for Music Creators':'Formations gratuites en marketing numérique pour les créateurs musicaux',
'A practical learning plan for creators and small businesses.':'Un programme d’apprentissage pratique pour les créateurs et les petites entreprises.'
};
const originals=new WeakMap();
const selector='.bk-discover label, .bk-discover p, .bk-discover h2, .bk-discover option, .bk-desc h2, .bk-desc p, .bk-desc small, .actions a, .home-hero .kicker, .home-hero .lead, .mobile-picks a, .slice .kicker, .slice .lead, .slice h2, .slice h3, .slice a, .join p, .back, .bk-news header .kicker, .bk-news header h1';
function current(){try{return localStorage.getItem('bk-site-language')||'en'}catch(e){return 'en'}}
function translate(lang){
 document.querySelectorAll(selector).forEach(el=>{
  if(!originals.has(el))originals.set(el,el.textContent);
  const source=originals.get(el);
  const normalized=source.trim();
  const translated=lang==='fr'?dictionary[normalized]:null;
  if(translated!==undefined&&translated!==null)el.textContent=translated;
  else if(lang==='en'&&dictionary[normalized])el.textContent=source;
 });
 const search=document.querySelector('#bk-discover-search');
 if(search)search.placeholder=lang==='fr'?'Artiste, chanson ou article…':'Artist, song or story…';
 const status=document.querySelector('#bk-results');
 if(status&&status.textContent){
  const match=status.textContent.match(/^(\d+) articles? found$/);
  if(lang==='fr'&&match)status.textContent=match[1]+' article'+(match[1]==='1'?'':'s')+' trouvé'+(match[1]==='1'?'':'s');
  else if(lang==='fr'&&status.textContent.startsWith('No articles match'))status.textContent='Aucun article ne correspond à ces filtres. Essayez un autre pays ou genre.';
  else if(lang==='en'&&/^\d+ articles? trouvés?$/.test(status.textContent)){const n=status.textContent.match(/^\d+/)[0];status.textContent=n+' article'+(n==='1'?'':'s')+' found';}
 }
}
document.addEventListener('bk:language',e=>translate(e.detail.lang));
document.addEventListener('news:loaded',()=>translate(current()));
window.addEventListener('pageshow',()=>translate(current()));
document.querySelectorAll('#bk-country,#bk-genre,#bk-discover-search').forEach(el=>el.addEventListener(el.tagName==='INPUT'?'input':'change',()=>queueMicrotask(()=>translate(current()))));
translate(current());
})();
