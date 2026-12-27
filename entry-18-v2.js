const BK_OWN_VIDEO_IDS_RIGHTS=new Set(["0h6hemTSVcE","1BiQlHLn1ZA","3elQLWfJ33U","3nYrnbPa5Ag","3pzQXuNNX4o","45n2pd7D3T4","5mE7EtfiATk","6_ILx7TxqOk","7D7r6ldVMEU","7irNX-FGAP0","8QWsfBjOBsQ","9XVrYudYiBc","Avv9n2pPMIg","Bdy1TVvBWFU","EDGYFNhOcCw","EGZuNSzjMw0","F6vcKuLGykY","FQ-k_zzi5xw","FZAx0-nv_YQ","JLzLUrhX09c","JfClZE-3kUQ","KT2fTydxK70","NSFPgxoajAw","NcMv5m9Qb_E","OSA8IcTwqLM","OrYarj3oXLw","Q5M0gIvBplk","QG63b00lD3Q","QLBgicTmbgE","RBN96jsdHTc","S1Pfu4qqceY","S2d0wer8xIw","T3pK66kq2gM","T4LWZCfWcT8","UAO0y7Tt_2c","UAOODr-FI3A","UO7fR6-n25k","Vh72-tIFwE8","WIHNBK5W9vQ","WhVhJuTrzxM","XMIiLXHb6X0","XXl20ofbZrc","Y2y8VlTF8G8","YfSNXpo_4tY","YyDVCg1Of4Y","ZjMgB3NlTNE","ZtBWe2ksCEk","_MMRlmR51xE","_OLc2827fck","a5UaVoO6De0","acotZON_Y-A","alsdAWDBQJQ","b0S19GqVqnY","bQoQcOyO2o8","bbMrDC_xriA","bfzfsmFedHs","c1IZiFJxh6w","cJi1ct1hAWk","clzm-8ropL8","cuUmjydA3zw","cyLIqF6qt6I","dR1t6sorcps","eMs_I69tsu0","ebRrOP2cUP0","fko2e61pv_4","g7WVZcNEbNo","hRcfWAgH5c4","hxQdRUA-g3g","isXBXKnBvEM","loQjk3SvX8M","mD2ndpcg7Cw","my3LcX9xX7g","ndjbqt_fROs","oCrfQTCjf-8","p-sO2_1sD-w","pn94uCSHKuo","pvYQ3xUtupk","re6cz-I4hBQ","rn0xsaroB0E","sl2yWDAU9bM","tzPalMIJ0IQ","u3sW5PJSL-Q","uG2RKcJgvFM","uqygR4XaCyg","v4u0dm6d67s","vDCBcYDrqOk","vGP06IjPdyU","vQQ2tT_0q1w","w01hbGHeZHk","wYAEGTHxj-I","wYL5YOQpMAo","y0p5FsA9M7Y","ypYHVndQzYg"]);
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
  // Only approved, non-identifying marketing labels may be sent to Analytics.
  const campaignAllowlist={
    utm_source:new Set(['youtube','facebook','instagram','tiktok','x','cry808','torontodancehall','babekilla','newsletter']),
    utm_medium:new Set(['organic_social','referral','display','email']),
    utm_campaign:new Set(['cadeaux_7j_202612','prospection_202612','magazine_jan2027','workout_launch','caribbean_launch','house_ads']),
    utm_content:new Set(['channel_profile','channel_trailer','magazine_short','community_levelup','hiphop_pin','gouyad_pin','download_pin','carousel','teaser','homepage_custom','homepage_events','tv_custom','tv_events','article_custom','article_events','content_custom','content_events','magazine','level_up','two_gifts','test_assistant_20261227'])
  };
  function campaignAttribution(raw){
    const fields={};
    const cleaned=cleanLocation(raw);
    try{
      const url=new URL(raw,location.origin),safe=new URL(cleaned);
      if(url.origin!==location.origin)return {page_location:cleaned};
      const mapping={utm_source:'campaign_source',utm_medium:'campaign_medium',utm_campaign:'campaign_name',utm_content:'campaign_content'};
      // Require an approved campaign, origin and medium; do not transmit unknown values or any other query.
      for(const key of ['utm_source','utm_medium','utm_campaign']){
        if(url.searchParams.getAll(key).length!==1||!campaignAllowlist[key].has(url.searchParams.get(key)))return {page_location:cleaned};
      }
      for(const key of Object.keys(mapping)){
        const values=url.searchParams.getAll(key),value=values[0];
        if(values.length===1&&campaignAllowlist[key].has(value)){
          safe.searchParams.set(key,value);
          fields[mapping[key]]=value;
        }
      }
      return {page_location:safe.href,...fields};
    }catch(e){return {page_location:cleaned}}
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
    window.gtag('config',measurementId,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:7776000,cookie_update:false,...campaignAttribution(location.href),page_referrer:ref});
    const tag=document.createElement('script');
    tag.async=true;
    tag.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(measurementId);
    document.head.append(tag);
  }
  function eventMeasure(name,params){
    if(analyticsChoice==='yes'&&analyticsStarted&&typeof window.gtag==='function'){
      window.gtag('event',name,{...params,send_to:measurementId,page_location:campaignAttribution(location.href).page_location});
    }
  }
  document.addEventListener('click',ev=>{
    const a=ev.target instanceof Element?ev.target.closest('a[href]'):null;
    if(!a)return;
    try{
      const u=new URL(a.href,location.href);
      if(u.hostname!=='payhip.com'){
        const host=u.hostname.toLowerCase(),path=u.pathname;
        const ownedSpotify=['/artist/1bq1qcGNuEXeE9yCw2k3Iq','/album/2KJqbQn11sOF6QqHg5C5sv','/album/5ItenSe4thLHFCLpg8N09j'];
        const platform=host==='open.spotify.com'&&ownedSpotify.includes(path.replace(/\/$/,''))?'spotify':host==='music.apple.com'&&path.endsWith('/6834825013')?'apple_music':host==='distrokid.com'&&path.startsWith('/hyperfollow/babekilla/')?'streaming_platforms':null;
        if(platform)eventMeasure('bk_stream_click',{platform});return;
      }
      const packs={'/b/skUDr':'complete','/b/M8E3P':'workout','/b/xnrd8':'caribbean','/BabeKilla':'shop','/b/AGTIV':'magazine_fr','/b/Ez8X5':'magazine_en','/b/qGp38':'level_up_free'};
      const pack=packs[u.pathname.replace(/\/$/,'')];
      if(pack)eventMeasure('bk_shop_click',{pack_key:pack});
    }catch(e){}
  },true);
  document.addEventListener('bk:embedded-player-open',()=>eventMeasure('bk_player_open',{provider:'youtube'}));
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
  banner.style.cssText='position:fixed;bottom:12px;left:12px;right:12px;z-index:2147483646;max-width:440px;max-height:calc(100dvh - 24px);overflow-y:auto;margin:auto;padding:16px;background:#211a2a;color:white;border:1px solid #a8759c;border-radius:14px;box-shadow:0 8px 32px #0009;font:15px/1.5 system-ui';
  banner.innerHTML='<p data-consent-text style="margin:0 0 12px"></p><div style="display:flex;gap:10px"><button type="button" data-all="no"></button><button type="button" data-all="yes"></button></div><a href="legal.html#cookies" style="display:block;margin-top:8px;color:#ffd0e5"></a>';
  const consentKey='bk-consent-all-v1';
  function storedConsent(){try{const v=localStorage.getItem(consentKey);return v==='yes'||v==='no'?v:null}catch(e){return null}}
  let allConsent=storedConsent();
  const buttons=[...banner.querySelectorAll('[data-all]')];
  buttons.forEach(button=>button.style.cssText='flex:1;min-height:44px;border:0;border-radius:9px;background:#ffb1d3;color:#211425;font-weight:700;cursor:pointer');
  function refreshBanner(){banner.hidden=allConsent!==null;}
  function renderBanner(){
    banner.querySelector('[data-consent-text]').textContent=local('Autorisez-vous les lecteurs YouTube et Spotify, les statistiques Google Analytics et le clavardage Zoho ? Ces services sont facultatifs.','Allow YouTube and Spotify players, Google Analytics statistics and Zoho chat? These services are optional.');
    buttons[0].textContent=local('Refuser tout','Reject all');
    buttons[1].textContent=local('Accepter tout','Accept all');
    banner.querySelector('a').textContent=local('Confidentialité et modifier mes choix','Privacy and change my choices');
    banner.querySelector('a').href=local('legal.html#cookies','legal.html#cookies-en');
  }
  actions.push(renderBanner);
  function setChoice(value){
    choice=value;
    try{localStorage.setItem(choiceKey,value);localStorage.removeItem(oldKey+'youtube');localStorage.removeItem(oldKey+'spotify')}catch(e){}
    if(value==='yes')pending.splice(0).forEach(fn=>fn());
    else pending.length=0;
  }
  function setAllConsent(value){
    if(value!=='yes'&&value!=='no')return;
    const previous=allConsent;
    allConsent=value;
    try{localStorage.setItem(consentKey,value)}catch(e){}
    setChoice(value);
    analyticsChoice=value;
    try{localStorage.setItem(analyticsKey,value)}catch(e){}
    if(value==='yes')startAnalytics();else stopAnalytics();
    window.BKSalesIQ?.setChoice(value);
    refreshBanner();
    // Already loaded third-party embeds and chat cannot be fully revoked without a reload.
    if(value==='no'&&previous==='yes')location.reload();
  }
  buttons.forEach(button=>button.addEventListener('click',()=>setAllConsent(button.dataset.all)));
  window.BKConsent={getChoice:()=>allConsent,setChoice:setAllConsent,open:()=>{allConsent=null;banner.hidden=false;renderBanner();}};
  document.body.append(banner);
  if(allConsent!==null){
    // A previous site-wide decision takes precedence over obsolete per-service preferences.
    setChoice(allConsent);
    analyticsChoice=allConsent;
    try{localStorage.setItem(analyticsKey,allConsent)}catch(e){}
    if(allConsent==='yes')startAnalytics();else stopAnalytics();
    window.BKSalesIQ?.setChoice(allConsent);
  }
  refreshBanner();
  if(analyticsChoice==='yes')startAnalytics();
  window.addEventListener('storage',ev=>{
    if(ev.key!==consentKey)return;
    const next=storedConsent();
    if(next===allConsent)return;
    if(next===null){allConsent=null;refreshBanner();return}
    setAllConsent(next);
  });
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
      actions.push(()=>{pref.textContent=local('Préférences de confidentialité','Privacy choices');pref.href='#';pref.onclick=(event)=>{event.preventDefault();window.BKConsent.open();}});
      privacyFooter.append(pref);
    }
    const clips=document.getElementById('locked-clips');
    if(clips){
      clips.querySelectorAll('[data-watch]').forEach(a=>{if(BK_OWN_VIDEO_IDS_RIGHTS.has(a.dataset.watch))a.href='https://www.youtube.com/watch?v='+a.dataset.watch;else a.remove()});
      clips.hidden=false;
    }
    document.querySelectorAll('img[data-bk-src],img[data-poster]').forEach(img=>{
      const src=img.dataset.bkSrc||'';
      if(/^assets\//.test(src))img.src=src;
      else img.src='assets/bk-player-cover.svg';
    });
    document.querySelectorAll('iframe[data-bk-src]').forEach(frame=>{
      const src=frame.dataset.bkSrc;
      const match=src?.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})(?:[?\/]|$)/);if(match&&!BK_OWN_VIDEO_IDS_RIGHTS.has(match[1])){frame.remove();return;}
      if(!/^https:\/\/(open\.spotify\.com|www\.youtube-nocookie\.com)\/embed\//.test(src))return;
      // The site-wide cookie banner is the only consent UI for embedded media.
      // Preserve the original iframe and its layout; never replace it with an activation button.
      if(choice==='yes')frame.src=src;
      else if(choice===null)pending.push(()=>{frame.src=src;});
    });
    document.querySelectorAll('button#play,button#play-video,button[data-youtube],.bk-player [data-clip]').forEach(trigger=>{
      const img=trigger.querySelector('img');
      const id=trigger.dataset.clip||trigger.dataset.youtube||img?.dataset.bkSrc?.split('/vi/')[1]?.split('/')[0];
      if(!BK_OWN_VIDEO_IDS_RIGHTS.has(id||''))return;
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
const style=document.createElement('style');style.id='bk-house-ad-style';style.textContent=`:is(#bk-house-ad,#bk-house-ad-left){display:block;max-width:970px;width:calc(100% - 32px);margin:23px auto 27px;box-sizing:border-box;isolation:isolate;text-align:left;font-family:Arial,Helvetica,sans-serif;clear:both}:is(#bk-house-ad,#bk-house-ad-left) .ad-label{display:block;text-align:right;color:#98979d;font-size:10px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;margin:0 1px 5px}:is(#bk-house-ad,#bk-house-ad-left)>a{display:grid;grid-template-columns:120px minmax(0,1fr) auto;gap:18px;align-items:center;min-height:118px;background:#fff7fa;border:1px solid #e7b6cf;border-radius:3px;color:#32172c!important;text-decoration:none!important;overflow:hidden;box-shadow:0 2px 12px #0002}:is(#bk-house-ad,#bk-house-ad-left)>a:hover{border-color:#e93895;box-shadow:0 3px 15px #e9389536}:is(#bk-house-ad,#bk-house-ad-left)>a:focus-visible{outline:3px solid #f6a4d7;outline-offset:3px}:is(#bk-house-ad,#bk-house-ad-left) .ad-image{display:block;width:120px;height:118px;object-fit:cover;object-position:center 36%;background:#f5bed7;margin:0;max-width:none;padding:0}:is(#bk-house-ad,#bk-house-ad-left) .ad-copy{display:grid;gap:5px;min-width:0;padding:5px 0;line-height:1.14}:is(#bk-house-ad,#bk-house-ad-left) .ad-brand{font-size:12px;font-weight:900;color:#b7136d;letter-spacing:.075em;text-transform:uppercase}:is(#bk-house-ad,#bk-house-ad-left) .ad-headline{font-size:clamp(17px,2.4vw,27px);font-weight:800;color:#37162c;line-height:1.12;letter-spacing:-.025em;overflow-wrap:anywhere}:is(#bk-house-ad,#bk-house-ad-left) .ad-sub{color:#624b60;font-size:13px;line-height:1.3}:is(#bk-house-ad,#bk-house-ad-left) .ad-cta{background:#c91576;color:white;font-size:13px;font-weight:800;padding:12px 16px;margin-right:17px;border-radius:3px;white-space:nowrap}:is(#bk-house-ad,#bk-house-ad-left)[data-variant=events]>a{background:#fff8ee;border-color:#f1cda7}:is(#bk-house-ad,#bk-house-ad-left)[data-variant=events] .ad-brand{color:#a74712}:is(#bk-house-ad,#bk-house-ad-left)[data-variant=events] .ad-cta{background:#ad4a18}@media(max-width:640px){:is(#bk-house-ad,#bk-house-ad-left){width:calc(100% - 24px);margin:17px auto 22px}:is(#bk-house-ad,#bk-house-ad-left)>a{grid-template-columns:92px minmax(0,1fr);gap:0 12px;min-height:104px;padding:0 8px 0 0}:is(#bk-house-ad,#bk-house-ad-left) .ad-image{grid-row:1/3;width:92px;height:100%;min-height:116px;max-height:148px}:is(#bk-house-ad,#bk-house-ad-left) .ad-copy{padding:8px 0 2px;gap:3px}:is(#bk-house-ad,#bk-house-ad-left) .ad-brand{font-size:10px}:is(#bk-house-ad,#bk-house-ad-left) .ad-headline{font-size:17px}:is(#bk-house-ad,#bk-house-ad-left) .ad-sub{font-size:11px}:is(#bk-house-ad,#bk-house-ad-left) .ad-cta{justify-self:start;margin:0 0 8px;padding:7px 10px;font-size:11px}}@media(max-width:300px){:is(#bk-house-ad,#bk-house-ad-left) .ad-image{width:64px}:is(#bk-house-ad,#bk-house-ad-left)>a{grid-template-columns:64px minmax(0,1fr)}:is(#bk-house-ad,#bk-house-ad-left) .ad-headline{font-size:15px}}`;document.head.append(style);
const ad=document.createElement('aside');ad.id='bk-house-ad';ad.dataset.variant=variant;ad.setAttribute('data-pagefind-ignore','');const label=document.createElement('span');label.className='ad-label';const link=document.createElement('a');link.rel='sponsored noopener noreferrer';const img=document.createElement('img');img.className='ad-image';img.src=variant==='custom'?'assets/kandi-glaze-ad-custom.webp':'assets/kandi-glaze-ad-events.webp';img.width=120;img.height=118;img.loading='lazy';img.decoding='async';
const copy=document.createElement('span');copy.className='ad-copy';const brand=document.createElement('span');brand.className='ad-brand';brand.textContent='Kandi Glaze';const headline=document.createElement('strong');headline.className='ad-headline';const sub=document.createElement('span');sub.className='ad-sub';const cta=document.createElement('span');cta.className='ad-cta';copy.append(brand,headline,sub);link.append(img,copy,cta);ad.append(label,link);
const homeAnchor=home?(main.querySelector('#bk-home-video')||main.querySelector('#bk-shop-entry')):null;const articleAnchor=article?.querySelector('.bk-copy');const newsAnchor=main.classList.contains('bk-news')?main.querySelector('.bk-discover'):null;const listenAnchor=main.querySelector('#bk-listen-now');if(homeAnchor){placement='homepage';homeAnchor.after(ad)}else if(newsAnchor){placement='news';newsAnchor.after(ad)}else if(listenAnchor){placement='music';listenAnchor.after(ad)}else if(tv){placement='tv';const intro=main.querySelector(':scope > header, :scope > .page-head');if(intro)intro.after(ad);else tv.before(ad)}else if(articleAnchor){placement='article';articleAnchor.before(ad)}else{const intro=main.querySelector(':scope > header, :scope > .page-head, :scope > .artists-intro, :scope > .hero, :scope > .intro, :scope > article > header');if(intro){if(intro.classList.contains('artists-intro'))placement='artists';intro.after(ad)}else{main.prepend(ad)}}
function render(){const l=fr()?'fr':'en';label.textContent=fr()?'PUBLICITÉ':'ADVERTISEMENT';ad.setAttribute('aria-label',fr()?'Publicité Kandi Glaze':'Kandi Glaze advertisement');headline.textContent=texts[variant][l][0];sub.textContent=texts[variant][l][1];cta.textContent=texts[variant][l][2]+' →';img.alt=variant==='custom'?(fr()?'Sucette Kandi Glaze et étiquette personnalisée':'Kandi Glaze lollipop with custom label'):(fr()?'Sucette Kandi Glaze colorée':'Colourful Kandi Glaze lollipop');link.href='https://kandiglaze.ca/'+(fr()?'':'en')+'?utm_source=babekilla&utm_medium=display&utm_campaign=house_ads&utm_content='+placement+'_'+variant;}
render();document.addEventListener('bk:language',render);new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
/* Explicit house-ad contrast on dark editorial pages. */(()=>{if(document.getElementById('bk-ad-contrast'))return;const style=document.createElement('style');style.id='bk-ad-contrast';style.textContent=`:is(#bk-house-ad,#bk-house-ad-left){background:transparent!important;border:0!important;padding:0!important;opacity:1!important;filter:none!important;color:#111!important}:is(#bk-house-ad,#bk-house-ad-left) .ad-label{background:#fefefe!important;color:#212121!important;font-size:11px!important;font-weight:800!important;padding:3px 5px!important;width:max-content!important;margin-left:auto!important;display:block!important;text-shadow:none!important}:is(#bk-house-ad,#bk-house-ad-left)>a,:is(#bk-house-ad,#bk-house-ad-left)[data-variant=events]>a{background:#ffffff!important;border:2px solid #e7a7c8!important;color:#1e1420!important;text-shadow:none!important;opacity:1!important;filter:none!important}:is(#bk-house-ad,#bk-house-ad-left) .ad-copy{background:transparent!important;color:#211620!important;text-shadow:none!important;opacity:1!important}:is(#bk-house-ad,#bk-house-ad-left) .ad-brand{color:#9b0755!important;font-size:13px!important;font-weight:900!important;text-shadow:none!important}:is(#bk-house-ad,#bk-house-ad-left) .ad-headline{color:#171017!important;font-size:clamp(19px,2.5vw,28px)!important;font-weight:900!important;line-height:1.15!important;text-shadow:none!important}:is(#bk-house-ad,#bk-house-ad-left) .ad-sub{color:#342b32!important;font-weight:600!important;font-size:14px!important;text-shadow:none!important}:is(#bk-house-ad,#bk-house-ad-left) .ad-cta{background:#9e0a53!important;color:#fff!important;font-weight:850!important;text-shadow:none!important;opacity:1!important}:is(#bk-house-ad,#bk-house-ad-left) img{opacity:1!important;filter:none!important}:is(#bk-house-ad,#bk-house-ad-left)[data-variant=events] .ad-brand{color:#953500!important}:is(#bk-house-ad,#bk-house-ad-left)[data-variant=events] .ad-cta{background:#993800!important;color:white!important}@media(max-width:640px){:is(#bk-house-ad,#bk-house-ad-left) .ad-headline{font-size:17px!important}:is(#bk-house-ad,#bk-house-ad-left) .ad-brand{font-size:11px!important}:is(#bk-house-ad,#bk-house-ad-left) .ad-sub{font-size:12px!important}:is(#bk-house-ad,#bk-house-ad-left) .ad-cta{font-size:12px!important}}`;document.head.append(style)})();

(()=>{if(document.querySelector('script[data-bk-article-video]'))return;const s=document.createElement('script');s.src='bk-article-video.js?v=owned-only-20261226';s.dataset.bkArticleVideo='1';document.head.append(s)})();

/* Refined masthead for the original homepage and shared article header. */
(()=>{
const shell=document.querySelector('.bk-shared-shell');
const header=shell?.querySelector('.bk-shared-top')||document.querySelector('body > header:has(.brand)');
if(!header||header.classList.contains('bk-enhanced-masthead'))return;
const brand=header.querySelector('.bk-shared-brand,.brand'),tools=header.querySelector('.bk-shared-tools,.tools'),hamb=header.querySelector('.bk-shared-hamb,.hamb'),search=header.querySelector('.bk-shared-search,#search');
const nav=shell?.querySelector('.bk-shared-nav')||document.querySelector('body > nav');
if(!brand||!tools||!hamb||!search||!nav)return;
header.classList.add('bk-enhanced-masthead');brand.classList.add('bk-masthead-brand');nav.classList.add('bk-masthead-nav');tools.classList.add('bk-masthead-tools');hamb.classList.add('bk-masthead-icon');search.classList.add('bk-masthead-icon');
if(shell)shell.classList.add('bk-masthead-shell');else document.body.classList.add('bk-home-masthead');
const style=document.createElement('style');style.id='bk-enhanced-masthead-style';style.textContent="\n/* Babe Killa masthead — one clean desktop row; two compact rows on smaller screens. */\n.bk-enhanced-masthead{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto!important;grid-template-areas:\"brand nav tools\";align-items:center!important;gap:clamp(18px,2.2vw,36px)!important;min-height:86px!important;height:auto!important;padding:13px 3.5%!important;background:#050607!important;color:white!important;border-bottom:1px solid #2e3035!important;box-sizing:border-box!important;position:relative;z-index:25;font-family:Arial,Helvetica,sans-serif!important}\n.bk-enhanced-masthead,.bk-enhanced-masthead *{box-sizing:border-box}\n.bk-enhanced-masthead .bk-masthead-brand{grid-area:brand;white-space:nowrap;align-self:center;color:#fff!important;font-family:Arial,Helvetica,sans-serif!important;font-size:clamp(33px,3vw,48px)!important;font-weight:1000!important;letter-spacing:-2.7px!important;text-decoration:none!important;line-height:.88!important;padding:2px 0}\n.bk-enhanced-masthead .bk-masthead-brand b{color:#ee2639!important}\n.bk-enhanced-masthead .bk-masthead-brand small{margin-top:7px!important;font-size:10px!important;font-weight:800!important;line-height:1.1!important;letter-spacing:.42em!important;color:#e9e9ed!important;text-align:right!important}\n.bk-enhanced-masthead .bk-masthead-nav{grid-area:nav;display:flex!important;flex:unset!important;justify-content:center!important;align-items:center!important;gap:clamp(14px,1.85vw,31px)!important;white-space:nowrap!important;flex-wrap:nowrap!important;min-height:0!important;height:auto!important;width:100%!important;margin:0!important;padding:0!important;border:0!important;overflow-x:auto!important;scrollbar-width:none;min-width:0}\n.bk-enhanced-masthead .bk-masthead-nav>a{color:#f0f0f2!important;font:800 clamp(12px,1.06vw,16px)/1.2 Arial,sans-serif!important;white-space:nowrap;letter-spacing:.035em;text-decoration:none!important;flex:0 0 auto;padding:13px 0;border-bottom:2px solid transparent;transition:color .15s,border-color .15s}\n.bk-enhanced-masthead .bk-masthead-nav>a:hover,.bk-enhanced-masthead .bk-masthead-nav>a[aria-current=\"page\"]{color:#ff5060!important;border-bottom-color:#ed263a}\n.bk-enhanced-masthead .bk-masthead-tools{grid-area:tools;display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:clamp(10px,1.3vw,20px)!important;margin:0!important;padding:0!important;white-space:nowrap!important;font-size:14px!important;min-width:0}\n.bk-enhanced-masthead .bk-masthead-tools>span{display:flex!important;align-items:center;gap:3px}\n.bk-enhanced-masthead .bk-masthead-tools .lang,.bk-enhanced-masthead .bk-masthead-tools .bk-shared-lang{font:750 13px/1 Arial,sans-serif!important;color:#969ba5!important;background:transparent!important;border:0!important;padding:8px 3px!important;display:inline-block!important}\n.bk-enhanced-masthead .bk-masthead-tools button[aria-pressed=\"true\"]{color:white!important;text-decoration:underline;text-decoration-color:#ed263a;text-underline-offset:5px}\n.bk-enhanced-masthead .bk-masthead-icon{display:inline-flex!important;width:38px!important;height:42px!important;align-items:center;justify-content:center;color:#fff!important;background:transparent!important;border:0!important;margin:0!important;padding:0!important;flex:0 0 auto;cursor:pointer}\n.bk-masthead-search-icon{display:block;position:relative;border:2px solid currentColor;width:17px;height:17px;border-radius:50%;margin:-4px 4px 0 0}\n.bk-masthead-search-icon:after{content:\"\";position:absolute;background:currentColor;width:8px;height:2px;right:-6px;bottom:-3px;transform:rotate(45deg);border-radius:1px}\n.bk-masthead-menu-icon{display:block;width:23px;height:2px;background:currentColor;box-shadow:0 -7px 0 currentColor,0 7px 0 currentColor}\n.bk-enhanced-masthead .bk-masthead-submit{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:10px!important;min-height:42px!important;padding:10px 14px!important;border:1px solid #ed3646!important;border-radius:5px!important;text-decoration:none!important;background:#d5172a!important;color:white!important;font:800 13px/1.2 Arial,sans-serif!important;letter-spacing:.015em;white-space:nowrap!important;flex-shrink:0}\n.bk-enhanced-masthead .bk-masthead-submit:hover{background:#f12438!important;opacity:1!important}\n.bk-enhanced-masthead .bk-masthead-plus{font-weight:400;font-size:22px;line-height:.7}\n.bk-enhanced-masthead .bk-masthead-submit-short{display:none}\n.bk-enhanced-masthead a:focus-visible,.bk-enhanced-masthead button:focus-visible{outline:2px solid #fff!important;outline-offset:3px;border-radius:3px}\n.bk-shared-shell.bk-masthead-shell{position:relative;z-index:25}\n.bk-masthead-shell .bk-shared-menu{left:auto!important;right:3.5%!important;top:100%!important;z-index:1000!important;min-width:210px;border:1px solid #353941;border-top:2px solid #d5172a;border-radius:0 0 7px 7px}\nbody.bk-home-masthead #menu{left:auto!important;right:3.5%!important;top:86px!important;z-index:1000!important;min-width:210px;border:1px solid #353941;border-top:2px solid #d5172a;border-radius:0 0 7px 7px}\nbody.bk-home-masthead #search-panel{top:86px!important;z-index:1001!important}\n@media(max-width:1150px){\n .bk-enhanced-masthead{grid-template-columns:minmax(0,1fr) auto!important;grid-template-areas:\"brand tools\" \"nav nav\";padding:0!important;gap:0!important}\n .bk-enhanced-masthead .bk-masthead-brand{margin:12px 0 12px 3.5vw!important}\n .bk-enhanced-masthead .bk-masthead-tools{margin:8px 3.5vw 8px 0!important}\n .bk-enhanced-masthead .bk-masthead-nav{justify-content:center!important;min-height:44px!important;gap:clamp(12px,4vw,28px)!important;border-top:1px solid #25282d!important;padding:0 12px!important}\n .bk-enhanced-masthead .bk-masthead-nav>a{font-size:14px!important;padding:12px 0!important}\n body.bk-home-masthead #menu,body.bk-home-masthead #search-panel{top:105px!important}\n}\n@media(max-width:640px){\n .bk-enhanced-masthead .bk-masthead-brand{font-size:clamp(24px,6.8vw,36px)!important;letter-spacing:-1.4px!important;margin:12px 0 12px 3vw!important}\n .bk-enhanced-masthead .bk-masthead-brand small{font-size:8px!important;letter-spacing:.28em!important;margin-top:5px!important}\n .bk-enhanced-masthead .bk-masthead-tools{gap:5px!important;margin-right:3vw!important;font-size:12px!important}\n .bk-enhanced-masthead .bk-masthead-tools .lang,.bk-enhanced-masthead .bk-masthead-tools .bk-shared-lang{font-size:11px!important;padding:8px 1px!important}\n .bk-enhanced-masthead .bk-masthead-icon{width:33px!important;height:37px!important}\n .bk-enhanced-masthead .bk-masthead-submit{min-height:34px!important;padding:7px 8px!important;font-size:11px!important;gap:4px!important}\n .bk-enhanced-masthead .bk-masthead-submit-full{display:none}\n .bk-enhanced-masthead .bk-masthead-submit-short{display:inline}\n .bk-enhanced-masthead .bk-masthead-plus{font-size:17px}\n .bk-enhanced-masthead .bk-masthead-nav{justify-content:space-evenly!important;gap:10px!important;padding:0 8px!important;min-height:40px!important}\n .bk-enhanced-masthead .bk-masthead-nav>a{font-size:clamp(10px,3vw,13px)!important;padding:11px 0!important}\n body.bk-home-masthead #menu,body.bk-home-masthead #search-panel{top:96px!important}\n}\n@media(max-width:350px){\n .bk-enhanced-masthead .bk-masthead-brand{font-size:22px!important}\n .bk-enhanced-masthead .bk-masthead-tools{gap:2px!important}\n .bk-enhanced-masthead .bk-masthead-tools>span{gap:1px!important}\n .bk-enhanced-masthead .bk-masthead-icon{width:29px!important}\n .bk-enhanced-masthead .bk-masthead-submit{padding:6px!important}\n}\n";document.head.append(style);
const submit=document.createElement('a');submit.className='bk-masthead-submit';
const full=document.createElement('span');full.className='bk-masthead-submit-full';const short=document.createElement('span');short.className='bk-masthead-submit-short';const plus=document.createElement('span');plus.className='bk-masthead-plus';plus.textContent='→';plus.setAttribute('aria-hidden','true');submit.append(full,short,plus);const artistMenu=shell?.querySelector('.bk-shared-menu')||document.getElementById('menu');const artistLink=artistMenu?document.createElement('a'):null;if(artistLink){artistLink.dataset.bkArtistLink='1';artistMenu.append(artistLink)}
function icon(button,cls){const el=document.createElement('span');el.className=cls;el.setAttribute('aria-hidden','true');button.replaceChildren(el)}
icon(search,'bk-masthead-search-icon');icon(hamb,'bk-masthead-menu-icon');
header.insertBefore(nav,tools);tools.append(submit,hamb);
const labels=shell?{'blog.html':['ACTUALITÉS','NEWS'],'music.html':['MUSIQUE','MUSIC'],'artistes.html':['ARTISTES','ARTISTS'],'dj.html':['TV','TV'],'musique-sur-mesure.html':['SUR MESURE','CUSTOM MUSIC']}:{'blog.html':['MAGAZINE','MAGAZINE'],'music.html':['MUSIQUE','MUSIC'],'dj.html':['VIDÉOS','VIDEOS'],'musique-sur-mesure.html':['SUR MESURE','CUSTOM MUSIC']};
function render(){const en=document.documentElement.lang.toLowerCase().startsWith('en');full.textContent=en?'LISTEN & SHOP':'ÉCOUTER & ACHETER';short.textContent=en?'SHOP':'BOUTIQUE';submit.setAttribute('aria-label',en?'Listen for free and shop Babe Killa music':'Écouter gratuitement et acheter la musique de Babe Killa');submit.href='music.html#bk-listen-now';if(artistLink){artistLink.textContent=en?'Artists: submit a video or get featured':'Artistes : soumettre une vidéo ou être présenté';artistLink.href='promotion-musicale.html?lang='+(en?'en':'fr');}search.setAttribute('aria-label',en?'Search':'Rechercher');hamb.setAttribute('aria-label',en?'Open menu':'Ouvrir le menu');nav.setAttribute('aria-label',en?'Main navigation':'Navigation principale');nav.querySelectorAll('a').forEach(a=>{const key=a.getAttribute('href');if(labels[key])a.textContent=labels[key][en?1:0];if(key&&new URL(a.href).pathname===location.pathname)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});}
render();document.addEventListener('bk:language',()=>queueMicrotask(render));new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();

/* Compact display advertising; keep the editorial layout the focal point. */
(()=>{if(document.getElementById('bk-compact-ad-style'))return;const style=document.createElement('style');style.id='bk-compact-ad-style';style.textContent=`
:is(#bk-house-ad,#bk-house-ad-left){max-width:728px!important;width:calc(100% - 24px)!important;margin:16px auto 20px!important}
:is(#bk-house-ad,#bk-house-ad-left) .ad-label{background:transparent!important;color:#c2c5cc!important;font-size:9px!important;letter-spacing:.12em!important;font-weight:700!important;margin:0 0 4px auto!important;padding:0!important}
:is(#bk-house-ad,#bk-house-ad-left)>a{min-height:90px!important;grid-template-columns:90px minmax(0,1fr) auto!important;gap:12px!important;border:1px solid #e7a7c8!important;border-radius:3px!important}
:is(#bk-house-ad,#bk-house-ad-left) .ad-image{width:90px!important;height:90px!important;min-height:0!important;max-height:none!important;object-fit:cover!important}
:is(#bk-house-ad,#bk-house-ad-left) .ad-copy{gap:3px!important;padding:5px 0!important}
:is(#bk-house-ad,#bk-house-ad-left) .ad-brand{font-size:10px!important}
:is(#bk-house-ad,#bk-house-ad-left) .ad-headline{font-size:18px!important;line-height:1.16!important}
:is(#bk-house-ad,#bk-house-ad-left) .ad-sub{font-size:12px!important;line-height:1.2!important}
:is(#bk-house-ad,#bk-house-ad-left) .ad-cta{font-size:12px!important;padding:9px 12px!important;margin-right:12px!important}
@media(max-width:640px){
 :is(#bk-house-ad,#bk-house-ad-left){max-width:340px!important;width:calc(100% - 16px)!important;margin:12px auto 16px!important}
 :is(#bk-house-ad,#bk-house-ad-left)>a{grid-template-columns:72px minmax(0,1fr)!important;min-height:94px!important;gap:0 9px!important;padding:0 7px 0 0!important}
 :is(#bk-house-ad,#bk-house-ad-left) .ad-image{grid-row:1/3!important;width:72px!important;height:100%!important;min-height:94px!important;max-height:115px!important}
 :is(#bk-house-ad,#bk-house-ad-left) .ad-copy{padding:6px 0 2px!important}
 :is(#bk-house-ad,#bk-house-ad-left) .ad-headline{font-size:14px!important}
 :is(#bk-house-ad,#bk-house-ad-left) .ad-sub{font-size:11px!important}
 :is(#bk-house-ad,#bk-house-ad-left) .ad-cta{justify-self:start;font-size:10px!important;padding:5px 8px!important;margin:1px 0 6px!important}
}
`;document.head.append(style)})();

/* Responsive first-party side rails: display units remain only in available desktop margins. */
(()=>{
const ad=document.getElementById('bk-house-ad'),main=document.querySelector('main');if(!ad||!main||ad.classList.contains('bk-rail-managed'))return;ad.classList.add('bk-rail-managed');
const slot=document.createComment('Kandi Glaze inline display placement');ad.before(slot);const footer=document.querySelector('footer');
const left=ad.cloneNode(true);left.id='bk-house-ad-left';left.setAttribute('data-pagefind-ignore','');left.classList.add('bk-side-rail','bk-side-rail-left');
const other=ad.dataset.variant==='custom'?'events':'custom';left.dataset.variant=other;
const labels={custom:{fr:['Votre logo. Un bonbon mémorable.','Bonbons personnalisés pour vos événements.','Découvrir Kandi Glaze'],en:['Your logo. A sweet impression.','Custom candy for your events.','Discover Kandi Glaze']},events:{fr:['Une touche sucrée à votre fête.','Bonbons et sucettes personnalisés.','Visiter la boutique'],en:['A sweet touch for your party.','Personalized candy and lollipops.','Visit the shop']}};
function renderLeft(){const fr=document.documentElement.lang.toLowerCase().startsWith('fr'),copy=labels[other][fr?'fr':'en'];left.querySelector('.ad-label').textContent=fr?'PUBLICITÉ':'ADVERTISEMENT';left.setAttribute('aria-label',fr?'Publicité Kandi Glaze à gauche':'Kandi Glaze advertisement on the left');left.querySelector('.ad-headline').textContent=copy[0];left.querySelector('.ad-sub').textContent=copy[1];left.querySelector('.ad-cta').textContent=copy[2]+' →';const img=left.querySelector('img');img.src=other==='custom'?'assets/kandi-glaze-ad-custom.webp':'assets/kandi-glaze-ad-events.webp';img.alt=other==='custom'?(fr?'Sucette Kandi Glaze et étiquette personnalisée':'Kandi Glaze lollipop with custom label'):(fr?'Sucette Kandi Glaze colorée':'Colourful Kandi Glaze lollipop');const a=left.querySelector('a'),url=new URL(ad.querySelector('a').href);const placement=(url.searchParams.get('utm_content')||'content').replace(/_(custom|events)$/,'');url.searchParams.set('utm_content',placement+'_left_'+other);a.href=url.href;}
renderLeft();document.addEventListener('bk:language',()=>queueMicrotask(renderLeft));new MutationObserver(renderLeft).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

const style=document.createElement('style');style.id='bk-side-rail-display-style';style.textContent=`
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail{position:fixed!important;top:50%!important;right:var(--bk-rail-right)!important;left:auto!important;bottom:auto!important;transform:translateY(calc(-50% + var(--bk-rail-shift,0px)))!important;width:var(--bk-rail-width)!important;max-width:none!important;margin:0!important;z-index:12!important;clear:none!important;box-sizing:border-box!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail>a{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr) auto auto!important;min-height:0!important;height:min(600px,calc(100vh - 220px))!important;gap:0!important;padding:0!important;border-radius:2px!important;border:1px solid #eab9d2!important;box-shadow:none!important;overflow:hidden!important;background:#fff!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail .ad-label{margin:0 auto 4px!important;text-align:center!important;color:#b7bbc3!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail .ad-image{grid-row:1!important;width:100%!important;height:100%!important;min-height:0!important;max-height:none!important;object-fit:cover!important;object-position:center 38%!important;background:#f7d6e6!important;align-self:stretch}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail .ad-copy{grid-row:2!important;display:flex!important;flex-direction:column!important;gap:8px!important;padding:18px 16px 10px!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail .ad-brand{font-size:12px!important;letter-spacing:.12em!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail .ad-headline{font-size:clamp(16px,1.35vw,24px)!important;line-height:1.14!important;font-weight:900!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail .ad-sub{font-size:13px!important;line-height:1.35!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail .ad-cta{grid-row:3!important;display:block!important;white-space:normal!important;text-align:center!important;margin:0 16px 16px!important;padding:11px 7px!important;font-size:13px!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail[data-rail-width="narrow"] .ad-copy{padding:12px 10px 8px!important;gap:5px!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail[data-rail-width="narrow"] .ad-headline{font-size:17px!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail[data-rail-width="narrow"] .ad-sub{font-size:11px!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail[data-rail-width="narrow"] .ad-brand{font-size:10px!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail[data-rail-width="narrow"] .ad-cta{margin:0 10px 10px!important;padding:8px 5px!important;font-size:11px!important}
:is(#bk-house-ad,#bk-house-ad-left).bk-side-rail.bk-rail-footer-hidden{visibility:hidden!important;pointer-events:none!important}
#bk-house-ad-left.bk-side-rail-left{left:var(--bk-rail-left)!important;right:auto!important}
`;document.head.append(style);
let queued=false;function update(){queued=false;const vw=document.documentElement.clientWidth;const mr=main.getBoundingClientRect();const rightSpace=Math.floor(vw-mr.right),leftSpace=Math.floor(mr.left);const possible=vw>=1280&&window.innerHeight>=680&&rightSpace>=184;const both=possible&&leftSpace>=184;const had=ad.classList.contains('bk-side-rail');if(possible){const w=Math.max(160,Math.min(300,rightSpace-24,both?leftSpace-24:300));ad.style.setProperty('--bk-rail-width',w+'px');ad.style.setProperty('--bk-rail-right',Math.round((rightSpace-w)/2)+'px');ad.dataset.railWidth=w<220?'narrow':'wide';if(!had){ad.classList.add('bk-side-rail');document.body.append(ad)}if(both){left.style.setProperty('--bk-rail-width',w+'px');left.style.setProperty('--bk-rail-left',Math.round((leftSpace-w)/2)+'px');left.dataset.railWidth=w<220?'narrow':'wide';if(!left.isConnected){renderLeft();document.body.append(left)}}else if(left.isConnected){left.remove()}const boundary=footer?.getBoundingClientRect().top??Infinity;for(const unit of [ad,left]){if(unit!==ad&&!unit.isConnected)continue;const height=unit.getBoundingClientRect().height;const idealBottom=window.innerHeight/2+height/2;const shift=Math.min(0,boundary-12-idealBottom);unit.style.setProperty('--bk-rail-shift',shift+'px');unit.classList.toggle('bk-rail-footer-hidden',idealBottom+shift<=0);}}else{if(left.isConnected)left.remove();if(had){ad.classList.remove('bk-side-rail','bk-rail-footer-hidden');delete ad.dataset.railWidth;ad.style.removeProperty('--bk-rail-width');ad.style.removeProperty('--bk-rail-right');ad.style.removeProperty('--bk-rail-shift');slot.after(ad)}}}
function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}window.addEventListener('resize',schedule,{passive:true});window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('pageshow',schedule);window.addEventListener('load',schedule,{once:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule()});if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(schedule);observer.observe(main);observer.observe(document.documentElement)}schedule();
})();

/* Keep bilingual article copy synchronized with the magazine's existing language switch. */
(()=>{const root=document.querySelector('main.bk-read');if(!root||root.dataset.bkCopySync==='1')return;root.dataset.bkCopySync='1';function update(){const l=document.documentElement.lang.toLowerCase().startsWith('en')?'en':'fr';root.querySelectorAll('[data-fr][data-en]').forEach(el=>{if(el.childElementCount!==0)return;const t=el.dataset[l];if(t!==undefined&&el.textContent!==t)el.textContent=t});const h=root.querySelector('h1[data-fr][data-en]');if(h)document.title=h.dataset[l]+' | Babe Killa';}document.addEventListener('bk:language',()=>queueMicrotask(update));window.addEventListener('pageshow',update);new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});update()})();

/* A channel link leads to Babe Killa TV; the official embedded player remains unchanged. */
(()=>{function sync(){const en=document.documentElement.lang.toLowerCase().startsWith('en');document.querySelectorAll('a[href]').forEach(a=>{if(a.dataset.bkChannelLocal==='1'){if(!a.childElementCount)a.textContent=en?'Babe Killa TV':'Babe Killa TV';return}let u;try{u=new URL(a.href,location.href)}catch(_){return}if(/^(?:www\.)?youtube\.com$/i.test(u.hostname)&&/^\/(?:@babekilla|channel\/UCse2v5YduBncqIVUIEso7lA)\/?$/i.test(u.pathname)){a.href='dj.html';a.removeAttribute('target');a.removeAttribute('rel');a.dataset.bkChannelLocal='1';a.setAttribute('aria-label','Babe Killa TV');if(!a.childElementCount)a.textContent='Babe Killa TV';else{a.replaceChildren(document.createTextNode('Babe Killa TV'))}}})}document.addEventListener('bk:language',()=>queueMicrotask(sync));window.addEventListener('pageshow',sync);sync()})();
