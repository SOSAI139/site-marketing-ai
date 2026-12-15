(() => {
  const screen = document.getElementById('bk-entry');
  document.getElementById('bk-entry-style')?.remove();
  const responsive = document.createElement('style');
  responsive.textContent = '.bk-player iframe,.video iframe,figure iframe,.bk-embed iframe{display:block;width:100%!important;max-width:100%!important;aspect-ratio:16/9;height:auto!important;min-height:0;border:0;box-sizing:border-box}.bk-player,.bk-embed{min-width:0}#bk-cookie-banner[hidden]{display:none!important}';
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
  const pending=[];
  const banner=document.createElement('section');
  banner.id='bk-cookie-banner';
  banner.setAttribute('role','region');
  banner.setAttribute('aria-label','Cookies');
  banner.style.cssText='position:fixed;bottom:12px;left:12px;right:12px;z-index:2147483646;max-width:440px;margin:auto;padding:16px;background:#211a2a;color:white;border:1px solid #a8759c;border-radius:14px;box-shadow:0 8px 32px #0009;font:15px/1.5 system-ui';
  banner.innerHTML='<p style="margin:0 0 12px"></p><div style="display:flex;gap:10px"><button type="button" data-choice="no"></button><button type="button" data-choice="yes"></button></div><a href="legal.html#cookies" style="display:block;margin-top:8px;color:#ffd0e5"></a>';
  const bannerButtons=[...banner.querySelectorAll('button')];
  bannerButtons.forEach(button=>button.style.cssText='flex:1;min-height:44px;border:0;border-radius:9px;background:#ffb1d3;color:#211425;font-weight:700;cursor:pointer');
  function renderBanner(){
    banner.querySelector('p').textContent=local('Autorisez-vous les vidéos intégrées YouTube et Spotify ? Votre choix sera conservé sur ce navigateur.','Allow embedded YouTube and Spotify videos? Your choice will be saved in this browser.');
    bannerButtons[0].textContent=local('Refuser','Decline');
    bannerButtons[1].textContent=local('Accepter','Accept');
    banner.querySelector('a').textContent=local('Confidentialité et modifier mon choix','Privacy and change my choice');
  }
  actions.push(renderBanner);
  function setChoice(value){
    choice=value;
    try{localStorage.setItem(choiceKey,value);localStorage.removeItem(oldKey+'youtube');localStorage.removeItem(oldKey+'spotify')}catch(e){}
    banner.hidden=true;
    if(value==='yes')pending.splice(0).forEach(fn=>fn());
    else pending.length=0;
  }
  bannerButtons.forEach(button=>button.addEventListener('click',()=>setChoice(button.dataset.choice)));
  document.body.append(banner);
  banner.hidden=choice!==null;
  function ask(provider,allow){
    if(choice==='yes'){allow();return}
    if(choice==='no')return;
    pending.push(allow);
    banner.hidden=false;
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
      const box=document.createElement('div');
      box.className='bk-embed';
      const trigger=document.createElement('button');
      if(frame.classList.contains('spotify-player'))trigger.id='spotify-toggle';
      trigger.type='button';trigger.className='bk-control';
      frame.replaceWith(box);box.append(trigger);
      bind(trigger,frame,src,box,true);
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