/* One Expedia display rail, only within unused desktop space. Right Kandi Glaze stays in place.
   No third-party scripts, cookies or tracking pixels are loaded by this display creative.
   The ad itself uses Expedia's actual affiliate links. */
(()=>{
if(document.getElementById('bk-expedia-display-rail'))return;
const path=location.pathname.toLowerCase();
if(path.includes('/haiti-presidentielle-')||/\/(?:legal|privacy|admin|dashboard|studio|merci|checkout|publicite|promotion-musicale)(?:[.\/-]|$)/.test(path))return;
const main=document.querySelector('main');if(!main)return;
if(!document.querySelector('link[href*="bk-expedia-ad.css"]')){const css=document.createElement('link');css.rel='stylesheet';css.href='bk-expedia-ad.css?v=20270101-4';document.head.append(css);}
const ids=['HaHEHws','XHJPNYj','1VnTXpq'];
const isGuadeloupe=path.includes('guadeloupe')||path.includes('ndrick');
const ad=document.getElementById('bk-expedia-voyages');const choice=isGuadeloupe?1:(ad?Number(ad.dataset.bkExpediaPrimary||0):0);
const url='https://expedia.com/affiliate/'+ids[(choice+2)%3];const target=isGuadeloupe?'https://expedia.com/affiliate/'+ids[1]:url;
const rail=document.createElement('aside');rail.id='bk-expedia-display-rail';rail.className='bk-expedia-display-rail';rail.hidden=true;rail.dataset.pagefindIgnore='';
rail.innerHTML='<p class="bk-expedia-rail-label"><span lang="fr">PUBLICITÉ · EXPEDIA</span><span lang="en">ADVERTISEMENT · EXPEDIA</span></p><a class="bk-expedia-rail-card" target="_blank" rel="sponsored noopener noreferrer"><img class="bk-expedia-rail-photo" src="assets/expedia-banner-tropical.webp" alt="" width="800" height="450" loading="lazy"><div class="bk-expedia-rail-copy"><img class="bk-expedia-brand" src="assets/expedia-brand-official.svg" alt="Expedia" width="1019" height="205"><strong><span lang="fr">Envie de soleil ?</span><span lang="en">A sunny escape?</span></strong><span class="bk-expedia-banner-detail"><span lang="fr">Trouve ton prochain séjour. Visuel d’inspiration.</span><span lang="en">Find your next stay. Inspirational image.</span></span></div><span class="bk-expedia-rail-cta"><span lang="fr">Découvrir les hôtels</span><span lang="en">Explore hotels</span> ↗</span><span class="bk-expedia-rail-disclosure"><span lang="fr">Lien affilié : commission possible.</span><span lang="en">Affiliate link: we may earn a commission.</span></span></a>';
rail.querySelector('a').href=target;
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