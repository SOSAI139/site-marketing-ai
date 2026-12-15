(() => {
  const screen = document.getElementById('bk-entry');
  document.getElementById('bk-entry-style')?.remove();
  const responsive = document.createElement('style');
  responsive.textContent = '.bk-player iframe,.video iframe,figure iframe,.bk-embed iframe{display:block;width:100%!important;max-width:100%!important;aspect-ratio:16/9;height:auto!important;min-height:0;border:0;box-sizing:border-box}.bk-player,.bk-embed{min-width:0}';
  document.head.append(responsive);
  // Remove the obsolete age overlay before initializing third-party players.
  screen?.remove();
  document.documentElement.classList.add('bk-admitted');
  // The public magazine does not require an age-confirmation screen.
  const key = 'bk-adult-session-v1';
  const fr = () => document.documentElement.lang.startsWith('fr');
  const local = (a,b) => fr()?a:b;
  const actions = [];
  const labels = () => actions.forEach(fn=>fn());
  document.addEventListener('bk:language',labels);
  const dialog = document.createElement('dialog');
  dialog.className = 'bk-permission';
  dialog.setAttribute('aria-labelledby','bk-provider');
  dialog.setAttribute('aria-describedby','bk-transfer');
  dialog.innerHTML = '<form method="dialog"><h2 id="bk-provider"></h2><p id="bk-transfer"></p><a href="legal.html#cookies"></a><div><button value="no" autofocus></button><button value="yes"></button></div></form>';
  document.body.append(dialog);
  function consentKey(provider){return 'bk-provider-consent-v1-'+provider.toLowerCase();}
  function getConsent(provider){try{return localStorage.getItem(consentKey(provider))}catch(e){return null}}
  function saveConsent(provider,value){try{localStorage.setItem(consentKey(provider),value)}catch(e){}}
  function revokeConsent(provider){try{localStorage.removeItem(consentKey(provider))}catch(e){}}
  function ask(provider,allow){
    const saved=getConsent(provider);if(saved==='yes'){allow();return}if(saved==='no')return;
    if(dialog.open || !dialog.showModal)return;
    const [no,yes] = dialog.querySelectorAll('button');
    dialog.querySelector('h2').textContent = local('Activer ','Enable ')+provider+' ?';
    dialog.querySelector('p').textContent = local(
      'Pour lire ce contenu, '+provider+' recevra votre adresse IP et des informations sur votre navigateur. Ce service peut utiliser des témoins et traiter ces données hors Québec. Vous pouvez refuser et continuer à lire la page. Votre autorisation sera mémorisée sur cet appareil pour les prochains lecteurs '+provider+'.',
      'To play this content, '+provider+' will receive your IP address and browser information. It may use cookies and process data outside Québec. You can decline and keep reading. Your approval will be remembered on this device for future '+provider+' players.');
    const a=dialog.querySelector('a');
    a.href='legal.html#cookies'+(fr()?'':'-en');
    a.textContent=local('Témoins et confidentialité','Cookies and privacy');
    no.textContent=local('Refuser','Decline');
    yes.textContent=local('Autoriser ce lecteur','Allow this player');
    dialog.returnValue='no';
    no.onclick=()=>saveConsent(provider,'no');
    yes.onclick=()=>saveConsent(provider,'yes');
    dialog.onclose=()=>{if(dialog.returnValue==='yes')allow()};
    dialog.showModal();
  }
  function bind(trigger,frame,src,box,inline){
    const provider=src.startsWith('https://open.spotify.com/embed/')?'Spotify':'YouTube';
    const close=document.createElement('button');
    close.type='button';close.className='bk-control';
    let active=false;
    actions.push(()=>{
      if(inline) trigger.textContent=local('Activer ','Enable ')+provider;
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