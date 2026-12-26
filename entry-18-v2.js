(() => {
  const screen = document.getElementById('bk-entry');
  document.getElementById('bk-entry-style')?.remove();
  const responsive = document.createElement('style');
  responsive.textContent = '.bk-player iframe,.video iframe,figure iframe,.bk-embed iframe{display:block;width:100%!important;max-width:100%!important;aspect-ratio:16/9;height:auto!important;min-height:0;border:0;box-sizing:border-box}.bk-player,.bk-embed{min-width:0}#bk-cookie-banner[hidden],#bk-cookie-banner [hidden]{display:none!important}';
  document.head.append(responsive);
  // Remove the obsolete age overlay before initializing third-party players.
  screen?.remove();
  document.documentElement.classList.add('bk-admitted');
  // The public magazine does not require an age-confirmation screen.
  // Legacy age gate no longer used.
  const fr = () => document.documentElement.lang.startsWith('fr');
  const local = (a,b) => fr()?a:b;
  const actions = [];
  const labels = () => actions.forEach(fn=>fn());
  document.addEventListener('bk:language',labels);
  // One site-wide choice, shared by every player and every page.
  const choiceKey='bk-media-choice-v2';
  const oldKey='bk-provider-consent-v1-';
  function getChoice(){
    try {
      const choice=localStorage.getItem(choiceKey);
      if(choice==='yes'||choice==='no')return choice;
      const legacy=localStorage.getItem(oldKey+'youtube');
      if(legacy==='yes'||legacy==='no'){localStorage.setItem(choiceKey,legacy);return legacy;}
    }catch(e){}
    return null;
  }
  let choice=getChoice();
  // Analytics is a separate opt-in. Prior consent for media never implies analytics consent.
  const analyticsKey='bk-analytics-choice-v1';
  const measurementId='G-M55QDE76MP';
  function analyticsPreference(){
    try{const v=localStorage.getItem(analyticsKey);return v==='yes'||v==='no'?v:null}catch(e){return null}
  }
  let analyticsChoice=analyticsPreference();
  let analyticsStarted=false;
  const seenPreviews=new Set();
  function cleanLocation(raw,originOnly=false){
    try{const u=new URL(raw,location.origin);return (u.protocol==='https:'||u.protocol==='http:')?(originOnly?u.origin+'/':u.origin+u.pathname):''}catch(e){return ''}
  }
  function stopAnalytics(){
    window['ga-disable-'+measurementId]=true;
    // Remove this site's Analytics cookies when permission is withdrawn.
    const cookies=['_ga','_ga_'+measurementId.slice(2)];
    for(const name of cookies){
      document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax';
      document.cookie=name+'=; Max-Age=0; path=/; domain=.babekilla.com; SameSite=Lax';
    }
  }
  function startAnalytics(){
    if(analyticsChoice!=='yes'||analyticsStarted)return;
    analyticsStarted=true;
    window['ga-disable-'+measurementId]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
    window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    const ref=document.referrer?cleanLocation(document.referrer,true):'';
    window.gtag('config',measurementId,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:7776000,cookie_update:false,page_location:cleanLocation(location.href),page_referrer:ref});
    const tag=document.createElement('script');
    tag.async=true;
    tag.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(measurementId);
    document.head.append(tag);
  }
  function eventMeasure(name,params){
    if(analyticsChoice==='yes'&&analyticsStarted&&typeof window.gtag==='function'){
      window.gtag('event',name,{...params,send_to:measurementId,page_location:cleanLocation(location.href)});
    }
  }
  document.addEventListener('click',ev=>{
    const a=ev.target instanceof Element?ev.target.closest('a[href]'):null;
    if(!a)return;
    try{
      const u=new URL(a.href,location.href);
      if(u.hostname!=='payhip.com')return;
      const packs={'/b/skUDr':'complete','/b/M8E3P':'workout','/b/xnrd8':'caribbean','/BabeKilla':'shop','/b/AGTIV':'magazine_fr','/b/Ez8X5':'magazine_en'};
      const pack=packs[u.pathname.replace(/\/$/,'')];
      if(pack)eventMeasure('bk_shop_click',{pack_key:pack});
    }catch(e){}
  },true);
  document.addEventListener('play',ev=>{
    const el=ev.target;
    if(!(el instanceof HTMLAudioElement))return;
    const path=(el.getAttribute('src')||'').split('/').pop();
    const packs={'bk-preview-workout-30s.mp3':'workout','bk-preview-caribbean-30s.mp3':'caribbean'};
    const pack=packs[path];
    if(pack&&!seenPreviews.has(pack)&&analyticsChoice==='yes'&&analyticsStarted){seenPreviews.add(pack);eventMeasure('bk_preview_play',{pack_key:pack});}
  },true);
  window.addEventListener('storage',ev=>{
    if(ev.key!==analyticsKey)return;
    analyticsChoice=analyticsPreference();
    if(analyticsChoice!=='yes')stopAnalytics();
    else if(!analyticsStarted)startAnalytics();
    else window['ga-disable-'+measurementId]=false;
    refreshBanner();
  });

  const pending=[];
  const banner=document.createElement('section');
  banner.id='bk-cookie-banner';
  banner.setAttribute('role','region');
  banner.setAttribute('aria-label','Cookies');
  banner.style.cssText='position:fixed;bottom:12px;left:12px;right:12px;z-index:2147483646;max-width:440px;margin:auto;padding:16px;background:#211a2a;color:white;border:1px solid #a8759c;border-radius:14px;box-shadow:0 8px 32px #0009;font:15px/1.5 system-ui';
  banner.innerHTML='<div id="bk-media-options"><p style="margin:0 0 8px"></p><div style="display:flex;gap:10px"><button type="button" data-choice="no"></button><button type="button" data-choice="yes"></button></div></div><div id="bk-analytics-options" style="margin-top:12px"><p style="margin:0 0 8px"></p><div style="display:flex;gap:10px"><button type="button" data-analytics="no"></button><button type="button" data-analytics="yes"></button></div></div><a href="legal.html#cookies" style="display:block;margin-top:8px;color:#ffd0e5"></a>';
  const mediaOptions=banner.querySelector('#bk-media-options');
  const analyticsOptions=banner.querySelector('#bk-analytics-options');
  const bannerButtons=[...mediaOptions.querySelectorAll('button')];
  const analyticsButtons=[...analyticsOptions.querySelectorAll('button')];
  function refreshBanner(){
    mediaOptions.hidden=choice!==null;
    analyticsOptions.hidden=analyticsChoice!==null;
    banner.hidden=choice!==null&&analyticsChoice!==null;
  }
  [...bannerButtons,...analyticsButtons].forEach(button=>button.style.cssText='flex:1;min-height:44px;border:0;border-radius:9px;background:#ffb1d3;color:#211425;font-weight:700;cursor:pointer');
  function renderBanner(){
    mediaOptions.querySelector('p').textContent=local('Autoriser les lecteurs intégrés YouTube et Spotify ?','Allow embedded YouTube and Spotify players?');
    analyticsOptions.querySelector('p').textContent=local('Statistiques facultatives : Google Analytics mesure les visites, l’écoute des extraits et les clics vers la boutique. Aucun suivi publicitaire.','Optional statistics: Google Analytics measures visits, preview plays and shop clicks. No advertising tracking.');
    analyticsButtons[0].textContent=local('Refuser les statistiques','Decline analytics');
    analyticsButtons[1].textContent=local('Autoriser les statistiques','Allow analytics');
    bannerButtons[0].textContent=local('Refuser les lecteurs','Decline players');
    bannerButtons[1].textContent=local('Autoriser les lecteurs','Allow players');
    banner.querySelector('a').textContent=local('Confidentialité et modifier mes choix','Privacy and change my choices');
    banner.querySelector('a').href=local('legal.html#cookies','legal.html#cookies-en');
  }
  actions.push(renderBanner);
  function setChoice(value){
    choice=value;
    try{localStorage.setItem(choiceKey,value);localStorage.removeItem(oldKey+'youtube');localStorage.removeItem(oldKey+'spotify')}catch(e){}
    refreshBanner();
    if(value==='yes')pending.splice(0).forEach(fn=>fn());
    else pending.length=0;
  }
  bannerButtons.forEach(button=>button.addEventListener('click',()=>setChoice(button.dataset.choice)));
  analyticsButtons.forEach(button=>button.addEventListener('click',()=>{
    analyticsChoice=button.dataset.analytics;
    try{localStorage.setItem(analyticsKey,analyticsChoice)}catch(e){}
    if(analyticsChoice==='yes')startAnalytics();else stopAnalytics();
    refreshBanner();
  }));
  document.body.append(banner);
  refreshBanner();
  if(analyticsChoice==='yes')startAnalytics();
  function ask(provider,allow){
    if(choice==='yes'){allow();return}
    if(choice==='no')return;
    pending.push(allow);
    refreshBanner();
    banner.focus?.();
  }
  function bind(trigger,frame,src,box,inline){
    const provider=src.startsWith('https://open.spotify.com/embed/')?'Spotify':'YouTube';
    const close=document.createElement('button');
    close.type='button';close.className='bk-control';
    let active=false;
    actions.push(()=>{
      if(inline) trigger.textContent=local('▶ Lire sur ','▶ Play on ')+provider;
      close.textContent=local('Fermer '+provider+' et retirer mon accord','Close '+provider+' and withdraw permission');
    });
    const reset=(focus)=>{
      if(!active)return;
      active=false;
      frame.removeAttribute('src');
      frame.remove(); close.remove();
      trigger.style.removeProperty('display');
      trigger.removeAttribute('hidden');
      trigger.setAttribute('aria-expanded','false');
      if(focus) trigger.focus();
    };
    // Consent persists across page visits; withdrawal remains available through browser/site privacy controls.
    window.addEventListener('pagehide',()=>reset(false));
    trigger.addEventListener('click',event=>{
      event.preventDefault();event.stopImmediatePropagation();
      if(active)return;
      ask(provider,()=>{
        active=true;
        trigger.style.setProperty('display','none','important');
        trigger.setAttribute('aria-expanded','true');
        frame.src=src;
        trigger.after(frame);
        frame.focus({preventScroll:true});
      });
    },true);
  }
  function enter() {
    const privacyFooter=document.querySelector('footer');
    if(privacyFooter&&!privacyFooter.querySelector('.bk-privacy-preferences')){
      const pref=document.createElement('a');
      pref.className='bk-privacy-preferences';
      pref.style.cssText='display:inline-block;margin:8px 12px;color:inherit;text-decoration:underline;font-size:13px';
      actions.push(()=>{pref.textContent=local('Préférences de confidentialité','Privacy choices');pref.href=local('legal.html#cookies','legal.html#cookies-en')});
      privacyFooter.append(pref);
    }
    const clips=document.getElementById('locked-clips');
    if(clips){
      clips.querySelectorAll('[data-watch]').forEach(a=>a.href='https://www.youtube.com/watch?v='+a.dataset.watch);
      clips.hidden=false;
    }
    document.querySelectorAll('img[data-bk-src],img[data-poster]').forEach(img=>{
      const src=img.dataset.bkSrc||'';
      if(/^assets\//.test(src))img.src=src;
      else img.src='assets/bk-player-cover.svg';
    });
    document.querySelectorAll('iframe[data-bk-src]').forEach(frame=>{
      const src=frame.dataset.bkSrc;
      if(!/^https:\/\/(open\.spotify\.com|www\.youtube-nocookie\.com)\/embed\//.test(src))return;
      // The site-wide cookie banner is the only consent UI for embedded media.
      // Preserve the original iframe and its layout; never replace it with an activation button.
      if(choice==='yes')frame.src=src;
      else if(choice===null)pending.push(()=>{frame.src=src;});
    });
    document.querySelectorAll('button#play,button#play-video,button[data-youtube],.bk-player [data-clip]').forEach(trigger=>{
      const img=trigger.querySelector('img');
      const id=trigger.dataset.clip||trigger.dataset.youtube||img?.dataset.bkSrc?.split('/vi/')[1]?.split('/')[0];
      if(!/^[\w-]{11}$/.test(id||''))return;
      const frame=document.createElement('iframe');
      frame.title=trigger.getAttribute('aria-label')||trigger.querySelector('strong')?.textContent||img?.alt||'YouTube';
      frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen=true;
      frame.referrerPolicy='strict-origin-when-cross-origin';
      bind(trigger,frame,'https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1&autoplay=1',trigger.closest('.bk-player,.video,figure')||trigger.parentElement,false);
    });
    labels();
    document.documentElement.classList.add('bk-admitted');
    screen?.remove();
    if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
  // The magazine is public: initialize players and remove the obsolete site-wide age gate.
  // Third-party media still require the separate provider consent above.
  enter();
})();
/* Kandi Glaze house advertising — static, first-party images; no ad network or tracking script. */
(()=>{
const main=document.querySelector('main');if(!main||document.getElementById('bk-house-ad')||/\/(?:legal|privacy|admin|dashboard|studio)(?:[.\/]|$)/i.test(location.pathname))return;
const path=location.pathname;const home=path==='/'||path.endsWith('/index.html');let placement='content';
const article=main.querySelector('article');const tv=main.querySelector('#bk-video-discover');const isArticle=!!article;
const variant=home||tv||[...path].reduce((s,c)=>s+c.charCodeAt(0),0)%2===0?'custom':'events';
const fr=()=>document.documentElement.lang.startsWith('fr');
const texts={custom:{fr:['Votre logo. Un bonbon mémorable.','Bonbons personnalisés pour vos événements.','Découvrir Kandi Glaze'],en:['Your logo. A sweet impression.','Custom candy for your events.','Discover Kandi Glaze']},events:{fr:['Une touche sucrée à votre fête.','Bonbons et sucettes personnalisés.','Visiter la boutique'],en:['A sweet touch for your party.','Personalized candy and lollipops.','Visit the shop']}};
const style=document.createElement('style');style.id='bk-house-ad-style';style.textContent=`#bk-house-ad{display:block;max-width:970px;width:calc(100% - 32px);margin:23px auto 27px;box-sizing:border-box;isolation:isolate;text-align:left;font-family:Arial,Helvetica,sans-serif;clear:both}#bk-house-ad .ad-label{display:block;text-align:right;color:#98979d;font-size:10px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;margin:0 1px 5px}#bk-house-ad>a{display:grid;grid-template-columns:120px minmax(0,1fr) auto;gap:18px;align-items:center;min-height:118px;background:#fff7fa;border:1px solid #e7b6cf;border-radius:3px;color:#32172c!important;text-decoration:none!important;overflow:hidden;box-shadow:0 2px 12px #0002}#bk-house-ad>a:hover{border-color:#e93895;box-shadow:0 3px 15px #e9389536}#bk-house-ad>a:focus-visible{outline:3px solid #f6a4d7;outline-offset:3px}#bk-house-ad .ad-image{display:block;width:120px;height:118px;object-fit:cover;object-position:center 36%;background:#f5bed7;margin:0;max-width:none;padding:0}#bk-house-ad .ad-copy{display:grid;gap:5px;min-width:0;padding:5px 0;line-height:1.14}#bk-house-ad .ad-brand{font-size:12px;font-weight:900;color:#b7136d;letter-spacing:.075em;text-transform:uppercase}#bk-house-ad .ad-headline{font-size:clamp(17px,2.4vw,27px);font-weight:800;color:#37162c;line-height:1.12;letter-spacing:-.025em;overflow-wrap:anywhere}#bk-house-ad .ad-sub{color:#624b60;font-size:13px;line-height:1.3}#bk-house-ad .ad-cta{background:#c91576;color:white;font-size:13px;font-weight:800;padding:12px 16px;margin-right:17px;border-radius:3px;white-space:nowrap}#bk-house-ad[data-variant=events]>a{background:#fff8ee;border-color:#f1cda7}#bk-house-ad[data-variant=events] .ad-brand{color:#a74712}#bk-house-ad[data-variant=events] .ad-cta{background:#ad4a18}@media(max-width:640px){#bk-house-ad{width:calc(100% - 24px);margin:17px auto 22px}#bk-house-ad>a{grid-template-columns:92px minmax(0,1fr);gap:0 12px;min-height:104px;padding:0 8px 0 0}#bk-house-ad .ad-image{grid-row:1/3;width:92px;height:100%;min-height:116px;max-height:148px}#bk-house-ad .ad-copy{padding:8px 0 2px;gap:3px}#bk-house-ad .ad-brand{font-size:10px}#bk-house-ad .ad-headline{font-size:17px}#bk-house-ad .ad-sub{font-size:11px}#bk-house-ad .ad-cta{justify-self:start;margin:0 0 8px;padding:7px 10px;font-size:11px}}@media(max-width:300px){#bk-house-ad .ad-image{width:64px}#bk-house-ad>a{grid-template-columns:64px minmax(0,1fr)}#bk-house-ad .ad-headline{font-size:15px}}`;document.head.append(style);
const ad=document.createElement('aside');ad.id='bk-house-ad';ad.dataset.variant=variant;ad.setAttribute('data-pagefind-ignore','');const label=document.createElement('span');label.className='ad-label';const link=document.createElement('a');link.rel='sponsored noopener noreferrer';const img=document.createElement('img');img.className='ad-image';img.src=variant==='custom'?'assets/kandi-glaze-ad-custom.webp':'assets/kandi-glaze-ad-events.webp';img.width=120;img.height=118;img.loading='lazy';img.decoding='async';
const copy=document.createElement('span');copy.className='ad-copy';const brand=document.createElement('span');brand.className='ad-brand';brand.textContent='Kandi Glaze';const headline=document.createElement('strong');headline.className='ad-headline';const sub=document.createElement('span');sub.className='ad-sub';const cta=document.createElement('span');cta.className='ad-cta';copy.append(brand,headline,sub);link.append(img,copy,cta);ad.append(label,link);
const homeAnchor=main.querySelector('#bk-home-video');const articleAnchor=article?.querySelector('.bk-copy');if(homeAnchor){placement='homepage';homeAnchor.after(ad)}else if(tv){placement='tv';tv.after(ad)}else if(articleAnchor){placement='article';articleAnchor.before(ad)}else{const anchor=main.querySelector(':scope > header, :scope > .page-head');if(anchor){anchor.after(ad)}else{main.append(ad)}}
function render(){const l=fr()?'fr':'en';label.textContent=fr()?'PUBLICITÉ':'ADVERTISEMENT';ad.setAttribute('aria-label',fr()?'Publicité Kandi Glaze':'Kandi Glaze advertisement');headline.textContent=texts[variant][l][0];sub.textContent=texts[variant][l][1];cta.textContent=texts[variant][l][2]+' →';img.alt=variant==='custom'?(fr()?'Sucette Kandi Glaze et étiquette personnalisée':'Kandi Glaze lollipop with custom label'):(fr()?'Sucette Kandi Glaze colorée':'Colourful Kandi Glaze lollipop');link.href='https://kandiglaze.ca/'+(fr()?'':'en')+'?utm_source=babekilla&utm_medium=display&utm_campaign=house_ads&utm_content='+placement+'_'+variant;}
render();document.addEventListener('bk:language',render);new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
/* Explicit house-ad contrast on dark editorial pages. */(()=>{if(document.getElementById('bk-ad-contrast'))return;const style=document.createElement('style');style.id='bk-ad-contrast';style.textContent=`#bk-house-ad{background:transparent!important;border:0!important;padding:0!important;opacity:1!important;filter:none!important;color:#111!important}#bk-house-ad .ad-label{background:#fefefe!important;color:#212121!important;font-size:11px!important;font-weight:800!important;padding:3px 5px!important;width:max-content!important;margin-left:auto!important;display:block!important;text-shadow:none!important}#bk-house-ad>a,#bk-house-ad[data-variant=events]>a{background:#ffffff!important;border:2px solid #e7a7c8!important;color:#1e1420!important;text-shadow:none!important;opacity:1!important;filter:none!important}#bk-house-ad .ad-copy{background:transparent!important;color:#211620!important;text-shadow:none!important;opacity:1!important}#bk-house-ad .ad-brand{color:#9b0755!important;font-size:13px!important;font-weight:900!important;text-shadow:none!important}#bk-house-ad .ad-headline{color:#171017!important;font-size:clamp(19px,2.5vw,28px)!important;font-weight:900!important;line-height:1.15!important;text-shadow:none!important}#bk-house-ad .ad-sub{color:#342b32!important;font-weight:600!important;font-size:14px!important;text-shadow:none!important}#bk-house-ad .ad-cta{background:#9e0a53!important;color:#fff!important;font-weight:850!important;text-shadow:none!important;opacity:1!important}#bk-house-ad img{opacity:1!important;filter:none!important}#bk-house-ad[data-variant=events] .ad-brand{color:#953500!important}#bk-house-ad[data-variant=events] .ad-cta{background:#993800!important;color:white!important}@media(max-width:640px){#bk-house-ad .ad-headline{font-size:17px!important}#bk-house-ad .ad-brand{font-size:11px!important}#bk-house-ad .ad-sub{font-size:12px!important}#bk-house-ad .ad-cta{font-size:12px!important}}`;document.head.append(style)})();

(()=>{if(document.querySelector('script[data-bk-article-video]'))return;const s=document.createElement('script');s.src='bk-article-video.js?v=20261226-1';s.dataset.bkArticleVideo='1';document.head.append(s)})();
