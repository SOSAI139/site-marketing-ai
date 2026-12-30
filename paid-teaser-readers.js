/* Only paid-mix teasers, before their approved public YouTube release. */
(()=>{
 const isFr=()=>document.documentElement.lang.toLowerCase().startsWith('fr');
 const shop='boutique.html#coffret-caribbean';
 const available=el=>Date.now()>=Date.parse(el.dataset.paidTeaserAt);
 function labels(){
  document.querySelectorAll('[data-paid-teaser-at]').forEach(el=>{
   if(!available(el))return;
   if(el.dataset.paidTeaserUnhide==='true')el.hidden=false;
   if(el.dataset.paidTeaserLink){
    el.setAttribute('href',el.dataset.paidTeaserLink);
    if(el.dataset.paidTeaserLink.startsWith('https://www.youtube.com/')){el.target='_blank';el.rel='noopener noreferrer';}
   }
   if(el.dataset.paidTeaserVideo){el.dataset.videoId=el.dataset.paidTeaserVideo;el.setAttribute('aria-label',isFr()?'Lire l’extrait Kompa & Gouyad':'Play the Kompa & Gouyad preview');}
   [el,...el.querySelectorAll('[data-paid-teaser-ready],[data-paid-teaser-ready-fr]')].forEach(n=>{
    if(n.dataset.paidTeaserReady)n.textContent=n.dataset.paidTeaserReady;
    if(n.dataset.paidTeaserReadyFr){n.dataset.fr=n.dataset.paidTeaserReadyFr;n.dataset.en=n.dataset.paidTeaserReadyEn;n.textContent=isFr()?n.dataset.fr:n.dataset.en;}
   });
  });
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-paid-teaser-video]');if(b&&!available(b)){e.preventDefault();e.stopImmediatePropagation();location.assign(shop);}},true);
 document.addEventListener('bk:language',labels);window.addEventListener('pageshow',labels);
 labels();
 const next=document.querySelector('[data-paid-teaser-at]');
 if(next){const delay=Date.parse(next.dataset.paidTeaserAt)-Date.now();if(delay>0&&delay<2147483647)setTimeout(labels,delay+250);}
})();
