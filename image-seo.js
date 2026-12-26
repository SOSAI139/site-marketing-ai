(()=>{const set=()=>{const fr=(document.documentElement.lang||'fr').toLowerCase().startsWith('fr');document.querySelectorAll('img[data-alt-fr]').forEach(el=>{el.alt=fr?el.dataset.altFr:el.dataset.altEn;el.title=fr?el.dataset.titleFr:el.dataset.titleEn;});};document.addEventListener('DOMContentLoaded',set,{once:true});new MutationObserver(set).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});if(document.readyState!=='loading')set();})();
(()=>{const badge=()=>{const el=document.createElement('span');el.className='bk-editorial-photo-brand';el.setAttribute('aria-hidden','true');el.style.cssText='position:absolute;right:8px;bottom:8px;z-index:2;display:block;padding:6px 9px;border:1px solid rgba(255,255,255,.55);border-radius:5px;color:#fff;background:rgba(12,10,16,.82);font-family:Arial,sans-serif;font-weight:900;font-size:clamp(10px,1.6vw,15px);line-height:1.1;text-align:center;letter-spacing:.025em;pointer-events:none';el.append('BABE');const red=document.createElement('span');red.style.color='#dd304e';red.textContent='KILLA';el.append(red);const mag=document.createElement('small');mag.style.cssText='display:block;font-size:.55em;letter-spacing:.26em;margin-top:3px';mag.textContent='MAGAZINE';el.append(mag);return el;};const run=()=>{document.querySelectorAll('figure.bk-editorial-stock').forEach(fig=>{const img=fig.querySelector(':scope > img');if(!img||fig.querySelector('.bk-editorial-photo-brand'))return;const wrap=document.createElement('div');wrap.style.cssText='position:relative;width:100%;display:block;line-height:0';img.before(wrap);wrap.append(img,badge());});document.querySelectorAll('.bk-art[data-image-source]').forEach(card=>{if(card.querySelector('img')&&!card.querySelector('.bk-photo-brand,.bk-editorial-photo-brand'))card.append(badge());});};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();})();


/* Babe Killa article sharing: local controls, no third-party SDK or tracking. */
(()=>{
  const init=()=>{
    const path=location.pathname.split('/').pop();
    const extra=new Set(['tidal-politique-ia-2026.html','spotify-protection-artistes-ia.html','distrokid-distribution-musique-ia.html','suno-droits-commerciaux-ia.html']);
    if(path==='publicite.html')return;
    const main=document.querySelector('main.bk-read,main.bk-story,main.story,main.bk-lesson,main.listen,main.feature')||(extra.has(path)?document.querySelector('main'):null);
    const h=main?.querySelector('h1');
    if(!h||main.querySelector('.bk-article-share'))return;
    const requested=new URLSearchParams(location.search).get('lang');
    const langControl=document.querySelector('.bk-global-language');
    if(langControl&&['fr','en'].includes(requested)&&document.documentElement.lang!==requested){
      langControl.querySelector('button[data-site-lang="'+requested+'"]')?.click();
    }
    const en=()=>document.documentElement.lang.toLowerCase().startsWith('en');
    const label=(fr,english)=>en()?english:fr;
    const shareData=()=>{
      const url=new URL(location.pathname,location.origin);
      if(langControl||path==='magazine-janvier-2027.html')url.searchParams.set('lang',en()?'en':'fr');
      return {title:(h.getAttribute(en()?'data-en':'data-fr')||h.textContent).trim(),url:url.href};
    };
    const style=document.createElement('style');
    style.textContent='.bk-article-share{box-sizing:border-box;clear:both;max-width:100%;margin:1.15rem 0 1.4rem;padding:12px 14px;border:1px solid #625243;border-radius:10px;background:#19171d;color:#f7f4ef;font:500 14px/1.35 system-ui,sans-serif}.bk-article-share-title{font-weight:750;letter-spacing:.02em;color:#e7c36e;margin:0 0 9px}.bk-article-share-links{display:flex;flex-wrap:wrap;gap:7px;align-items:center}.bk-article-share .bk-share-action{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:7px 11px;max-width:100%;border:1px solid #504952;border-radius:7px;background:#27242c;color:#fff!important;text-decoration:none!important;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;white-space:normal;overflow-wrap:anywhere}.bk-article-share .bk-share-main{background:#e7c36e;color:#161419!important;border-color:#e7c36e}.bk-article-share .bk-share-action:hover{border-color:#e7c36e}.bk-article-share .bk-share-action:focus-visible{outline:2px solid #e7c36e;outline-offset:3px}.bk-share-status{display:block;margin:0;color:#e7c36e}.bk-share-status:not(:empty){margin-top:8px}.bk-article-share [hidden]{display:none!important}';
    document.head.append(style);
    const bar=document.createElement('div');bar.className='bk-article-share';bar.setAttribute('role','group');bar.setAttribute('data-pagefind-ignore','');
    const heading=document.createElement('div');heading.className='bk-article-share-title';bar.append(heading);
    const actions=document.createElement('div');actions.className='bk-article-share-links';bar.append(actions);
    const status=document.createElement('span');status.className='bk-share-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');bar.append(status);
    const button=(cls)=>{const b=document.createElement('button');b.type='button';b.className='bk-share-action '+cls;actions.append(b);return b;};
    const native=button('bk-share-main');
    const imageShare=button('');
    let imageSupported=false;
    try{imageSupported=typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&navigator.canShare({files:[new File(['preview'],'preview.jpg',{type:'image/jpeg'})]});}catch(e){}
    const previewUrl=document.querySelector('meta[property="og:image"]')?.content||'';
    imageShare.hidden=!imageSupported||!previewUrl;
    let previewPromise;
    const loadPreview=()=>previewPromise||(previewPromise=(async()=>{
      const url=new URL(previewUrl,location.href);
      if(url.origin!==location.origin)throw new Error('Image must be local');
      const response=await fetch(url.href);if(!response.ok)throw new Error('Image unavailable');
      const blob=await response.blob();
      return new File([blob],'babe-killa-article.jpg',{type:'image/jpeg'});
    })().catch(err=>{previewPromise=null;throw err}));
    if(imageSupported&&previewUrl){
      imageShare.addEventListener('pointerdown',()=>{loadPreview().catch(()=>{});});
      imageShare.addEventListener('focus',()=>{loadPreview().catch(()=>{});});
    }
    imageShare.addEventListener('click',async()=>{
      try{
        const file=await loadPreview();const {title,url}=shareData();
        const payload={files:[file],title,text:title+'\n'+url};
        if(!navigator.canShare(payload))throw new Error('Image and text sharing unavailable');
        await navigator.share(payload);
      }catch(e){
        if(e.name==='AbortError')return;
        status.textContent=label('Cette application ne peut pas joindre le visuel. Utilisez les liens de partage ou téléchargez l’image.','This app cannot attach the image. Use the share links or download the image.');
        if(!actions.querySelector('.bk-share-download')){const a=document.createElement('a');a.className='bk-share-action bk-share-download';a.href=previewUrl;a.download='babe-killa-article.jpg';a.textContent=label('Télécharger l’image','Download image');actions.append(a);}
      }
    });
    const copy=button('');
    const networks=[
      ['Facebook',(u,t)=>'https://www.facebook.com/sharer/sharer.php?u='+u],
      ['WhatsApp',(u,t)=>'https://wa.me/?text='+t+'%20'+u],
      ['X',(u,t)=>{const fresh=new URL(decodeURIComponent(u));fresh.searchParams.set('share','20261226');return 'https://twitter.com/intent/tweet?text='+t+'&url='+encodeURIComponent(fresh.href);}],
      ['LinkedIn',(u,t)=>'https://www.linkedin.com/sharing/share-offsite/?url='+u],
      ['Telegram',(u,t)=>'https://t.me/share/url?url='+u+'&text='+t],
      ['Reddit',(u,t)=>'https://www.reddit.com/submit?url='+u+'&title='+t],
      ['Email',(u,t)=>'mailto:?subject='+t+'&body='+u]
    ].map(([name,href])=>{const a=document.createElement('a');a.className='bk-share-action';if(name!=='Email'){a.target='_blank';a.rel='noopener noreferrer';}actions.append(a);return {a,name,href};});
    const download=document.createElement('a');download.className='bk-share-action bk-share-download';download.href=previewUrl;download.download='babe-killa-article.jpg';download.hidden=!previewUrl;actions.append(download);
    const sync=()=>{
      heading.textContent=label('Partager cet article','Share this article');
      bar.setAttribute('aria-label',heading.textContent);
      native.textContent=label('↗ Partager','↗ Share');native.hidden=typeof navigator.share!=='function';
      imageShare.textContent=label('Partager avec image','Share with image');download.textContent=label('Télécharger l’image','Download image');
      copy.textContent=label('Copier le lien','Copy link');
      const {title,url}=shareData(),u=encodeURIComponent(url),t=encodeURIComponent(title);
      networks.forEach(({a,name,href})=>{a.textContent=name==='Email'?label('Courriel','Email'):name;a.href=href(u,t);a.setAttribute('aria-label',label('Partager sur '+a.textContent,'Share via '+a.textContent));});
    };
    const copyLink=async()=>{
      const {url}=shareData();
      try{if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');await navigator.clipboard.writeText(url);status.textContent=label('Lien copié !','Link copied!');}
      catch(e){window.prompt(label('Copiez ce lien :','Copy this link:'),url);}
    };
    copy.addEventListener('click',copyLink);
    native.addEventListener('click',async()=>{try{await navigator.share(shareData());}catch(e){if(e.name!=='AbortError')await copyLink();}});
    const article=h.closest('article')||main;
    const related=article.querySelector(':scope > aside:last-child');
    if(related)related.before(bar);else article.append(bar);
    sync();
    document.addEventListener('bk:language',()=>queueMicrotask(sync));
    window.addEventListener('pageshow',sync);
    new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    new MutationObserver(sync).observe(h,{childList:true,characterData:true,subtree:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
