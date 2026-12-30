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
    if (!djPlayer || !new Set(["0h6hemTSVcE","1BiQlHLn1ZA","3elQLWfJ33U","3nYrnbPa5Ag","3pzQXuNNX4o","45n2pd7D3T4","5mE7EtfiATk","6_ILx7TxqOk","7D7r6ldVMEU","7irNX-FGAP0","8QWsfBjOBsQ","9XVrYudYiBc","Avv9n2pPMIg","Bdy1TVvBWFU","EDGYFNhOcCw","EGZuNSzjMw0","F6vcKuLGykY","FQ-k_zzi5xw","FZAx0-nv_YQ","JLzLUrhX09c","JfClZE-3kUQ","KT2fTydxK70","NSFPgxoajAw","NcMv5m9Qb_E","OSA8IcTwqLM","OrYarj3oXLw","Q5M0gIvBplk","QG63b00lD3Q","QLBgicTmbgE","RBN96jsdHTc","S1Pfu4qqceY","S2d0wer8xIw","T3pK66kq2gM","T4LWZCfWcT8","UAO0y7Tt_2c","UAOODr-FI3A","UO7fR6-n25k","Vh72-tIFwE8","WIHNBK5W9vQ","WhVhJuTrzxM","XMIiLXHb6X0","XXl20ofbZrc","Y2y8VlTF8G8","YfSNXpo_4tY","YyDVCg1Of4Y","ZjMgB3NlTNE","ZtBWe2ksCEk","_MMRlmR51xE","_OLc2827fck","a5UaVoO6De0","acotZON_Y-A","alsdAWDBQJQ","b0S19GqVqnY","bQoQcOyO2o8","bbMrDC_xriA","bfzfsmFedHs","c1IZiFJxh6w","cJi1ct1hAWk","clzm-8ropL8","cuUmjydA3zw","cyLIqF6qt6I","dR1t6sorcps","eMs_I69tsu0","ebRrOP2cUP0","fko2e61pv_4","g7WVZcNEbNo","hRcfWAgH5c4","hxQdRUA-g3g","isXBXKnBvEM","2g0FDPHK258","mD2ndpcg7Cw","my3LcX9xX7g","ndjbqt_fROs","oCrfQTCjf-8","p-sO2_1sD-w","pn94uCSHKuo","pvYQ3xUtupk","re6cz-I4hBQ","6WQy0KmOKhA","sl2yWDAU9bM","tzPalMIJ0IQ","u3sW5PJSL-Q","uG2RKcJgvFM","uqygR4XaCyg","v4u0dm6d67s","vDCBcYDrqOk","vGP06IjPdyU","vQQ2tT_0q1w","w01hbGHeZHk","wYAEGTHxj-I","wYL5YOQpMAo","y0p5FsA9M7Y","ypYHVndQzYg"]).has(id)) return;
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
  if(nav.closest('footer').querySelector('.bk-law-foot')) return;
  const link=document.createElement('a');
  link.href='legal.html';
  link.textContent='Mentions légales et confidentialité / Legal & Privacy';
  link.style.whiteSpace='normal';
  nav.append(link);
});

// Video players are initialized centrally by entry-18-v2.js after the saved media choice.

const topics=document.querySelector('#bk-topics'),queryField=document.querySelector('#bk-search');
if(topics&&queryField){
 const cards=[...document.querySelectorAll('.bk-tile')],buttons=[...topics.querySelectorAll('button')];
 const countryField=document.querySelector('#bk-country');
 const genreField=document.querySelector('#bk-genre');
 const discoverSearch=document.querySelector('#bk-discover-search');
 const resultField=document.querySelector('#bk-results');
 const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const genreTerms={
  'hip-hop':['hip-hop','hip hop'],'r&b':['r&b','r & b','rnb'],
  'dj':['dj culture','dj mix'],'business':['music business','music industry']
 };
 function filter(){
 const active=topics.querySelector('[aria-pressed=true]');
 const tab=active?active.dataset.tab:'0';
 const terms=norm(queryField.value.trim()).split(/\s+/).filter(Boolean);
 const country=countryField?countryField.value:'all';
 const genre=genreField?genreField.value:'all';
 const discoverTerms=norm(discoverSearch?discoverSearch.value.trim():'').split(/\s+/).filter(Boolean);
 let count=0;
 for(const card of cards){
  const text=norm(card.textContent);
  const topicMatch=tab==='0'?(card.dataset.topic!=='15'||country==='haiti'||terms.length>0||discoverTerms.length>0):card.dataset.topic===tab;
  const countryMatch=country==='all'||card.dataset.country===country;
  const genreText=norm((card.querySelector('.bk-desc small')?.textContent||'')+' '+(card.querySelector('.bk-desc h2')?.textContent||''));
  const genreMatch=genre==='all'||(genreTerms[genre]||[genre]).some(term=>genreText.includes(norm(term)));
  const searchMatch=terms.every(word=>text.includes(word))&&discoverTerms.every(word=>text.includes(word));
  card.hidden=!(topicMatch&&countryMatch&&genreMatch&&searchMatch);
  if(!card.hidden)count++;
 }
 const fr=document.documentElement.lang.toLowerCase().startsWith('fr');
 const message=count?(fr?count+(count===1?' article trouvé':' articles trouvés'):count+(count===1?' article found':' articles found')):(fr?'Aucun article ne correspond à ces filtres. Essaie un autre pays, genre ou mot-clé.':'No articles match these filters. Try another country, genre or keyword.');
 const topicStatus=topics.querySelector('span');
 if(topicStatus)topicStatus.textContent=count?(fr?count+(count===1?' article':' articles'):count+(count===1?' story':' stories')):(fr?'Aucun résultat':'No matches');
 if(resultField)resultField.textContent=message;
 }
 buttons.forEach(b=>b.addEventListener('click',()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()}));
 queryField.addEventListener('input',filter);
 countryField?.addEventListener('change',filter);
 genreField?.addEventListener('change',filter);
 discoverSearch?.addEventListener('input',filter);
 document.addEventListener('bk:language',filter);
 topics.hidden=false;queryField.hidden=false;filter();
}


/* Shared language preference for Babe Killa Magazine. */
(function(){
  const key='bk-site-language';
  let fallback='fr';
  const get=()=>{try{return localStorage.getItem(key)||sessionStorage.getItem('bk-article-language')||fallback}catch(e){return fallback}};
  const set=(lang)=>{fallback=lang;try{localStorage.setItem(key,lang);sessionStorage.setItem('bk-article-language',lang)}catch(e){};document.documentElement.lang=lang;document.dispatchEvent(new CustomEvent('bk:language',{detail:{lang}}));};
  const switcher=document.createElement('div');
  switcher.className='bk-global-language';
  switcher.setAttribute('role','group');
  switcher.setAttribute('aria-label','Website language / Langue du site');
  switcher.style.cssText='display:flex;gap:.35rem;align-items:center;margin-left:auto;padding:.35rem .5rem;font:600 13px system-ui;white-space:nowrap';
  ['fr','en'].forEach(lang=>{const b=document.createElement('button');b.type='button';b.textContent=lang.toUpperCase();b.dataset.siteLang=lang;b.style.cssText='padding:.35rem .55rem;border:1px solid currentColor;border-radius:5px;background:transparent;color:inherit;cursor:pointer';b.addEventListener('click',()=>{set(lang);refresh();});switcher.append(b)});
  function refresh(){const lang=get();document.documentElement.lang=lang;switcher.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.siteLang===lang)));document.querySelectorAll('button[data-lang]').forEach(b=>{if(b.dataset.lang===lang&&b.getAttribute('aria-pressed')!=='true')b.click()});}
  const header=document.querySelector('header .container, header .wrap, .site-header .container, header:not(.bk-shared-top)');
  if(document.querySelector('.bk-shared-top, .bk-shared-shell')){switcher.hidden=true;switcher.style.display='none';document.body.append(switcher);refresh();}
  else if(header){header.append(switcher);refresh();}
  function updatePage(){
    refresh();
    document.dispatchEvent(new CustomEvent('bk:language',{detail:{lang:get()}}));
  }
  document.addEventListener('DOMContentLoaded',updatePage);
  window.addEventListener('pageshow',updatePage);
})();


/* Hide redundant article language selectors; keep their buttons in the DOM so the header switcher still controls translations. */
(function(){const style=document.createElement('style');style.textContent='.bk-language:has(button[data-lang]), .languages:has(button[data-lang]){display:none!important}';document.head.append(style)})();

if(document.documentElement.hasAttribute('data-bk-home')){
 function renderHome(){
   const en=document.documentElement.lang==='en';
   document.querySelectorAll('[data-bk-attr]').forEach(el=>el.setAttribute(el.dataset.bkAttr,en?el.dataset.bkEn:el.dataset.bkFr));
   document.title=en?'Babe Killa | Caribbean Music Magazine in Montréal':'Babe Killa | Magazine musique caribéenne à Montréal';
   const meta=document.querySelector('meta[name="description"]');
   if(!meta.dataset.fr)meta.dataset.fr=meta.content;
   meta.content=en?'Babe Killa is Montréal’s independent Caribbean music magazine: dancehall, kompa, dembow and reggaeton. Listen to VIRUS, watch Download, hear DJ mixes.':meta.dataset.fr;
 }
 document.addEventListener('bk:language',renderHome);
 renderHome();
}else{
const bkSharedCopy=Object.create(null);
/* Global bilingual navigation and interface; preserve existing article layouts. */
(function(){
 const translations={
 'Editorial standards':'Normes éditoriales', 'Babe Killa is an independent magazine published in Montréal by R.S.V. Services Administratifs Inc.':'Babe Killa est un magazine indépendant publié à Montréal par R.S.V. Services Administratifs Inc.', 'Babe Killa also releases its own music. When we write about our own work, we say so.':'Babe Killa publie aussi sa propre musique. Quand nous parlons de notre travail, nous le précisons.', 'We link to the official video, channel or release page for the songs we cover, so you can check the source.':'Nous renvoyons à la vidéo, à la chaîne ou à la page officielle des morceaux couverts, pour que vous puissiez vérifier la source.', 'We take credits and release dates from official channels, and we do not speculate about artists’ private lives.':'Nous tirons les crédits et les dates de sortie des chaînes officielles, et nous ne spéculons pas sur la vie privée des artistes.', 'Babe Killa uses tools such as Suno to create some of its own productions. Voices and visuals may be synthetic. This does not automatically apply to the artists and DJs we feature.':'Babe Killa utilise notamment Suno pour créer certaines de ses productions. Des voix et des visuels peuvent être synthétiques. Cela ne concerne pas automatiquement les artistes et DJ présentés.', 'Found a mistake? Email contact@babekilla.com and we will correct it and update the date.':'Une erreur? Écrivez à contact@babekilla.com : nous la corrigeons et mettons la date à jour.', 'Email the editors':'Écrire à la rédaction', 'For corrections, press, privacy requests and collaborations: contact@babekilla.com':'Pour les corrections, la presse, les demandes de confidentialité et les collaborations : contact@babekilla.com', 'Published by R.S.V. Services Administratifs Inc., Montréal, Québec, Canada.':'Publié par R.S.V. Services Administratifs Inc., Montréal, Québec, Canada.', 'Send an email':'Envoyer un courriel', 'Home':'Accueil','Music':'Musique','Videos':'Vidéos','DJ Mixes':'Mix DJ','News':'Actualités','About':'À propos','Fan Club':'Club des fans','Contact':'Contact','Listen on Spotify':'Écouter sur Spotify','Skip to content':'Aller au contenu','Menu':'Menu',
 'Caribbean Music News':'Actualités musicales caribéennes','Explore Caribbean Music News':'Explorer les actualités musicales caribéennes','Discover stories by country and music style.':'Découvrez les articles par pays et par genre musical.','Search articles':'Rechercher des articles','All stories':'Tous les articles','Search artists or stories':'Rechercher un artiste ou un article','Featured video':'Vidéo à la une','All videos':'Toutes les vidéos','Babe Killa originals':'Créations de Babe Killa','Explore music':'Explorer la musique','Read News':'Lire les actualités','Watch on YouTube':'Regarder sur YouTube','Open access':'Accès libre','Behind the music':'Dans les coulisses','Visit Patreon':'Visiter Patreon','Choose your platform':'Choisissez votre plateforme','Release':'Sortie','Coming soon':'Bientôt disponible','Dancehall':'Dancehall','Reggae':'Reggae','Kompa':'Kompa','Dembow':'Dembow','Soca':'Soca','Reggaeton':'Reggaeton','Music business':'Industrie musicale','DJ culture':'Culture DJ','AI & tools':'IA et outils','Global sounds':'Sons du monde','Afrobeats':'Afrobeats','Hip-Hop':'Hip-Hop','Dance & performance':'Danse et performance','All countries':'Tous les pays','All genres':'Tous les genres',
 'Babe Killa is an independent Caribbean music magazine based in Montréal. We cover dancehall, kompa, dembow and reggae through news, features and original productions.':'Babe Killa est un magazine indépendant consacré aux musiques caribéennes. Nous couvrons le dancehall, le kompa, le dembow et le reggae avec des actualités, des dossiers et des productions originales.',
 'Follow the project and find Babe Killa’s posts on Patreon.':'Suivez le projet et retrouvez les publications de Babe Killa sur Patreon.'
 };
 Object.assign(bkSharedCopy,translations);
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
 function current(){try{return localStorage.getItem(key)||document.documentElement.lang||'fr'}catch(e){return document.documentElement.lang||'fr'}}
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
Object.assign(bkSharedCopy,dictionary);
const selector='.bk-discover label > span, .bk-discover p, .bk-discover h2, .bk-discover option, .bk-desc h2, .bk-desc p, .bk-desc small, .actions a, .home-hero .kicker, .home-hero .lead, .mobile-picks a, .slice .kicker, .slice .lead, .slice h2, .slice h3, .slice a, .join p, .back, .bk-news header .kicker, .bk-news header h1';
function current(){try{return localStorage.getItem('bk-site-language')||document.documentElement.lang||'fr'}catch(e){return document.documentElement.lang||'fr'}}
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

;(()=>{
 const root=document.querySelector('main.bk-read, main.story, main.bk-story');
 if(!root)return;
 const fr={
 "/ Dance & performance · 2 min read": "/ Danse et performance · 2 min de lecture",
 "Nastya Nass Brings El Alfa’s “Toretto” to a Miami Café": "Nastya Nass fait danser un café de Miami sur « Toretto » d’El Alfa",
 "A café in Miami, a group of dancers and a dembow track built for speed: Nastya Nass turns “Toretto” into a shared dance moment.": "Un café à Miami, un groupe de danseuses et un morceau dembow taillé pour la vitesse : Nastya Nass transforme « Toretto » en moment de danse collectif.",
 "This dance video features suggestive choreography. If YouTube restricts it by age, playback may need to continue on YouTube.": "Cette vidéo de danse présente une chorégraphie suggestive. Si YouTube en limite l’accès selon l’âge, il faudra peut-être poursuivre la lecture sur YouTube.",
 "A choreography video does not need a stage to make a song feel like an event. In her video set at Aroma Espresso Bar in Miami, Nastya Nass brings “Toretto” into a café setting and turns the track into a group dance moment with other women.": "Une vidéo de chorégraphie n’a pas besoin d’une scène pour qu’une chanson devienne un événement. Dans sa vidéo tournée à l’Aroma Espresso Bar de Miami, Nastya Nass installe « Toretto » dans un café et transforme le morceau en moment de danse partagé avec d’autres femmes.",
 "The contrast is part of the appeal: a song built around speed and swagger meets a casual public location. Rather than presenting the choreography as a formal music-video performance, the video’s title frames it as a dance session with friends. That everyday setting gives the routine a social feel and makes the song’s energy the centre of attention.": "Le contraste fait partie de l’attrait : une chanson construite sur la vitesse et l’assurance rencontre un lieu public décontracté. Plutôt que de présenter la chorégraphie comme la prestation formelle d’un clip, le titre de la vidéo la décrit comme une séance de danse entre amies. Ce cadre quotidien donne à la routine un côté social et place l’énergie de la chanson au centre de l’attention.",
 "A routine for experienced dancers": "Une routine pour danseuses expérimentées",
 "Nastya Nass’s YouTube description calls the combination bold and energetic, and identifies it as suitable for intermediate and advanced dancers. That matters for viewers deciding whether to learn along: this is presented as a challenge to repeat and master, not as a first-steps tutorial. Nass’s channel points beginners toward separate basic twerk lessons and training through the NASS FIT ecosystem.": "Dans sa description YouTube, Nastya Nass qualifie l’enchaînement d’audacieux et d’énergique, et l’adresse aux danseuses de niveau intermédiaire et avancé. C’est une précision utile pour qui hésite à apprendre la routine : elle est présentée comme un défi à reprendre et à maîtriser, pas comme un tutoriel de premiers pas. Sa chaîne oriente les débutantes vers des cours de twerk de base séparés et vers les entraînements de l’univers NASS FIT.",
 "For dancers, the value is in studying how a choreographed combination can respond to a track’s momentum. “Toretto” gives the routine a strong, driving musical frame; the group format adds another layer, as individual dancers share the same groove while bringing their own presence to it. Viewers can watch first, then replay sections to pick up the timing and transitions at their own pace.": "Pour les danseuses et danseurs, l’intérêt est d’observer comment un enchaînement chorégraphié peut répondre à l’élan d’un morceau. « Toretto » donne à la routine un cadre musical fort et entraînant ; le format en groupe ajoute une autre dimension, chaque danseuse partageant le même groove tout en y apportant sa propre présence. On peut regarder la vidéo une première fois, puis revoir certains passages pour saisir le timing et les transitions à son rythme.",
 "The track behind the dance": "Le morceau derrière la danse",
 "“Toretto” is credited to El Alfa, Donaty and Fuerza Regida. The collaboration brings together artists associated with different parts of Latin music, giving the dance video a cross-scene context beyond a single performer or audience. The track was released through El Jefe Records; its official video is available on El Alfa’s verified YouTube channel.": "« Toretto » est crédité à El Alfa, Donaty et Fuerza Regida. Cette collaboration réunit des artistes associés à différents courants de la musique latine, ce qui donne à la vidéo de danse un contexte qui dépasse une seule artiste ou un seul public. Le morceau est sorti chez El Jefe Records ; son clip officiel est disponible sur la chaîne YouTube vérifiée d’El Alfa.",
 "The title’s reference to “Toretto” suggests speed and action, and the song leans into that high-energy attitude. Here, the choreography offers a visual response: instead of explaining the track, it invites viewers to feel its pace through movement.": "Le titre, qui fait référence à « Toretto », évoque la vitesse et l’action, et la chanson assume pleinement cette attitude survoltée. Ici, la chorégraphie y répond visuellement : plutôt que d’expliquer le morceau, elle invite à en ressentir le rythme par le mouvement.",
 "A dance video that invites a replay": "Une vidéo de danse qu’on a envie de revoir",
 "The strongest reason to revisit the clip is its combination of music, group energy and an unexpected setting. It can work as entertainment for casual viewers and as a practice reference for dancers comfortable with faster choreography. The café backdrop also makes the performance feel less distant than a large, highly produced stage.": "La meilleure raison de revoir le clip, c’est son mélange de musique, d’énergie collective et de décor inattendu. Il peut divertir le public curieux autant que servir de référence d’entraînement aux danseuses à l’aise avec les chorégraphies rapides. Le café en toile de fond rend aussi la performance plus proche qu’une grande scène très produite.",
 "Watch the official “Toretto” video": "Voir le clip officiel de « Toretto »",
 "← News": "← Actualités",
 "/ Dancehall · 1 min read": "/ Dancehall · 1 min de lecture",
 "Sean Paul: How Dancehall Reached the World": "Sean Paul fait danser le monde au rythme du dancehall",
 "Explore Sean Paul's global dancehall breakthrough, Dutty Rock and the Diwali riddim.": "Retour sur la percée internationale de Sean Paul, l’album Dutty Rock et le riddim Diwali.",
 "Watch video · YouTube": "Voir la vidéo sur YouTube",
 "YouTube receives your IP address and may use cookies when loaded.": "Au chargement, YouTube reçoit votre adresse IP et peut utiliser des témoins.",
 "Open directly on YouTube ↗": "Ouvrir directement sur YouTube ↗",
 "Babe Killa editorial · December 12, 2026": "La rédaction de Babe Killa · 12 décembre 2026",
 "From Jamaican dancehall to global pop": "Du dancehall jamaïcain à la pop mondiale",
 "Sean Paul helped bring Jamaican dancehall to mainstream international audiences in the early 2000s. His album": "Au début des années 2000, Sean Paul a fait découvrir le dancehall jamaïcain au grand public international. Son album",
 "and the success of Get Busy demonstrated how a Jamaican rhythm could connect listeners across borders.": "et le succès de « Get Busy » ont montré comment un rythme jamaïcain pouvait rassembler des auditeurs par-delà les frontières.",
 "The power of the Diwali riddim": "La force du riddim Diwali",
 "Producer Steven “Lenky” Marsden's Diwali riddim provided the foundation for Get Busy, which reached number one on the Billboard Hot 100. Its distinctive rhythmic pulse illustrates the importance of producers in dancehall culture.": "Le riddim Diwali du producteur Steven « Lenky » Marsden porte « Get Busy », numéro un du Billboard Hot 100. Sa pulsation reconnaissable entre toutes rappelle le rôle essentiel des producteurs dans la culture dancehall.",
 "What to listen for": "À écouter de près",
 "Notice how the vocal phrasing interacts with the percussion. The interplay between rhythm and voice is a useful starting point for anyone exploring dancehall as a listener or DJ.": "Prêtez attention au dialogue entre le phrasé vocal et les percussions. Pour les DJ comme pour les mélomanes, c’est une belle porte d’entrée dans le dancehall.",
 "Explore independent Caribbean-inspired music": "Découvrez des artistes indépendants aux influences caribéennes",
 "Listen to Babe Killa": "Écouter Babe Killa",
 "More artist spotlights": "Autres portraits",
 "Buju Banton: From Dancehall to Roots Reggae →": "Buju Banton, du dancehall au reggae roots →",
 "Mr. Vegas: The Energy of Jamaican Dancehall →": "Mr. Vegas et l’énergie du dancehall jamaïcain →",
 "Read next →": "À lire ensuite →",
 "Spice vs Shenseea: The Queen of Dancehall Debate Explained": "Spice et Shenseea, qui est la reine du dancehall ?",
 "Browse all stories": "Tous les articles",
 "/ Reggae · 2 min read": "/ Reggae · 2 min de lecture",
 "Bob Marley and the Two Lives of “One Love”": "Bob Marley et les deux vies de « One Love »",
 "Bob Marley gives you the chorus almost as soon as the record starts. By the time he gets to the difficult question in the first verse, you may already be singing along.": "À peine le disque lancé, Bob Marley vous offre déjà le refrain. Lorsqu’il pose la question délicate du premier couplet, vous chantez peut-être déjà avec lui.",
 "Watch the official video on YouTube ↗": "Voir le clip officiel sur YouTube ↗",
 "Before the reggae classic": "Avant le classique du reggae",
 "In 1965, when the Wailers first recorded “One Love,” Bob Marley was part of a Jamaican vocal group that included Peter Tosh and Bunny Livingston, later known as Bunny Wailer. Listen to that early ska recording and try to keep your heels still. The quick offbeats keep nudging the voices forward. The singers sound like a group of friends trying to get everyone on their feet.": "En 1965, quand les Wailers enregistrent « One Love » pour la première fois, Bob Marley chante aux côtés de Peter Tosh et de Bunny Livingston, futur Bunny Wailer. Écoutez cette première version ska et essayez de garder les talons au sol. Les contretemps rapides poussent les voix en avant. On dirait une bande d’amis décidés à faire lever toute la salle.",
 "Twelve years later, Bob Marley and the Wailers returned to the song for": "Douze ans plus tard, Bob Marley et les Wailers reprennent le morceau sur",
 ". The pace eases. You can hear the bass moving underneath the singing and the little gaps between the guitar strokes. Marley has room to stretch a syllable, wait a fraction of a beat and let the other voices answer him.": ". Le tempo ralentit. On entend la basse cheminer sous les voix et les silences entre les coups de guitare. Marley peut étirer une syllabe, attendre une fraction de temps et laisser les autres voix lui répondre.",
 "Why the title has two halves": "Pourquoi le titre a deux parties",
 "There’s another songwriter in the story. Curtis Mayfield wrote “People Get Ready” for the Impressions, who released it in 1965. In Mayfield’s gospel-inspired song, a train is coming and faith is the ticket. Marley draws on that song when he asks whether there’s a place for someone who has hurt others to save himself.": "Un autre auteur entre en scène. Curtis Mayfield a écrit « People Get Ready » pour les Impressions, qui l’ont enregistrée en 1965. Dans ce morceau inspiré du gospel, un train arrive et la foi sert de billet. Marley y puise une question. Celui qui a fait du mal aux autres peut-il encore trouver le salut ?",
 "It’s a sharp turn. A moment ago, joining in seemed easy. Now the singer is asking us to think about who gets welcomed into the circle, and what forgiveness might cost the people already standing there. The full title, “One Love / People Get Ready,” gives us a clue to how that question found its way into the song.": "Le virage est brusque. Il y a un instant, reprendre le refrain semblait facile. Voilà que le chanteur nous demande qui peut entrer dans le cercle et ce que le pardon coûte à ceux qui s’y trouvent déjà. Le titre complet, « One Love / People Get Ready », indique comment la question s’est glissée dans la chanson.",
 "The final two songs on Exodus": "Les deux derniers titres d’Exodus",
 "Play the last two tracks of": "Écoutez les deux derniers morceaux de",
 "together. On “Three Little Birds,” Marley offers reassurance to a worried listener. Then “One Love” asks everyone within earshot to do something together. The shift from personal comfort to a shared responsibility takes less than the time it takes to turn a record over.": "à la suite. Dans « Three Little Birds », Marley rassure une personne inquiète. Puis « One Love » appelle tous ceux qui l’entendent à agir ensemble. On passe du réconfort individuel à la responsabilité collective en moins de temps qu’il n’en faut pour retourner un disque.",
 "For one last listen, follow the backing voices all the way through. Notice how often they arrive just as Marley leaves a space. By the final chorus, you know exactly where to come in.": "À la dernière écoute, suivez les chœurs du début à la fin. Remarquez comme ils entrent dès que Marley leur laisse un espace. Au dernier refrain, vous savez exactement quand chanter.",
 "Further reading ·": "Pour aller plus loin ·",
 "People on the recording history of “One Love”": "People raconte l’histoire des enregistrements de « One Love »",
 "Back to News": "Retour aux actualités",
 "Buju Banton: From Dancehall to Roots Reggae": "Buju Banton, du dancehall au reggae roots",
 "/ Music business · 2 min read": "/ Industrie musicale · 2 min de lecture",
 "Independent Music Distribution: Spotify, Apple Music and DistroKid": "Distribuer sa musique en indépendant avec Spotify, Apple Music et DistroKid",
 "A release checklist for independent creators.": "Les vérifications à faire avant de sortir un titre en indépendant.",
 "LANDR · How to get your music on Spotify": "LANDR · Mettre sa musique sur Spotify",
 "Prepare your release": "Préparer la sortie",
 "Check the master, artwork, artist spelling and contributor credits. Keep separate folders for audio, artwork, rights records and release metadata.": "Vérifiez le master, la pochette, l’orthographe du nom d’artiste et les crédits. Classez séparément les fichiers audio, les visuels, les justificatifs de droits et les métadonnées.",
 "Choose a distributor": "Choisir un distributeur",
 "Spotify lists DistroKid among its preferred distributors. Compare subscription fees, optional extras, payout terms and what happens to releases if you cancel.": "Spotify compte DistroKid parmi ses distributeurs privilégiés. Comparez les abonnements, les suppléments, les modalités de paiement et le sort de vos titres en cas de résiliation.",
 "Check AI rights": "Vérifier les droits liés à l’IA",
 "DistroKid says AI-assisted tracks must comply with its content rules and that uploaders need rights to all elements. Suno commercial permission is subject to its own terms. Do not confuse distribution acceptance with copyright ownership.": "DistroKid demande que les titres créés avec l’aide de l’IA respectent ses règles et que vous déteniez les droits nécessaires sur chaque élément. Les conditions de Suno régissent l’utilisation commerciale. L’acceptation du titre par un distributeur ne prouve pas que vous détenez les droits d’auteur.",
 "Measure real listeners": "Suivre les écoutes réelles",
 "Use artist dashboards to monitor saves, listener sources and repeat engagement. Avoid guaranteed streams and artificial promotion. Plan your next release around genuine audience response.": "Consultez les ajouts en bibliothèque, les sources d’écoute et les retours des auditeurs dans vos tableaux de bord. Évitez les offres d’écoutes garanties et la promotion artificielle. Préparez la suite en fonction des réactions réelles.",
 "Understand the release pipeline": "Comprendre le circuit de distribution",
 "A distributor delivers recordings and metadata to participating services. The services decide how releases appear and may apply their own content policies. Before selecting a release date, allow time for delivery and possible corrections. Keep the artist name consistent and verify that the release lands on the intended artist profile.": "Le distributeur transmet enregistrements et métadonnées aux plateformes partenaires. Chacune décide de la présentation et applique ses règles. Prévoyez un délai pour la livraison et les corrections. Utilisez toujours le même nom et vérifiez que le titre apparaît sur le bon profil.",
 "Royalties and rights are different": "Distinguer les droits et les redevances",
 "Recording revenue and composition revenue can follow different collection routes. A distributor's payout does not necessarily cover every publishing royalty. Review contributor agreements and determine whether a performing rights organization or publishing administrator is appropriate for your situation. Never register rights you do not control.": "Les revenus de l’enregistrement et de la composition peuvent suivre des circuits différents. Les versements du distributeur ne couvrent pas forcément toutes les redevances d’édition. Relisez les ententes avec vos collaborateurs et évaluez l’utilité d’une société de gestion des droits d’exécution ou d’un administrateur d’édition. Déclarez uniquement les droits que vous contrôlez.",
 "Build a sustainable release calendar": "Établir un calendrier réaliste",
 "Rather than uploading every generated track, select recordings that fit the project identity. Prepare artwork, a short video and a release page in advance. After publication, compare genuine listener engagement across releases. Budget for recurring distribution fees and optional services, and verify current terms before committing.": "Retenez les titres qui correspondent à votre projet. Préparez la pochette, une courte vidéo et une page de présentation. Après publication, comparez les réactions d’une sortie à l’autre. Prévoyez les frais récurrents et les options, puis vérifiez les conditions avant de vous engager.",
 "Further reading": "Pour aller plus loin",
 "Spotify distributor directory": "Répertoire des distributeurs de Spotify",
 "DistroKid distribution": "Distribution avec DistroKid",
 "Shopify and AI: Opportunities for Small Businesses": "Shopify et l’IA pour les petites entreprises",
 "/ Dancehall · 2 min read": "/ Dancehall · 2 min de lecture",
 "Why Spice and Shenseea are debating the Queen of Dancehall title, what each artist has said, and whether a musical clash has been confirmed.": "Pourquoi Spice et Shenseea revendiquent-elles la couronne du dancehall ? Retour sur leurs déclarations et sur la possibilité d’un duel musical.",
 "December 12, 2026 · Caribbean Music News editorial": "12 décembre 2026 · La rédaction de Caribbean Music News",
 "How the dispute began": "L’origine du débat",
 "During an interview with Miami's 103.5 The Beat, Shenseea pointed to her current achievements and streaming performance when discussing who should hold dancehall's unofficial queen title. The remarks prompted a public response from Spice on November 20, according to the": "En entrevue à la station 103.5 The Beat de Miami, Shenseea a évoqué ses succès récents et ses chiffres d’écoute pour parler du titre officieux de reine du dancehall. Spice lui a répondu publiquement le 20 novembre, selon le",
 "Why Spice disagrees": "Les arguments de Spice",
 "Spice emphasized dedication to Jamaican dancehall, live performance and experience in lyrical clashes. She argued that streaming success alone does not establish cultural authority. Her comments about Shenseea's commercial performance are allegations, not independently established sales figures.": "Spice met en avant son engagement envers le dancehall jamaïcain, la scène et son expérience des joutes verbales. Pour elle, les écoutes seules ne suffisent pas à établir une autorité culturelle. Ses propos sur les ventes de Shenseea restent des affirmations sans vérification indépendante.",
 "Shenseea's response": "La réponse de Shenseea",
 "In reporting published December 2 and 4,": "Dans ses articles des 2 et 4 décembre,",
 "described Shenseea's response: she defended her international ambitions and musical versatility, acknowledged Spice's legacy and challenged her to respond through a released song rather than further social media exchanges.": "rapporte que Shenseea défend ses ambitions internationales et sa polyvalence musicale. Elle reconnaît l’héritage de Spice et l’invite à lui répondre en chanson plutôt que de poursuivre les échanges sur les réseaux sociaux.",
 "Has a musical clash happened?": "Le duel musical a-t-il eu lieu ?",
 "The": "Le",
 "Jamaica Observer's December 2 analysis": "Jamaica Observer, dans son analyse du 2 décembre,",
 "discussed the possibility of a lyrical showdown. Our review of the cited reporting has not established that both artists have released opposing diss tracks. A public challenge is not the same as a confirmed musical clash.": "évoque une possible joute verbale. Les sources consultées ne permettent pas de confirmer que les deux artistes ont publié des morceaux pour se répondre. Le défi public reste donc ouvert.",
 "Two approaches to dancehall": "Deux visions du dancehall",
 "The debate raises a wider question about how audiences value musical heritage, international reach and artistic versatility. There is no official competition that determines the title. Listeners can appreciate both artists without treating their achievements as mutually exclusive.": "Comment le public évalue-t-il l’héritage musical, la portée internationale et la polyvalence artistique ? Aucun concours officiel ne décerne cette couronne. On peut apprécier les réussites de chacune.",
 "Watch their official music videos": "Voir leurs clips officiels",
 "These earlier releases illustrate their musical styles; they are not presented as responses to the current dispute.": "Ces titres plus anciens illustrent leurs styles respectifs. Ils précèdent la polémique.",
 "Jamaica Observer — November 20, 2026": "Jamaica Observer — 20 novembre 2026",
 "Jamaica Observer — December 2, 2026": "Jamaica Observer — 2 décembre 2026",
 "DancehallMag — December 2, 2026": "DancehallMag — 2 décembre 2026",
 "DancehallMag — December 4, 2026": "DancehallMag — 4 décembre 2026",
 "Discover Babe Killa music": "Découvrir la musique de Babe Killa",
 "Spice Brings “Volcano” to the Forefront of Dancehall": "Spice met « Volcano » à l’honneur sur la scène dancehall",
 "/ Montréal · 2 min read": "/ Montréal · 2 min de lecture",
 "Exploring Montreal’s Caribbean Music and Creative Scene": "À la découverte de la scène musicale et créative caribéenne de Montréal",
 "A guide to connecting with Caribbean music communities in Montreal.": "Un guide pour rencontrer les communautés musicales caribéennes de Montréal.",
 "Listen across communities": "Écouter chaque communauté",
 "Montreal offers a setting where Haitian, Jamaican and other Caribbean musical traditions can meet. Explore each tradition on its own terms before blending genres in a set.": "À Montréal, les traditions haïtiennes, jamaïcaines et celles des autres îles se côtoient. Découvrez chaque répertoire avant de les réunir dans un mix.",
 "Find local connections": "Créer des liens sur place",
 "Follow cultural organizations, venue calendars and independent DJs. Check dates and accessibility directly with organizers rather than relying on old event listings.": "Suivez les organismes culturels, les salles et les DJ indépendants. Confirmez les dates et l’accessibilité auprès des organisateurs, car certaines annonces restent en ligne longtemps.",
 "Collaborate thoughtfully": "Préparer une collaboration",
 "Offer a short sample mix to potential collaborators. Agree on recording permissions, credits and publication terms before filming a performance.": "Envoyez un court extrait de mix. Avant de filmer, convenez des autorisations, des crédits et des conditions de publication.",
 "Build a local editorial voice": "Donner la parole à la scène locale",
 "Interview willing creators and link to their official work. A bilingual editorial approach can help connect local French-speaking audiences with international English-speaking listeners.": "Interviewez les artistes intéressés et renvoyez vers leurs créations officielles. Une rédaction bilingue peut rapprocher le public francophone local et les auditeurs anglophones à l’étranger.",
 "A city of intersecting musical traditions": "Une ville au croisement des traditions",
 "Montreal's multilingual environment offers opportunities to encounter different musical communities. Haitian kompa, Jamaican dancehall and other Caribbean genres should be understood through their own histories and communities. A DJ who explores these sounds can introduce listeners to distinct traditions rather than flattening them into a single label.": "Le multilinguisme montréalais facilite les rencontres musicales. Le kompa haïtien, le dancehall jamaïcain et les autres genres caribéens ont chacun leur histoire et leurs communautés. Un DJ peut faire entendre ces différences et aider le public à les reconnaître.",
 "How to discover the scene responsibly": "Découvrir la scène avec soin",
 "Consult official event calendars and follow organizers directly. Check the date, venue, admission conditions and accessibility before making plans. For an editorial feature, ask participants for permission to quote them and confirm names and credits. Avoid announcing events based on unverified social posts.": "Consultez les calendriers officiels et suivez les organisateurs. Vérifiez la date, la salle, les conditions d’entrée et l’accessibilité. Pour un reportage, demandez l’autorisation de citer les participants et confirmez noms et crédits. Vérifiez toute annonce vue sur les réseaux avant de la relayer.",
 "Building relationships as a developing DJ": "Nouer des relations quand on débute comme DJ",
 "Start with a short recorded mix that demonstrates your interests. Approach organizers with a clear introduction and a specific reason for contacting them. Offer a manageable collaboration, such as an interview or a guest mix, and agree on how recordings may be shared. Respect a collaborator's decision to decline.": "Enregistrez un court mix représentatif de vos goûts. Présentez-vous aux organisateurs en précisant pourquoi vous les contactez. Proposez une entrevue ou un mix invité, convenez des modalités de partage et respectez les refus.",
 "City of Montreal": "Ville de Montréal",
 "Creating Music Videos with Suno and OpenArt": "Créer des clips avec Suno et OpenArt",
 "/ AI & tools · 2 min read": "/ IA et outils · 2 min de lecture",
 "A production workflow for independent music videos.": "Les étapes de production d’un clip indépendant.",
 "Suno Music · Getting started in Studio 2.0": "Suno Music · Premiers pas dans Studio 2.0",
 "Plan around the audio": "Partir de la bande sonore",
 "Lock the final audio before generating scenes. Mark verse, chorus, instrumental breaks and vocal phrases on a timeline. Build a shot list around those moments.": "Finalisez le son avant de générer les scènes. Marquez les couplets, les refrains, les pauses instrumentales et les phrases chantées sur la ligne de temps. Préparez vos plans autour de ces repères.",
 "Maintain continuity": "Assurer la continuité",
 "Prepare consistent character references and a visual palette. Alternate performance shots with environmental details and wider shots. Generate short tests before spending credits on full scenes.": "Gardez les mêmes références pour les personnages et la palette. Alternez prestations, détails du décor et plans larges. Faites de courts essais avant de dépenser vos crédits sur des scènes entières.",
 "Synchronize the performance": "Synchroniser le chant",
 "Use the exact vocal excerpt for lip synchronization where supported. Inspect mouth closures and consonants against the waveform. Replace mismatched shots with instrumental cutaways rather than pretending they are synchronized.": "Utilisez l’extrait vocal exact lorsque la synchronisation labiale est disponible. Comparez les fermetures de bouche et les consonnes à la forme d’onde. Remplacez les passages décalés par des plans de coupe instrumentaux.",
 "Deliver multiple formats": "Préparer plusieurs formats",
 "Export a horizontal master and vertical edits. Keep faces inside the mobile safe area, check captions and preserve the original audio mix. Review commercial permissions for every asset.": "Exportez un master horizontal et des montages verticaux. Gardez les visages dans la zone visible sur téléphone, vérifiez les sous-titres et conservez le mix original. Contrôlez les autorisations commerciales de chaque élément.",
 "Preproduction saves credits": "Économiser des crédits dès la préparation",
 "Create a storyboard with a shot number, duration, location, wardrobe and intended camera movement. Identify which shots require a visible singing face and which can use atmosphere or dance. A ten-second test of a difficult shot can reveal continuity problems before an entire sequence is generated.": "Dans le scénarimage, indiquez pour chaque plan son numéro, sa durée, le lieu, les vêtements et le mouvement de caméra. Repérez les moments où le visage doit chanter et ceux où la danse ou le décor suffisent. Un essai de dix secondes peut révéler un problème de continuité avant de générer toute la séquence.",
 "Editing and synchronization": "Montage et synchronisation",
 "Import the finished song into an editor and place markers at vocal entrances and strong beats. Use the corresponding audio excerpt for each performance shot. Inspect the result at normal speed and frame by frame where necessary. A cutaway on a beat can conceal a discontinuity, but it cannot repair a visibly incorrect vocal performance.": "Importez le morceau final et marquez les entrées vocales et les temps forts. Associez à chaque plan chanté son extrait sonore. Regardez à vitesse normale, puis image par image au besoin. Une coupe sur le temps peut masquer un raccord, mais un décalage visible des lèvres demande une correction.",
 "A release-ready quality check": "Dernières vérifications",
 "Review the video for inconsistent characters, unwanted text, distorted hands, abrupt lighting changes and incorrect lip movements. Check whether the export preserves the audio without clipping. For vertical edits, reposition shots individually instead of blindly cropping the horizontal master. Keep project files and permission records alongside the final exports.": "Repérez les changements de personnage, les textes parasites, les mains déformées, les variations brusques de lumière et les lèvres décalées. Vérifiez que le son ne sature pas. Recadrez chaque plan vertical séparément. Conservez le projet et les autorisations avec les fichiers exportés.",
 "Suno creation guide": "Guide de création de Suno",
 "AI and the Future of Caribbean Music": "L’IA et l’avenir de la musique caribéenne",
 "/ Reggae · 1 min read": "/ Reggae · 1 min de lecture",
 "Discover Buju Banton's musical evolution and the enduring message of Untold Stories.": "Découvrez le parcours de Buju Banton et le message toujours actuel d’« Untold Stories ».",
 "A voice from Kingston": "Une voix de Kingston",
 "Born Mark Anthony Myrie in Kingston, Buju Banton built a career spanning dancehall and reggae. His musical journey illustrates how Jamaican popular music can move between celebration, reflection and social commentary.": "Né Mark Anthony Myrie à Kingston, Buju Banton a fait carrière dans le dancehall et le reggae. Son parcours montre comment la musique populaire jamaïcaine passe de la fête à la réflexion et à la critique sociale.",
 "The significance of 'Til Shiloh": "L’importance de ’Til Shiloh",
 "Released in 1995,": "Sorti en 1995,",
 "combined his dancehall background with roots reggae influences. Untold Stories takes a more intimate approach, addressing economic hardship and perseverance through a restrained arrangement.": "marie ses racines dancehall au reggae roots. Sur « Untold Stories », un arrangement dépouillé donne une dimension intime au récit des difficultés économiques et de la persévérance.",
 "Pay attention to the expressive vocal delivery and the space around the acoustic instrumentation. The song offers a contrast to the energetic rhythms often associated with dancehall, showing another side of Jamaica's musical vocabulary.": "Écoutez l’expressivité de la voix et l’espace laissé aux instruments acoustiques. Loin des rythmes énergiques souvent associés au dancehall, le morceau révèle une autre facette de la musique jamaïcaine.",
 "Official artist biography": "Biographie officielle",
 "Recording Academy interview": "Entrevue avec la Recording Academy",
 "Sean Paul: How Dancehall Reached the World →": "Sean Paul fait danser le monde au rythme du dancehall →",
 "Spice performs “Volcano,” a single written by Grace “Spice” Hamilton and produced by Antaeus and Spice. Its official video was directed by Calvin D.": "Spice interprète « Volcano », écrit par Grace « Spice » Hamilton et produit par Antaeus et Spice. Calvin D signe le clip officiel.",
 "Some dancehall videos feature suggestive choreography. If YouTube restricts this video by age, playback may need to continue on YouTube.": "Certains clips de dancehall présentent des chorégraphies suggestives. Si YouTube impose une limite d’âge, vous devrez peut-être poursuivre la lecture sur YouTube.",
 "A Spice single shaped by its credits": "L’équipe derrière le titre de Spice",
 "The official channel presents “Volcano” as a Spice single, with production by Antaeus and Spice. The video credits name Calvin D as director, while Grace “Spice” Hamilton is credited as the writer. Those details place the song and its visual presentation at the centre of this release.": "La chaîne officielle présente « Volcano » comme un simple de Spice produit par Antaeus et Spice. Le générique attribue la réalisation à Calvin D et l’écriture à Grace « Spice » Hamilton. On y découvre ainsi les artisans du morceau et de sa mise en images.",
 "When the video premiered": "La première du clip",
 "The official video premiered on May 29, 2026. Its credits identify Calvin D as director and Easy Star Records as distributor. That gives fans a clear trail from the song’s writing and production to the team presenting it on screen.": "Le clip officiel a été présenté le 29 mai 2026. Le générique cite Calvin D à la réalisation et Easy Star Records à la distribution. Les fans peuvent ainsi suivre le parcours du morceau, de l’écriture à l’écran.",
 "Watch the official video": "Voir le clip officiel",
 "Watch “Volcano” from Spice’s official YouTube channel and explore the release directly from its source.": "Retrouvez « Volcano » à la source, sur la chaîne YouTube officielle de Spice.",
 "Visit Spice Official on YouTube": "Voir la chaîne YouTube officielle de Spice",
 "“Soft Girl Era”: Spice Presents a New Visual Mood": "« Soft Girl Era », un nouvel univers visuel pour Spice",
 "/ DJ culture · 2 min read": "/ Culture DJ · 2 min de lecture",
 "How to Become a TikTok DJ": "Comment devenir DJ sur TikTok",
 "A practical route from bedroom practice to Caribbean DJ content.": "De vos premières répétitions à la maison à la création de vidéos de DJ caribéennes.",
 "Alison Wonderland · DJ basics": "Alison Wonderland · Les bases du mix",
 "Learn the fundamentals": "Maîtriser les bases",
 "Practice counting beats and phrases, matching tempo and adjusting channel levels. Record transitions between two tracks before attempting a long set.": "Comptez les temps et les phrases, synchronisez les tempos et réglez les niveaux des pistes. Enregistrez des transitions entre deux titres avant de tenter un long mix.",
 "Build a Caribbean set": "Construire un set caribéen",
 "Choose a clear mood and organize tracks by energy. A dancehall set can move from a warm-up into heavier riddims; kompa and dembow can form separate themed sessions.": "Choisissez une ambiance et classez vos titres par énergie. Commencez doucement en dancehall avant de passer à des riddims plus lourds. Vous pouvez consacrer des séances distinctes au kompa et au dembow.",
 "Film for mobile": "Filmer pour le téléphone",
 "Use a vertical frame that shows your hands and controller. Start with a strong musical moment, keep the audio clean and explain one transition in each short clip.": "Cadrez en vertical pour montrer vos mains et votre contrôleur. Ouvrez sur un moment musical fort, soignez le son et expliquez une transition par vidéo.",
 "Publish responsibly": "Publier de façon responsable",
 "Check music permissions and platform rules before posting or going live. Owning a recording or subscribing to a streaming service does not automatically grant every public performance or video right.": "Vérifiez les autorisations musicales et les règles des plateformes avant de publier ou de diffuser en direct. Posséder un enregistrement ou un abonnement ne confère pas automatiquement tous les droits de diffusion publique ou d’utilisation vidéo.",
 "A four-week practice routine": "Quatre semaines de pratique",
 "In the first week, learn to identify the first beat of a phrase and cue a second track. In week two, practice matching tempos and using the equalizer without abrupt volume jumps. In week three, record a short themed set. In week four, review the recording and publish a clean excerpt. Progress should be measured by consistency rather than the number of effects used.": "La première semaine, repérez le premier temps d’une phrase et préparez le départ du second morceau. La deuxième, synchronisez les tempos et travaillez l’égalisation sans saut de volume. La troisième, enregistrez un court set thématique. La quatrième, réécoutez-le et publiez un extrait soigné. Mesurez vos progrès à la régularité des transitions.",
 "How to structure a short set": "Structurer un set court",
 "Choose an opening track with a clear groove, a second track that raises the energy and a final track that delivers a memorable payoff. Rehearse the transitions separately. When moving between genres, consider half-time relationships and use a deliberate break if the rhythms do not blend naturally.": "Ouvrez avec une pulsation nette, montez en énergie sur le deuxième titre et terminez sur un moment mémorable. Répétez chaque transition séparément. Entre deux genres, essayez un rapport de tempo du simple au double ou marquez une pause si les rythmes se marient mal.",
 "From practice to a public identity": "De la répétition à l’identité publique",
 "A developing DJ can make learning itself part of the editorial story. Show a transition before and after practice, explain the selection and invite listeners to suggest a genre. Do not claim professional bookings or experience that you have not earned. Babe Killa's developing Caribbean DJ project offers an example of a concept that can be documented honestly.": "Votre apprentissage peut devenir le sujet de vos vidéos. Montrez une transition avant et après répétition, expliquez votre sélection et laissez le public proposer un genre. Présentez votre expérience et vos engagements avec exactitude. Le projet DJ caribéen en développement de Babe Killa permet de raconter cette progression.",
 "TikTok support": "Aide TikTok",
 "YouTube creators": "Créateurs YouTube",
 "Organic Marketing Strategies for Independent DJs": "Se faire connaître sans publicité payante quand on est DJ indépendant",
 "Written by Spice, “Soft Girl Era” is accompanied by an official music video directed by Spice, Rizzy and Fixaveli.": "Spice a écrit « Soft Girl Era » et en a réalisé le clip officiel avec Rizzy et Fixaveli.",
 "A song guided by Spice’s own vision": "Une chanson portée par la vision de Spice",
 "Spice is credited as the writer of “Soft Girl Era” and as one of the video’s directors, alongside Rizzy and Fixaveli. The production credits also identify Rizzy for editing and colour. The result gives the song a visual treatment guided by the artist and her collaborators.": "Spice signe le texte de « Soft Girl Era » et partage la réalisation avec Rizzy et Fixaveli. Rizzy assure aussi le montage et l’étalonnage. L’univers visuel du titre reflète ainsi les choix de l’artiste et de ses collaborateurs.",
 "Spice’s creative direction": "La direction artistique de Spice",
 "The official video premiered on January 23, 2026. Spice, Rizzy and Fixaveli are credited as directors; Rizzy also handled editing and colour. The production credits connect the track’s message to a visual approach shaped by the artist and her collaborators.": "Le clip officiel a été présenté le 23 janvier 2026. Spice, Rizzy et Fixaveli se partagent la réalisation. Rizzy signe le montage et la couleur. Ces choix visuels prolongent le message du morceau.",
 "Watch “Soft Girl Era” from Spice’s official YouTube channel and explore the release directly from its source.": "Découvrez « Soft Girl Era » sur la chaîne YouTube officielle de Spice.",
 "Mr. Vegas: The Energy of Jamaican Dancehall": "Mr. Vegas et l’énergie du dancehall jamaïcain",
 "How creative tools can support Caribbean music without replacing its cultural roots.": "Comment les outils de création peuvent soutenir la musique caribéenne tout en préservant ses racines culturelles.",
 "Babe Killa · Dancehall Short": "Babe Killa · Court extrait dancehall",
 "Start with the rhythm": "Commencer par le rythme",
 "Dancehall, Haitian kompa and Dominican dembow each have distinct musical traditions. A producer should study recordings, rhythmic patterns and the role of bass before asking an AI system to generate a track. Treat the first output as a sketch, not a finished record.": "Le dancehall, le kompa haïtien et le dembow dominicain ont chacun leurs traditions. Étudiez les enregistrements, les motifs rythmiques et la place de la basse avant de demander un titre à une IA. Traitez le premier résultat comme une ébauche.",
 "Keep creative control": "Garder la maîtrise artistique",
 "Write original lyrics, choose arrangements deliberately and compare multiple takes. Document the human decisions that shape the final recording. Avoid prompts designed to impersonate a recognizable singer.": "Écrivez vos paroles, choisissez les arrangements et comparez plusieurs prises. Consignez les décisions humaines qui façonnent l’enregistrement. Évitez les consignes visant à imiter une voix reconnaissable.",
 "Understand commercial rights": "Comprendre les droits commerciaux",
 "Suno distinguishes permitted commercial downloads from non-commercial use. Its terms also restrict commercial use of remixes made through its remix features. Permission to monetize is not a guarantee of copyright protection. Keep records of your subscription and permitted downloads.": "Suno distingue les téléchargements autorisés pour un usage commercial des utilisations non commerciales. Ses conditions limitent aussi l’exploitation des remix créés avec ses fonctions de remixage. La permission de monétiser ne garantit pas la protection du droit d’auteur. Conservez les preuves d’abonnement et de téléchargement autorisé.",
 "Build a recognizable sound": "Créer une signature sonore",
 "A coherent catalog is more useful than a flood of unrelated tracks. Select a few strong releases and test them with listeners before expanding.": "Privilégiez un catalogue cohérent. Sélectionnez quelques titres forts et faites-les écouter avant d’élargir votre répertoire.",
 "The cultural question": "La dimension culturelle",
 "A Caribbean production is not defined by a tempo alone. In dancehall, the relationship between a vocalist and a riddim can be central to the identity of a record. Kompa relies on a different relationship between guitar, percussion and bass. Producers who use generative tools should listen closely to these distinctions rather than treating Caribbean music as one interchangeable style.": "Le tempo seul ne définit pas une production caribéenne. En dancehall, le dialogue entre voix et riddim peut donner son identité au morceau. En kompa, la guitare, les percussions et la basse entretiennent une autre relation. Ces nuances méritent une écoute attentive quand on utilise des outils génératifs.",
 "A practical production experiment": "Un exercice de production",
 "Start with an original chorus and describe the instrumentation without naming a living performer. Generate several arrangements, then compare their groove, vocal phrasing and transitions. Keep a version log and reject outputs that sound too close to an existing recording. A useful experiment is to compare a sparse arrangement with a fuller one while keeping the lyrics unchanged.": "Partez d’un refrain original et décrivez les instruments sans citer d’artiste vivant. Générez plusieurs arrangements et comparez pulsation, phrasé et transitions. Notez les versions et écartez celles qui ressemblent trop à un enregistrement existant. Essayez un arrangement dépouillé puis un autre plus dense sur les mêmes paroles.",
 "What independent creators should watch": "Points de vigilance pour les indépendants",
 "Platform rules and copyright law are separate questions. A service may grant commercial permission without guaranteeing exclusive rights. Before release, retain the applicable terms, generation dates, human contributions and any third-party licenses. Where ownership is uncertain, seek qualified legal advice rather than assuming a paid subscription settles every issue.": "Les règles des plateformes et le droit d’auteur sont deux sujets distincts. Un service peut permettre l’exploitation commerciale sans garantir l’exclusivité. Conservez les conditions applicables, les dates de génération, les contributions humaines et les licences de tiers. Si la propriété reste incertaine, consultez un juriste, même avec un abonnement payant.",
 "Suno terms": "Conditions de Suno",
 "Commercial rights": "Droits commerciaux",
 "Suno’s V6 Transition Demo Opens a Conversation About AI Music": "La démo de transition vers Suno V6 ouvre le débat sur la musique assistée par IA",
 "Explore Mr. Vegas, Heads High and the dancehall singjay tradition.": "Découvrez Mr. Vegas, « Heads High » et la tradition du singjay en dancehall.",
 "A distinctive Jamaican singjay": "Un singjay jamaïcain au style singulier",
 "Clifford Smith, known as Mr. Vegas, emerged in the late 1990s with recordings including Nike Air and Heads High. His style brings together melodic singing and rhythmic deejay delivery, a combination often described as singjay.": "Clifford Smith, alias Mr. Vegas, se fait connaître à la fin des années 1990 avec « Nike Air » et « Heads High ». Son style mêle chant mélodique et débit rythmé du deejay, une combinaison souvent appelée singjay.",
 "Heads High and international dance floors": "« Heads High » sur les pistes du monde entier",
 "Heads High became a breakthrough recording and gave its name to his 1998 album on Greensleeves. Later releases such as Pull Up and Hot Wuk extended his dancehall catalogue and international reach.": "« Heads High » marque sa percée et donne son nom à son album de 1998 chez Greensleeves. « Pull Up » et « Hot Wuk » enrichissent ensuite son répertoire dancehall et élargissent son public international.",
 "Listen for the repeated vocal hook and the relationship between bass and percussion. The track is a useful example of how a memorable vocal pattern can become the center of a dance-floor record.": "Suivez le motif vocal répété et le dialogue entre basse et percussions. Le morceau montre comment une phrase vocale mémorable peut devenir le cœur d’un titre taillé pour la danse.",
 "Reggaeville biography": "Biographie sur Reggaeville",
 "Amsterdam Dance Event artist profile": "Portrait de l’artiste à l’Amsterdam Dance Event",
 "Spice Shares “Clean and Fresh” on the WYFL Riddim": "Spice dévoile « Clean and Fresh » sur le WYFL Riddim",
 "Grow a music audience without buying advertising.": "Développer son public sans acheter de publicité.",
 "Henry Fong · Music marketing strategies": "Henry Fong · Stratégies de promotion musicale",
 "Choose a clear identity": "Définir son identité",
 "Describe your genre and what viewers will hear. A consistent Caribbean DJ identity is easier to recognize than a channel that changes direction every day.": "Précisez votre genre et ce que le public entendra. Une chaîne consacrée aux mix caribéens sera plus facile à reconnaître si elle garde un fil conducteur.",
 "Turn one set into several stories": "Tirer plusieurs sujets d’un seul set",
 "Cut a transition tutorial, a dance moment and a short performance from a single recording. Give each clip a different opening rather than publishing identical edits.": "Découpez une leçon de transition, un moment de danse et une courte prestation dans le même enregistrement. Donnez à chaque extrait une ouverture différente.",
 "Make discovery easier": "Faciliter la découverte",
 "Use descriptive titles and natural genre keywords. Link related videos and your DJ mixes from relevant editorial articles. Avoid misleading artist names or keyword stuffing.": "Choisissez des titres descriptifs et nommez naturellement les genres. Reliez vos articles aux vidéos et mix pertinents. Évitez les noms d’artistes trompeurs et les accumulations de mots-clés.",
 "Measure and improve": "Mesurer et améliorer",
 "Compare retention and meaningful interactions across similar clips. Repeat formats that attract genuine viewers, and change one element at a time so the results are interpretable.": "Comparez la fidélisation et les échanges sur des extraits similaires. Reprenez les formats qui attirent de vrais auditeurs et changez un élément à la fois pour comprendre les résultats.",
 "Create an editorial calendar": "Créer un calendrier éditorial",
 "Assign a purpose to each publication: discovery, education or community. A discovery clip can open with a strong transition, an educational clip can explain a mixing technique, and a community post can invite listeners to choose the next genre. Reuse the same recording only when the resulting clips offer distinct value.": "Donnez un objectif à chaque publication. Pour attirer de nouveaux auditeurs, ouvrez sur une transition forte. Pour enseigner, expliquez une technique. Pour faire participer la communauté, proposez un vote sur le prochain genre. Réutilisez un enregistrement si chaque extrait apporte quelque chose de différent.",
 "Connect the website and social channels": "Relier le site aux réseaux sociaux",
 "A useful article about dancehall mixing can link to a relevant DJ video, while the video description can direct viewers to the article. This creates a coherent path for interested listeners. Write descriptive page titles and internal links, but avoid inserting unrelated famous artists merely to capture searches.": "Un article sur le mix dancehall peut renvoyer à une démonstration vidéo dont la description invite à lire l’article. Le public peut ainsi approfondir le sujet. Rédigez des titres et des liens explicites sans glisser des noms célèbres sans rapport avec le contenu.",
 "Evaluate results without paid promotion": "Évaluer les résultats sans promotion payante",
 "Compare clips of similar duration and format. Track watch time, comments, profile visits and meaningful link clicks where available. Small audiences produce noisy statistics, so avoid drawing strong conclusions from a single post. Keep a simple weekly record and use it to choose the next experiment.": "Comparez des clips de durée et de format similaires. Suivez le temps de visionnement, les commentaires, les visites de profil et les clics utiles disponibles. Les chiffres fluctuent beaucoup avec un petit public. Notez-les chaque semaine pour choisir le prochain essai et évitez de conclure après une seule publication.",
 "“Clean and Fresh” is Spice’s entry on the WYFL Riddim, produced by DJ Mac and Crash Dummy. The official video was directed by Logics.": "Avec « Clean and Fresh », Spice pose sa voix sur le WYFL Riddim produit par DJ Mac et Crash Dummy. Logics signe le clip officiel.",
 "One riddim, several creative voices": "Un riddim, plusieurs voix créatives",
 "The title identifies “Clean and Fresh” as part of the WYFL Riddim. Its official description credits DJ Mac and Crash Dummy as producers, Logics as video director, and the Anthony Girls as dancers. Those credits connect Spice’s performance to a wider riddim project and its visual team.": "Le titre rattache « Clean and Fresh » au WYFL Riddim. La description officielle cite DJ Mac et Crash Dummy à la production, Logics à la réalisation et les Anthony Girls à la danse. Ces crédits situent la prestation de Spice dans un projet collectif.",
 "Part of the WYFL Riddim": "Au sein du WYFL Riddim",
 "The video premiered on March 9, 2026. Its official credits name DJ Mac and Crash Dummy as producers, Logics as director, and the Anthony Girls as dancers. The shared riddim gives the release a place within a larger dancehall project.": "Le clip a été présenté le 9 mars 2026. DJ Mac et Crash Dummy en signent la production musicale, Logics la réalisation et les Anthony Girls la danse. Le riddim commun relie le titre à un projet dancehall plus vaste.",
 "Watch “Clean and Fresh” from Spice’s official YouTube channel and explore the release directly from its source.": "Retrouvez « Clean and Fresh » sur la chaîne YouTube officielle de Spice.",
 "Spice and Cjthechemist Pair Up on “Degree”": "Spice et Cjthechemist se retrouvent sur « Degree »",
 "A video on the official Suno Music channel is titled as a V6 transition demo, offering a starting point for discussion about AI-assisted music creation.": "Sur sa chaîne officielle, Suno Music présente une vidéo comme une démo de transition vers la V6. De quoi ouvrir une discussion sur la création musicale assistée par IA.",
 "Suno Music · V6 transition demo": "Suno Music · Démo de transition vers la V6",
 "The sixth video in this collection is a demo published on the official Suno Music channel. Its title refers to a transition to V6, placing it in the wider conversation around AI-assisted music tools.": "La sixième vidéo de cette sélection est une démonstration publiée sur la chaîne officielle Suno Music. Son titre évoque le passage à la V6 et s’inscrit dans le débat sur les outils de création musicale assistée par IA.",
 "A demo to explore directly": "Voir la démo à la source",
 "The video listing does not include a description, so this article makes no claims about the specific features shown. It invites musicians and listeners to watch the source and form their own view of how creative tools are changing.": "La vidéo est publiée sans description. Nous ne pouvons donc pas préciser quelles fonctions elle présente. Musiciens et auditeurs peuvent regarder la démo pour se faire leur propre idée de l’évolution de ces outils.",
 "Keeping the artist in control": "L’artiste aux commandes",
 "For independent artists, the useful question is how a tool can support an idea while leaving the artist in control of the direction, choices and final sound. Watch the demo and consider what role AI tools should play in a creative process.": "Pour les artistes indépendants, comment un outil peut-il servir une idée tout en laissant à l’artiste la direction, les décisions et le son final ? Regardez la démo en vous demandant quelle place vous donneriez à l’IA dans votre démarche.",
 "The official “Degree” video pairs Spice with Cjthechemist. Its credits list Grace Hamilton as writer and Spice, Rizzy and Fixaveli as directors.": "Le clip officiel de « Degree » réunit Spice et Cjthechemist. Le générique cite Grace Hamilton à l’écriture et Spice, Rizzy et Fixaveli à la réalisation.",
 "A collaboration in front of and behind the camera": "Une collaboration devant et derrière la caméra",
 "“Degree” brings Spice and Cjthechemist together in an official video. The published credits list Grace Hamilton as the writer and Spice, Rizzy and Fixaveli as directors, with Rizzy also credited for editing. The production credits offer a useful look at the creative team behind the visual.": "Spice et Cjthechemist partagent l’affiche de « Degree ». Grace Hamilton signe le texte. Spice, Rizzy et Fixaveli assurent la réalisation, et Rizzy le montage. Le générique permet de découvrir l’équipe qui a imaginé le clip.",
 "Credits behind “Degree”": "Le générique de « Degree »",
 "The video premiered on February 9, 2026. The official credits name Rizzy as editor, with Spice, Rizzy and Fixaveli sharing directing duties. These details show how the artist’s collaboration with Cjthechemist continues through the visual production as well.": "Le clip a été présenté le 9 février 2026. Rizzy en assure le montage et partage la réalisation avec Spice et Fixaveli. La collaboration de Spice avec Cjthechemist se prolonge ainsi dans la production visuelle.",
 "Watch “Degree” from Spice’s official YouTube channel and explore the release directly from its source.": "Regardez « Degree » sur la chaîne YouTube officielle de Spice.",
 "YowLevite and Spice Say “No Competition”": "YowLevite et Spice signent « No Competition »",
 "Practical AI applications for independent online shops.": "Des usages concrets de l’IA pour les boutiques indépendantes en ligne.",
 "Shopify · Sidekick AI upgrades": "Shopify · Nouveautés de l’assistant IA Sidekick",
 "Start with customer questions": "Partir des questions de la clientèle",
 "Use AI to draft answers about product dimensions, ordering and delivery, then verify each statement against actual business policies. Never invent stock or delivery promises.": "Faites rédiger des réponses sur les dimensions, les commandes et la livraison, puis vérifiez chaque détail dans vos politiques. Ne promettez jamais de stocks ni de délais sans les confirmer.",
 "Improve product discovery": "Aider à trouver les produits",
 "Write clear product names and descriptions, organize collections and add useful image descriptions. For custom products, explain minimum quantities and the quotation process.": "Nommez et décrivez clairement vos produits, organisez les collections et décrivez les images. Pour les commandes personnalisées, indiquez les quantités minimales et la marche à suivre pour obtenir une soumission.",
 "Protect customer trust": "Préserver la confiance",
 "Use genuine product photographs for purchase decisions. Generated lifestyle visuals should not misrepresent the goods. Avoid sending sensitive customer records into tools without appropriate safeguards.": "Montrez de vraies photos des produits pour guider les achats. Les mises en scène générées doivent représenter fidèlement les articles. Protégez les données sensibles avant d’utiliser un outil externe.",
 "Measure before spending": "Mesurer avant de dépenser",
 "Track inquiries, conversion and order margins. Test a small change to the store and compare results before paying for new marketing tools.": "Suivez les demandes, les conversions et la marge par commande. Testez un petit changement et comparez les résultats avant d’acheter de nouveaux outils marketing.",
 "A realistic custom candy example": "Exemple d’une confiserie personnalisée",
 "A custom confectionery store can use AI to draft a guide explaining packaging choices, event types and the quotation process. The owner must verify every minimum order, ingredient claim and delivery estimate against supplier information. A polished description is not useful if it promises something the business cannot deliver.": "Une confiserie peut utiliser l’IA pour rédiger un guide des emballages, des événements et des demandes de soumission. Le propriétaire doit vérifier les minimums, les ingrédients et les délais auprès du fournisseur. Même une description soignée perd son utilité si la boutique ne peut tenir ses promesses.",
 "Improve the buying journey": "Simplifier le parcours d’achat",
 "Separate ready-to-buy products from custom quotation requests. Use real product images and make quantities and packaging easy to compare. Ask only for information necessary to prepare a quotation. Test the mobile experience by completing the same steps a customer would take.": "Séparez les achats directs des demandes sur mesure. Montrez de vraies photos et facilitez la comparaison des quantités et des emballages. Demandez uniquement les renseignements nécessaires à la soumission. Testez toutes les étapes sur téléphone comme le ferait un client.",
 "Make measurement practical": "Choisir des indicateurs utiles",
 "Define a completed quotation request as a meaningful outcome and track it consistently. Review the number of qualified inquiries alongside actual orders and margins. With limited traffic, qualitative feedback may be more useful than formal A/B testing. Prioritize changes that reduce confusion before purchasing additional apps.": "Comptez systématiquement les demandes de soumission complètes. Comparez les demandes qualifiées aux commandes et aux marges. Lorsque le trafic est faible, les commentaires des clients peuvent être plus utiles qu’un test A/B. Éliminez d’abord les sources de confusion avant d’acheter d’autres applications.",
 "Shopify Help Center": "Centre d’aide Shopify",
 "Shopify changelog": "Journal des nouveautés Shopify",
 "Free Digital Marketing Training for Music Creators": "Formations gratuites en marketing numérique pour les créateurs de musique",
 "YowLevite and Spice join for “No Competition,” an official visualizer produced by YowLevite Productions.": "YowLevite et Spice se réunissent sur « No Competition », dont la vidéo d’accompagnement officielle est produite par YowLevite Productions.",
 "A confident message, set to a visualizer": "Une affirmation de soi en images",
 "“No Competition” pairs Spice with YowLevite, whose production company is credited on the official visualizer. The song’s central idea is self-confidence and staying in one’s own lane. The visualizer offers a straightforward way to follow the collaboration and its dancehall sound.": "« No Competition » réunit Spice et YowLevite, dont la société de production signe la vidéo officielle. Le morceau invite à croire en soi et à suivre sa propre voie. La vidéo permet de découvrir leur collaboration et sa sonorité dancehall.",
 "A message of self-confidence": "Un message de confiance",
 "The visualizer premiered on March 24, 2026. Its central idea is confidence and staying in one’s own lane, while the production is credited to YowLevite Productions. The pairing makes “No Competition” a collaboration between Spice’s dancehall performance and YowLevite’s production.": "Présentée le 24 mars 2026, la vidéo met en avant la confiance en soi et la liberté de tracer sa route. YowLevite Productions assure la production et accompagne la prestation dancehall de Spice.",
 "Watch “No Competition” from Spice’s official YouTube channel and explore the release directly from its source.": "Découvrez « No Competition » sur la chaîne YouTube officielle de Spice.",
 "A practical learning plan for creators and small businesses.": "Un parcours pratique pour les créateurs et les petites entreprises.",
 "Damian Keyes · Music marketing in three minutes": "Damian Keyes · Le marketing musical en trois minutes",
 "Week one: search visibility": "Semaine 1 — Visibilité dans les recherches",
 "Study search fundamentals and rewrite a page title and description. Make the page genuinely useful rather than repeating keywords.": "Étudiez les bases du référencement, puis réécrivez le titre et la description d’une page. Privilégiez son utilité pour le lecteur et évitez les répétitions de mots-clés.",
 "Week two: analytics": "Semaine 2 — Analyse des données",
 "Learn to distinguish traffic, engagement and conversions. Define a meaningful action such as a music link click or a quotation request.": "Distinguez trafic, engagement et conversions. Choisissez une action utile, comme un clic vers une chanson ou une demande de soumission.",
 "Week three: content production": "Semaine 3 — Production de contenu",
 "Create a small batch of vertical clips and publish them with distinct hooks. Record the results and identify what deserves another test.": "Créez quelques clips verticaux avec des accroches différentes. Publiez-les, consignez les résultats et choisissez ce qui mérite un nouvel essai.",
 "Week four: build a portfolio": "Semaine 4 — Constitution du portfolio",
 "Document your work in a short case study showing the goal, changes and observed results. Explore training and job listings through official Quebec and Canadian resources. Check eligibility and course fees before enrolling.": "Préparez une courte étude de cas présentant l’objectif, les changements et les résultats observés. Consultez les ressources officielles du Québec et du Canada pour les formations et les emplois. Vérifiez les conditions d’admission et les coûts avant de vous inscrire.",
 "Turn lessons into practical projects": "Mettre les leçons en pratique",
 "Use one real website and one social channel as learning environments. After studying search fundamentals, improve a page and record the original and revised versions. After studying analytics, define a measurable action and check that it is recorded correctly. The goal is to demonstrate a repeatable process, not simply collect certificates.": "Exercez-vous sur un vrai site et un réseau social. Après la leçon sur le référencement, améliorez une page et conservez les deux versions. Après celle sur les données, définissez une action mesurable et vérifiez son enregistrement. Montrez que vous savez reproduire cette démarche.",
 "Create a portfolio employers can understand": "Présenter son travail aux employeurs",
 "A useful case study describes the problem, the work completed, the tools used and the measured result. If there is not enough data to establish an improvement, say so. Include screenshots without exposing private customer information. A small, honest portfolio can show how you approach a marketing problem.": "Expliquez le problème, le travail réalisé, les outils et les résultats mesurés. Si les données ne suffisent pas à démontrer un progrès, dites-le. Illustrez le tout par des captures sans renseignements privés. Quelques exemples honnêtes suffisent pour montrer votre méthode.",
 "Explore local employment and training": "Explorer les emplois et formations de votre région",
 "Search official Canadian job listings for junior marketing, e-commerce and content roles. Compare actual requirements with your current skills and identify gaps that can be addressed through short courses. For Quebec training support, confirm eligibility directly with the relevant service. Free learning materials do not necessarily include free examinations or credentials.": "Consultez les offres officielles canadiennes en marketing débutant, commerce électronique et création de contenu. Comparez les exigences à vos compétences et ciblez les lacunes qu’une formation courte pourrait combler. Vérifiez votre admissibilité auprès du service québécois concerné. Les examens et attestations peuvent rester payants même si les cours sont gratuits.",
 "Job Bank": "Guichet-Emplois",
 "← More music stories": "← Autres articles musicaux",
 "Watch on YouTube": "Voir sur YouTube",
 "← Caribbean Music News": "← Actualités musicales caribéennes",
 "← More Caribbean music stories": "← Autres articles sur la musique caribéenne",
 "if playback is unavailable.": "si la lecture est indisponible.",
 "More videos & artist discoveries": "Autres vidéos et artistes à découvrir",
 "Listening guide": "Guide d’écoute",
 "JAMAICA · Dancehall · Music history": "JAMAÏQUE · Dancehall · Histoire de la musique",
 "UKRAINE · Ethno-pop · Artist spotlight": "UKRAINE · Ethno-pop · Portrait",
 "HAITI · Kompa · Artist spotlight": "HAÏTI · Kompa · Portrait",
 "DOMINICAN · Dembow · Artist spotlight": "RÉPUBLIQUE DOMINICAINE · Dembow · Portrait",
 "TRINIDAD · Soca · Artist spotlight": "TRINITÉ · Soca · Portrait",
 "Ranet — “Це все не те” (official music video).": "Ranet — « Це все не те » (clip officiel).",
 "Official video by Harmonik.": "Clip officiel — Harmonik.",
 "Explore Harmonik videos on YouTube ↗": "Découvrir les vidéos de Harmonik sur YouTube ↗",
 "Official video by Machel Montano.": "Clip officiel — Machel Montano.",
 "Explore Machel Montano videos on YouTube ↗": "Découvrir les vidéos de Machel Montano sur YouTube ↗",
 "Official video by El Alfa.": "Clip officiel — El Alfa.",
 "Explore El Alfa videos on YouTube ↗": "Découvrir les vidéos de El Alfa sur YouTube ↗",
 "Official video by El Alfa, Yandel & Myke Towers.": "Clip officiel — El Alfa, Yandel & Myke Towers.",
 "Explore El Alfa, Yandel & Myke Towers videos on YouTube ↗": "Découvrir les vidéos de El Alfa, Yandel & Myke Towers sur YouTube ↗",
 "DANCEHALL · MUSIC VIDEO": "DANCEHALL · CLIP",
 "DANCEHALL · DJ mix": "DANCEHALL · Mix DJ",
 "DANCEHALL · Basshall collaboration": "DANCEHALL · Collaboration basshall",
 "DANCEHALL · Shatta and riddim culture": "DANCEHALL · Shatta et culture riddim",
 "DANCEHALL · Adult-themed dancehall": "DANCEHALL · Dancehall pour adultes",
 "DANCEHALL · Dancehall style and image": "DANCEHALL · Style et image",
 "DANCEHALL · Contemporary dancehall": "DANCEHALL · Dancehall contemporain",
 "DANCEHALL · Dance video": "DANCEHALL · Vidéo de danse",
 "DANCEHALL · Jamaican musical identity": "DANCEHALL · Identité musicale jamaïcaine",
 "DANCEHALL · Basshall music video": "DANCEHALL · Clip basshall",
 "DANCEHALL · Dancehall collaboration": "DANCEHALL · Collaboration dancehall",
 "DANCEHALL · Cross-Caribbean collaboration": "DANCEHALL · Collaboration caribéenne",
 "DANCEHALL · Dancehall performance": "DANCEHALL · Prestation dancehall",
 "DANCEHALL · Basshall lyric video": "DANCEHALL · Vidéo avec paroles basshall",
 "DANCEHALL · Basshall and dance culture": "DANCEHALL · Basshall et culture de la danse",
 "DANCEHALL · Dancehall and melodic expression": "DANCEHALL · Dancehall et mélodie"
};
 const entries=[];
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const n=walker.currentNode, original=n.data, key=original.trim();
  if(Object.hasOwn(fr,key))entries.push([n,original,original.replace(key,fr[key])]);
 }
 const title=document.title, headline=root.querySelector('h1')?.textContent.trim();
 function render(lang){
  for(const [node,en,translated] of entries)if(node.isConnected)node.data=lang==='fr'?translated:en;
  if(headline&&fr[headline])document.title=lang==='fr'?fr[headline]+' | Babe Killa Magazine':title;
 }
 document.addEventListener('bk:language',e=>render(e.detail.lang));
 window.addEventListener('pageshow',()=>render(document.documentElement.lang));
 render(document.documentElement.lang);
})();

;(()=>{
 const copy=Object.assign(bkSharedCopy,{
 "Play video":"Lire la vidéo",
 "Play music video":"Lire le clip",
 "More music videos":"Autres clips",
 "Scene from the DOWNLOAD video with pink and blue neon lighting":"Scène du clip DOWNLOAD sous les néons roses et bleus",
 "Scene from the DOWNLOAD music video":"Scène du clip DOWNLOAD",
 "A video on the official Suno Music channel is titled as a V6 transition demo, offering a starting point for discussion about AI-assisted music creation.": "Sur sa chaîne officielle, Suno Music présente une vidéo comme une démo de transition vers la V6. De quoi ouvrir une discussion sur la création musicale assistée par IA.",
 "Caribbean Music News | Babe Killa":"Actualités musicales caribéennes | Babe Killa",
 "Babe Killa | Caribbean Music Magazine & Original Music":"Babe Killa | Magazine de musique caribéenne et créations originales",
 "Babe Killa Caribbean Music Magazine":"Babe Killa, magazine de musique caribéenne",
 "Search articles":"Rechercher des articles",
 "Music & topics":"Musique et sujets",
 "No articles match these filters yet. Try another country or genre.":"Aucun article trouvé. Essaie un autre pays ou un autre genre.",

 "About Babe Killa": "À propos de Babe Killa",
 "Babe Killa is an independent Caribbean music magazine based in Montréal.": "Babe Killa est un magazine indépendant consacré à la musique caribéenne, basé à Montréal.",
 "Inside the magazine": "Dans le magazine",
 "We cover Caribbean music and dance, from Jamaican dancehall to Haitian kompa.": "On couvre la musique et la danse des Caraïbes, du dancehall jamaïcain au kompa haïtien.",
 "DOWNLOAD and Trojan Gyal are part of Babe Killa’s music experiments. Follow the magazine on TikTok for short clips and new releases.": "Avec DOWNLOAD et Trojan Gyal, Babe Killa explore de nouvelles sonorités. Suis le magazine sur TikTok pour découvrir les extraits et les nouveautés.",
 "Follow on TikTok": "Suivre sur TikTok",
 "Explore the music": "Découvrir la musique",
 "Contact Babe Killa magazine about editorial coverage, music and creative collaborations.": "Contacte la rédaction de Babe Killa pour proposer un sujet, présenter ta musique ou discuter d’une collaboration.",
 "Message Babe Killa": "Écrire à Babe Killa",
 "Send a direct message to @babek.officiel on Instagram with a short note about your project.": "Envoie un message privé à @babek.officiel sur Instagram en présentant brièvement ton projet.",
 "Open Instagram": "Ouvrir Instagram",
 "Go behind the scenes of Babe Killa magazine’s music and video productions.": "Découvre les coulisses des productions musicales et vidéo du magazine Babe Killa.",
 "Follow Babe Killa": "Suivre Babe Killa",
 "© 2026 Babe Killa · Independent Caribbean Music Magazine": "© 2026 Babe Killa · Magazine indépendant de musique caribéenne",
 "© 2026 Babe Killa · Independent Caribbean Music Magazine · Montréal": "© 2026 Babe Killa · Magazine indépendant de musique caribéenne · Montréal",
 "Caribbean Music Magazine & Original Music": "Magazine de musique caribéenne et créations originales",
 "Caribbean Music Magazine": "Magazine de musique caribéenne",
 "Memberships are managed on Patreon. No account is required to read our public news.": "Les abonnements sont gérés sur Patreon. Tu peux lire nos actualités publiques sans compte.",
 "YouTube DJ Mixes": "Mix DJ sur YouTube",
 "Full-length sets from the Babe Killa YouTube channel.": "Retrouve les mix complets de la chaîne YouTube de Babe Killa.",
 "Nonstop Caribbean Party · 10 tracks from ISLAND PULSE to Baila All Night": "Fête caribéenne en continu · 10 titres, d’ISLAND PULSE à Baila All Night",
 "Explore VIRUS and The After Dark Party Album.": "Découvre VIRUS et The After Dark Party Album.",
 "Browse the music": "Parcourir le catalogue",
 "Listen to Babe Killa and choose your streaming platform.": "Choisis ta plateforme pour écouter Babe Killa.",
 "Open Spotify": "Ouvrir Spotify",
 "Spotify may receive your IP address and use cookies.": "Spotify peut recevoir ton adresse IP et utiliser des témoins.",
 "Music videos and short clips from Babe Killa.": "Clips et courtes vidéos de Babe Killa.",
 "Official music video": "Clip officiel",
 "Official video": "Vidéo officielle",
 "Trojan Gyal · Episode 5": "Trojan Gyal · Épisode 5",
 "YouTube Short": "Vidéo courte YouTube",
 "Dancehall Short": "Extrait dancehall",
 "Visit the YouTube channel": "Visiter la chaîne YouTube",
 "Female Dancehall": "Dancehall au féminin",
 "Jamaica · Dancehall · Culture": "Jamaïque · Dancehall · Culture",
 "Female Dancehall: The Most Provocative Songs and Videos": "Dancehall au féminin : les chansons et les clips les plus provocants",
 "Spice, Ishawna, Shenseea and Lady Saw: music, performance and artistic expression.": "Spice, Ishawna, Shenseea et Lady Saw : musique, scène et expression artistique.",
 "Dancehall · Music video": "Dancehall · Clip",
 "Explore the music and performance in this independent dancehall article.": "Notre article sur le dancehall explore la musique et l’interprétation.",
 "Explore the music, performance and video in this independent dancehall feature.": "Notre dossier sur le dancehall explore la musique, l’interprétation et la mise en scène du clip.",
 "Jamaica · Dancehall · Music history": "Jamaïque · Dancehall · Histoire de la musique",
 "Ukraine · Ethno-pop · Official video": "Ukraine · Ethno-pop · Clip officiel",
 "Haiti · Kompa · Official video": "Haïti · Kompa · Clip officiel",
 "Dominican Republic · Dembow · Official video": "République dominicaine · Dembow · Clip officiel",
 "Trinidad & Tobago · Soca · Official video": "Trinité-et-Tobago · Soca · Clip officiel",
 "Music videos": "Clips",
 "Written by Grace Hamilton and produced by Antaeus and Spice, “Volcano” puts Spice’s single in the spotlight.": "« Volcano » met à l’honneur le titre de Spice écrit par Grace Hamilton et produit par Antaeus et Spice.",
 "Spice wrote the song and co-directed its official video with Rizzy and Fixaveli.": "Spice a écrit la chanson et coréalisé le clip avec Rizzy et Fixaveli.",
 "Sound & AI": "Son et IA",
 "Heads High and the singjay tradition.": "Heads High et la tradition du singjay.",
 "DJ promotion": "Promotion des DJ",
 "Produced by DJ Mac and Crash Dummy, “Clean and Fresh” places Spice on the WYFL Riddim.": "Sur « Clean and Fresh », produit par DJ Mac et Crash Dummy, Spice pose sa voix sur le WYFL Riddim.",
 "Written by Grace Hamilton, “Degree” is presented with an official video directed by Spice, Rizzy and Fixaveli.": "« Degree », écrit par Grace Hamilton, s’accompagne d’un clip réalisé par Spice, Rizzy et Fixaveli.",
 "Shopify AI": "IA de Shopify",
 "YowLevite Productions supplies the production for this official visualizer featuring Spice.": "YowLevite Productions signe la production de cette vidéo officielle avec Spice.",
 "← More music stories": "← Autres articles musicaux",
 "Babe Killa home": "Accueil de Babe Killa",
 "Main navigation": "Navigation principale",
 "Music shortcuts": "Accès rapide à la musique",
 "Music styles": "Styles musicaux",
 "Music and social profiles": "Musique et réseaux sociaux",
 "Babe Killa on X": "Babe Killa sur X",
 "Babe Killa DJ sets on YouTube": "Mix de Babe Killa sur YouTube",
 "Music videos and shorts": "Clips et vidéos courtes",
 "Search stories": "Rechercher des articles",
 "Explore music news": "Explorer les actualités musicales",
 "Stories": "Articles",
 "Website language / Langue du site": "Langue du site",
 "Music business": "Industrie musicale",
 "AI & tools": "IA et outils",
 "DJ culture": "Culture DJ",
 "Kranium — Sidung (dance video)": "Kranium — Sidung (vidéo de danse)",
 "Lion Fiah — Sexy (lyrics video)": "Lion Fiah — Sexy (vidéo avec paroles)"
});
 const special={
 'Mentions légales et confidentialité / Legal & Privacy':['Legal & Privacy','Mentions légales et confidentialité'],
 'Load Spotify / Activer Spotify':['Load Spotify','Activer Spotify'],
 'Close Spotify / Fermer Spotify':['Close Spotify','Fermer Spotify'],
 'Website language / Langue du site':['Website language','Langue du site']
 };
 const previous=new WeakMap();
 function localize(node,attr,fr){
   const raw=attr?node.getAttribute(attr):node.data;
   if(!raw||!raw.trim())return;
   const saved=previous.get(node)||{};
   const old=saved[attr];
   const source=old&&old.output===raw?old.source:raw;
   const key=source.trim().replace(/\s+/g,' ');
   let next=special[key]?.[fr?1:0] || (fr?copy[key]:key);
   if(fr&&!next){
    const match=key.match(/^(.+?) · (\d+) min read$/);
    if(match)next=(copy[match[1]]||match[1])+' · '+match[2]+' min de lecture';
    else if(key.startsWith('Play ')){
      const name=key.replace(/^Play (?:video: )?/,'').replace(/ on YouTube$/,' sur YouTube').replace(/(.+) official music video$/,'le clip officiel de $1').replace('Episode 5','Épisode 5').replace('Dancehall Short','Short dancehall');
      next='Lire '+(copy[name]||name);
    }
    else if(attr==='alt' && / (video preview|video thumbnail|official music video)$/.test(key)){
      const name=key.replace(/ (?:official music )?video (?:preview|thumbnail)$| official music video$/,'');
      next='Aperçu du clip de '+(copy[name]||name);
    }
    else if(attr==='title'||node.parentElement?.tagName==='TITLE')next=key.split(' | ').map(t=>copy[t]||t).join(' | ');
   }
   if(!next)return;
   const output=next===key?source:source.replace(source.trim(),()=>next);
   if(output===raw)return;
   saved[attr]={source,output};previous.set(node,saved);
   if(attr)node.setAttribute(attr,output);else node.data=output;
 }
 function render(){
  const fr=document.documentElement.lang==='fr';
  const results=document.getElementById('bk-results');
  if(results && /^(No articles match|Aucun article)/.test(results.textContent))
    results.textContent=fr?'Aucun article trouvé. Essaie un autre pays ou un autre genre.':'No articles match these filters yet. Try another country or genre.';
  const total=document.querySelector('#bk-topics span');
  if(total){
   const n=total.textContent.match(/^(\d+) (?:stories|story|articles?)$/);
   if(n)total.textContent=n[1]+' '+(fr?(n[1]==='1'?'article':'articles'):(n[1]==='1'?'story':'stories'));
   else if(/^(No matches|Aucun résultat)/.test(total.textContent))total.textContent=fr?'Aucun résultat. Choisis « Tous les articles » ou efface ta recherche.':'No matches. Try All stories or clear your search.';
  }
  const legal=document.querySelector('footer a[href^="legal.html"]');
  if(legal&&!legal.closest('.bk-law-foot'))legal.href='legal.html#'+(fr?'fr':'en');
  const cookie=document.querySelector('a[href="legal.html#cookies-en"]');
  if(cookie){
   cookie.hidden=fr;
   const other=document.querySelector('a[href="legal.html#cookies"]');
   if(other)other.hidden=!fr;
   if(cookie.nextSibling?.nodeType===3&&cookie.nextSibling.data.trim()==='·')cookie.nextSibling.data=' ';
  }
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walk.nextNode()){
   const n=walk.currentNode;
   if(n.parentElement&&!n.parentElement.closest('script,style,textarea,.en-copy,.fr-copy,#en,#fr,[data-en][data-fr], [contenteditable]'))localize(n,'',fr);
  }
  const title=document.querySelector('title')?.firstChild;
  if(title?.nodeType===3)localize(title,'',fr);
  for(const attr of ['aria-label','alt','title','placeholder'])
   document.querySelectorAll('['+attr+']').forEach(el=>localize(el,attr,fr));
 }
 function sync(){
   render();
   queueMicrotask(render);
 }
 document.addEventListener('bk:language',sync);
 window.addEventListener('load',sync);
 document.addEventListener('change',e=>{if(e.target.matches('#bk-country,#bk-genre'))sync()});
 document.getElementById('bk-discover-search')?.addEventListener('input',sync);
 document.addEventListener('news:loaded',render);
 window.addEventListener('pageshow',render);
 document.getElementById('bk-topics')?.addEventListener('click',render);
 document.getElementById('bk-search')?.addEventListener('input',render);
 document.getElementById('spotify-toggle')?.addEventListener('click',render);
 render();
})();

}
