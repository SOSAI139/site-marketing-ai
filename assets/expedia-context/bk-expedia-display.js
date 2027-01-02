/* One Expedia display rail, only within unused desktop space. Right Kandi Glaze stays in place.
   No third-party scripts, cookies or tracking pixels are loaded by this display creative.
   The ad itself uses Expedia's actual affiliate links. */
(()=>{
if(document.getElementById('bk-expedia-display-rail'))return;
const path=location.pathname.toLowerCase();
if(path.includes('/haiti-presidentielle-')||/\/(?:legal|privacy|admin|dashboard|studio|merci|checkout|publicite|promotion-musicale)(?:[.\/-]|$)/.test(path))return;
const main=document.querySelector('main');if(!main)return;
{let css=document.querySelector('link[href*="bk-expedia-ad.css"]');if(!css){css=document.createElement('link');css.rel='stylesheet';document.head.append(css);}css.href='assets/expedia-context/bk-expedia-ad.css';}

const offers={"zanzibar-hotels":["cQFbRdE","Zanzibar","Hôtels à Zanzibar","Hotels in Zanzibar","Compare les hébergements et prépare ton séjour.","Compare accommodation and plan your stay.","Voir les hôtels","Find hotels","sunset"],"zanzibar-package":["eHoLuJ5","Zanzibar","Cap sur Zanzibar, en Tanzanie","Discover Zanzibar, Tanzania","Explore les forfaits vol + hôtel.","Explore flight + hotel packages.","Voir les forfaits","Explore packages","resort"],"guadeloupe-hotels":["XHJPNYj","Guadeloupe","Envie de Guadeloupe ?","Ready for Guadeloupe?","Compare les hôtels et prépare ton séjour.","Compare hotels and plan your stay.","Voir les hôtels","Find hotels","tropical"],"jamaica-hotels":["HaHEHws","Jamaïque","Le rythme de la Jamaïque","Feel the rhythm of Jamaica","Compare les hôtels sur l’île.","Compare hotels across the island.","Voir les hôtels","Find hotels","tropical"],"jamaica-package":["BDOXRDb","Jamaïque","Une escapade en Jamaïque","A Jamaican getaway","Explore les forfaits vol + hôtel.","Explore flight + hotel packages.","Voir les forfaits","Explore packages","resort"],"dr-hotels":["1VnTXpq","République dominicaine","Cap sur la République dominicaine","Discover the Dominican Republic","Compare les hôtels pour ton prochain séjour.","Compare hotels for your next stay.","Voir les hôtels","Find hotels","resort"],"mtl-hotels":["mhq5jy5","Montréal","Découvre Montréal","Discover Montréal","Compare les hôtels pour ton prochain séjour.","Compare hotels for your next stay.","Voir les hôtels","Find hotels","mtl"],"mtl-package":["Ijtzj0e","Montréal","Une escapade à Montréal","A Montréal getaway","Explore les forfaits vol + hôtel.","Explore flight + hotel packages.","Voir les forfaits","Explore packages","mtl"],"la-hotels":["s2WrTn0","Los Angeles","Cap sur Los Angeles","Discover Los Angeles","Compare les hôtels de la côte ouest.","Compare hotels on the West Coast.","Voir les hôtels","Find hotels","west-coast"],"la-package":["ywlcb4g","Los Angeles","L’esprit West Coast","The West Coast spirit","Explore les forfaits vol + hôtel à Los Angeles.","Explore flight + hotel packages in Los Angeles.","Voir les forfaits","Explore packages","west-coast"],"ny-hotels":["3hndsr6","New York","Découvre New York","Discover New York","Compare les hôtels au cœur de la ville.","Compare hotels in the city.","Voir les hôtels","Find hotels","city"],"ny-package":["Kmn9pKZ","New York","Une escapade à New York","A New York getaway","Explore les forfaits vol + hôtel.","Explore flight + hotel packages.","Voir les forfaits","Explore packages","city"],"miami-hotels":["vKqSL9z","Miami","Escapade à Miami","A Miami getaway","Compare les hôtels et prépare ton séjour.","Compare hotels and plan your stay.","Voir les hôtels","Find hotels","sunset"],"miami-package":["2bHUab1","Miami","Soleil et rythme à Miami","Sun and rhythm in Miami","Explore les forfaits vol + hôtel.","Explore flight + hotel packages.","Voir les forfaits","Explore packages","resort"]};
const pageOffers={"babe-killa-gouyad-kompa-mix.html":["mtl-hotels","mtl-package","miami-hotels"],"babe-killa-west-coast-workout.html":["la-package","la-hotels"],"babe-killa-un-pas-deux-pas-kompa.html":["miami-hotels","miami-package","mtl-hotels"],"babe-killa-full-body-hip-hop-burn.html":["ny-hotels","ny-package"],"babe-killa-killa-night-music-video.html":["jamaica-hotels","jamaica-package"],"ndrick-guadeloupe-zanzibar-dancehall.html":["zanzibar-hotels","zanzibar-package","guadeloupe-hotels"],"babe-killa-after-dark-party-dj-film.html":["mtl-package","mtl-hotels","miami-package"],"babe-killa-virus-dj-film.html":["dr-hotels","jamaica-package"],"babe-killa-maxime-deux-univers.html":["mtl-hotels","mtl-package"]};
const assetMap={"tropical":"expedia-banner-tropical.webp","sunset":"expedia-banner-sunset.webp","resort":"expedia-banner-resort.webp","west-coast":"expedia-banner-west-coast.webp","city":"expedia-banner-city.webp"};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function localSpan(fr,en){return `<span lang="fr">${esc(fr)}</span><span lang="en">${esc(en)}</span>`;}
function asset(d,rail=false){let c=rail?'bk-expedia-rail-photo':'bk-expedia-banner-photo';return d[8]==='mtl'?`<div class="${c} bk-expedia-city-tile" aria-hidden="true"><span>MTL</span><small>MONTRÉAL · QUÉBEC</small></div>`:`<img class="${c}" src="assets/${assetMap[d[8]]}" alt="" width="${d[8]==='tropical'?800:512}" height="${d[8]==='tropical'?450:288}" loading="${rail?'lazy':'eager'}" decoding="async">`}
function url(k){return 'https://expedia.com/affiliate/'+offers[k][0]}
function secondary(k){const d=offers[k];const fr=(k.endsWith('package')?'Forfaits':'Hôtels')+' · '+d[1];const en=(k.endsWith('package')?'Packages':'Hotels')+' · '+({'Jamaïque':'Jamaica','République dominicaine':'Dominican Republic'}[d[1]]||d[1]);return `<a class="bk-expedia-secondary-link" href="${url(k)}" target="_blank" rel="sponsored noopener noreferrer">${localSpan(fr,en)} ↗</a>`}
function banner(keys){let [key,second]=keys,d=offers[key];return `<aside class="bk-expedia-ad bk-expedia-article-top" id="bk-expedia-voyages" aria-label="Expedia" data-pagefind-ignore data-bk-expedia-offer="${key}" data-bk-expedia-secondary="${second}">
<p class="bk-expedia-ad-label">${localSpan('PUBLICITÉ · EXPEDIA','ADVERTISEMENT · EXPEDIA')}</p>
<a class="bk-expedia-banner" href="${url(key)}" target="_blank" rel="sponsored noopener noreferrer">${asset(d)}<div class="bk-expedia-banner-copy"><img class="bk-expedia-brand" src="assets/expedia-brand-official.svg" alt="Expedia" width="1019" height="205" loading="eager"><strong>${localSpan(d[2],d[3])}</strong><span class="bk-expedia-banner-detail">${localSpan(d[4],d[5])}</span></div><span class="bk-expedia-banner-cta">${localSpan(d[6],d[7])} ↗</span></a>
<div class="bk-expedia-ad-more">${keys.slice(1).map(secondary).join('')}<span class="bk-expedia-ad-legal">${localSpan('Visuel d’inspiration. Liens affiliés : commission possible sur une réservation admissible.','Inspirational image. Affiliate links: we may earn a commission on qualifying bookings.')}</span></div>
</aside>`;}
const article=main.querySelector('article'),headline=article?.querySelector('h1');
const isArticle=!!article&&(main.classList.contains('bk-read')||main.classList.contains('two-story')||!!headline&&main.querySelectorAll('article').length===1);
const ad=document.getElementById('bk-expedia-voyages');
const file=path.split('/').pop();
function contextual(){
 if(pageOffers[file])return pageOffers[file];
 if(/zanzibar|ndrick/.test(path))return ['zanzibar-hotels','zanzibar-package','guadeloupe-hotels'];
 if(/guadeloupe|maureen|shatta/.test(path))return ['guadeloupe-hotels','zanzibar-package'];
 if(/west-coast|los-angeles/.test(path))return ['la-package','la-hotels'];
 if(/hip-hop|hiphop|new-york/.test(path))return ['ny-hotels','ny-package'];
 if(/dembow|reggaeton|dominicaine/.test(path))return ['dr-hotels','jamaica-package'];
 if(/dancehall|reggae|soca/.test(path))return ['jamaica-hotels','jamaica-package'];
 if(/miami/.test(path))return ['miami-hotels','miami-package'];
 return ['mtl-hotels','mtl-package'];
}
let railKey;
if(isArticle){
 const keys=contextual();
 railKey=ad?.dataset.bkExpediaSecondary||keys[1];
 if(!ad){
   const temp=document.createElement('template');temp.innerHTML=banner(keys);
   const unit=temp.content.firstElementChild;
   const anchor=article.querySelector('.bk-byline')||headline||main.querySelector('header.hero')||main.querySelector('h1');
   if(anchor)anchor.after(unit);
 }
}else{
 const n=Number(ad?.dataset.bkExpediaPrimary||0);
 railKey=['dr-hotels','jamaica-hotels','guadeloupe-hotels'][(Number.isFinite(n)?n:0)%3];
}
if(!offers[railKey])railKey='jamaica-hotels';
const d=offers[railKey];
const rail=document.createElement('aside');rail.id='bk-expedia-display-rail';rail.className='bk-expedia-display-rail';rail.hidden=true;rail.dataset.pagefindIgnore='';
rail.innerHTML='<p class="bk-expedia-rail-label">'+localSpan('PUBLICITÉ · EXPEDIA','ADVERTISEMENT · EXPEDIA')+'</p><a class="bk-expedia-rail-card" href="'+url(railKey)+'" target="_blank" rel="sponsored noopener noreferrer">'+asset(d,true)+'<div class="bk-expedia-rail-copy"><img class="bk-expedia-brand" src="assets/expedia-brand-official.svg" alt="Expedia" width="1019" height="205"><strong>'+localSpan(d[2],d[3])+'</strong><span class="bk-expedia-banner-detail">'+localSpan(d[4],d[5])+'</span></div><span class="bk-expedia-rail-cta">'+localSpan(d[6],d[7])+' ↗</span><span class="bk-expedia-rail-disclosure">'+localSpan('Visuel d’inspiration. Lien affilié : commission possible.','Inspirational image. Affiliate link: we may earn a commission.')+'</span></a>';
document.body.append(rail);
const footer=document.querySelector('footer');let queued=false;
function update(){
 queued=false;const root=document.documentElement,vw=root.clientWidth,mr=main.getBoundingClientRect(),leftSpace=Math.floor(mr.left),rightSpace=Math.floor(vw-mr.right);
 const possible=vw>=1280&&innerHeight>=680&&leftSpace>=184;rail.hidden=!possible;if(!possible){root.classList.remove('bk-expedia-rail-visible');return;}
 const width=Math.min(260,Math.max(160,leftSpace-24),rightSpace>=184?rightSpace-24:260);
 const cardHeight=Math.min(500,innerHeight-220);
 root.style.setProperty('--bk-display-width',width+'px');root.style.setProperty('--bk-display-card-height',cardHeight+'px');root.style.setProperty('--bk-display-kandi-right',Math.max(0,Math.round((rightSpace-width)/2))+'px');
 rail.style.setProperty('--bk-expedia-width',width+'px');rail.style.setProperty('--bk-expedia-left',Math.round((leftSpace-width)/2)+'px');
 root.classList.add('bk-expedia-rail-visible');
 const height=rail.getBoundingClientRect().height,bottom=innerHeight/2+height/2,boundary=footer?.getBoundingClientRect().top??Infinity,shift=Math.min(0,boundary-12-bottom);
 root.style.setProperty('--bk-display-shift',shift+'px');rail.style.visibility=bottom+shift<=0?'hidden':'';
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}addEventListener('resize',schedule,{passive:true});addEventListener('scroll',schedule,{passive:true});addEventListener('load',schedule,{once:true});addEventListener('pageshow',schedule);if(typeof ResizeObserver==='function')new ResizeObserver(schedule).observe(main);schedule();
})();