(() => {
  const screen = document.getElementById('bk-entry');
  if (!screen) return;
  const key = 'bk-adult-session-v1';
  function enter() {
    document.querySelectorAll('[data-bk-src]').forEach(el => {
      el.setAttribute('src', el.dataset.bkSrc);
      el.removeAttribute('data-bk-src');
    });
    const clips = document.getElementById('locked-clips');
    if (clips) {
      clips.querySelectorAll('[data-watch]').forEach(a => a.href='https://www.youtube.com/watch?v='+a.dataset.watch);
      clips.querySelectorAll('[data-poster]').forEach(img => img.src='https://i.ytimg.com/vi/'+img.dataset.poster);
      clips.hidden = false;
    }
    document.documentElement.classList.add('bk-admitted');
    screen.remove();
    if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
  document.getElementById('bk-enter').addEventListener('click', () => {
    try { sessionStorage.setItem(key, 'yes'); } catch {}
    enter();
  }, {once:true});
  function restore() {
    if (!screen.isConnected) return;
    try { if (sessionStorage.getItem(key)==='yes') enter(); } catch {}
  }
  window.addEventListener('pageshow', restore);
  restore();
})();