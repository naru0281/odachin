document.addEventListener('DOMContentLoaded',()=>{
  const year=document.getElementById('year');
  if(year) year.textContent=new Date().getFullYear();

  const header=document.querySelector('.header');
  const onScroll=()=>header?.classList.toggle('is-scrolled',window.scrollY>10);
  onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});

  const nav=document.querySelector('.nav');
  const navlinks=document.querySelector('.navlinks');
  if(nav && navlinks){
    let btn=nav.querySelector('.mobile-menu-btn');
    if(!btn){
      btn=document.createElement('button');
      btn.className='mobile-menu-btn';
      btn.type='button';
      btn.setAttribute('aria-label','メニューを開く');
      btn.innerHTML='☰';
      nav.appendChild(btn);
    }
    btn.setAttribute('aria-expanded','false');
    btn.addEventListener('click',()=>{
      const open=navlinks.classList.toggle('is-open');
      btn.setAttribute('aria-expanded',String(open));
      btn.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
      btn.innerHTML=open?'×':'☰';
    });
    navlinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      navlinks.classList.remove('is-open');
      btn.setAttribute('aria-expanded','false');
      btn.setAttribute('aria-label','メニューを開く');
      btn.innerHTML='☰';
    }));
  }

  // 既存ページの主要要素には自動でrevealを付与
  const autoTargets=[...document.querySelectorAll('.section-head,.card,.step,.table,.dl,.faq details,.form,.news a,.cta .wrap,.page-hero .wrap')];
  autoTargets.forEach((el,i)=>{
    el.classList.add('reveal');
    if(!el.dataset.delay && i%3) el.dataset.delay=String(i%3);
  });

  // HTML側でreveal指定した要素も含め、すべて監視する
  const revealTargets=[...document.querySelectorAll('.reveal')];

  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    }),{threshold:.08,rootMargin:'0px 0px -20px'});
    revealTargets.forEach(el=>io.observe(el));
  }else{
    revealTargets.forEach(el=>el.classList.add('is-visible'));
  }

  // JSエラー等があっても長時間真っ白にならないためのフォールバック
  window.setTimeout(()=>{
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(el=>el.classList.add('is-visible'));
  },900);

  const form=document.querySelector('.form');
  if(form) form.addEventListener('submit',e=>{
    e.preventDefault();
    alert('デモサイトのため、フォームは送信されません。');
  });
});

/* =========================================================
   Page transition
========================================================= */
(() => {
  const makeTransition = () => {
    if (document.querySelector('.page-transition')) return document.querySelector('.page-transition');
    const el = document.createElement('div');
    el.className = 'page-transition';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `
      <div class="page-transition-mark">
        <img src="assets/symbol.png" alt="">
      </div>
      <div class="page-transition-label">ODACHIN CO., LTD.</div>`;
    document.body.appendChild(el);
    return el;
  };

  const isInternalPageLink = (anchor) => {
    if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return false;
    const raw = anchor.getAttribute('href');
    if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('javascript:')) return false;
    try {
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin) return false;
      if (url.pathname === location.pathname && url.search === location.search && url.hash) return false;
      return /\.html$/i.test(url.pathname) || url.pathname.endsWith('/');
    } catch (_) {
      return false;
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const transition = makeTransition();

    // Browser back/forward cache may preserve active classes.
    window.addEventListener('pageshow', () => {
      document.body.classList.remove('page-leaving');
      transition.classList.remove('is-active');
    });

    document.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest('a');
      if (!isInternalPageLink(anchor)) return;

      event.preventDefault();
      const destination = anchor.href;
      document.body.classList.add('page-leaving');
      transition.classList.add('is-active');

      // Short enough to feel responsive, long enough to show the mark clearly.
      window.setTimeout(() => {
        location.href = destination;
      }, 560);
    });
  });
})();
