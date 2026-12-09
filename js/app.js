/**
 * KNUT Racing — gallery arrows, scroll motion and EN/KO language switch.
 * Korean text lives in data/team-data.js.
 */
{
  const g=document.getElementById('gal');
  const step=dir=>{const w=g.querySelector('img').getBoundingClientRect().width+12;g.scrollBy({left:dir*w,behavior:'smooth'});};
  document.getElementById('prev').addEventListener('click',()=>step(-1));
  document.getElementById('next').addEventListener('click',()=>step(1));
  g.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}});
}

{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prog=document.getElementById('prog');
  const heroImg=document.querySelector('.hero img');
  const hero=document.querySelector('.hero');
  let ticking=false;
  const onScroll=()=>{
    if(ticking)return;ticking=true;
    requestAnimationFrame(()=>{
      const h=document.documentElement.scrollHeight-innerHeight;
      prog.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';
      if(!reduce&&heroImg){const y=Math.min(scrollY,hero.offsetHeight);heroImg.style.transform='translateY('+(y*0.35)+'px) scale('+(1.08-0.08*Math.min(1,y/hero.offsetHeight))+')';}
      ticking=false;
    });
  };
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  const links=[...document.querySelectorAll('.nav nav a')];
  const navIO=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));}});},{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('section[id],footer[id]').forEach(el=>navIO.observe(el));

  if(!reduce&&'IntersectionObserver' in window){
    const sel='.teamshot,.band h2,.band .lead,.facts li,.pair img,.tbl,.cad img,.cad2 figure,.cad3 figure,.road li,.divs>div,.person,.logo,.offer li,.gal,.foot dl,.specs .wrap>div';
    const items=[...document.querySelectorAll(sel)].filter(el=>el.getBoundingClientRect().top>innerHeight*0.9);
    items.forEach(el=>{const sib=[...el.parentElement.children].indexOf(el);el.style.transitionDelay=(Math.min(sib,5)*80)+'ms';el.classList.add('rv');});
    const rvIO=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvIO.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    items.forEach(el=>rvIO.observe(el));

    const nums=[...document.querySelectorAll('.num')];
    const countIO=new IntersectionObserver(es=>{es.forEach(e=>{
      if(!e.isIntersecting)return;countIO.unobserve(e.target);
      const t=e.target.firstChild;if(!t||t.nodeType!==3)return;
      const end=parseFloat(t.textContent);const dec=(t.textContent.split('.')[1]||'').trim().length;
      const t0=performance.now(),dur=1300;
      const tick=now=>{const k=Math.min(1,(now-t0)/dur);const v=end*(1-Math.pow(1-k,3));t.textContent=v.toFixed(dec);if(k<1)requestAnimationFrame(tick);else t.textContent=end.toFixed(dec);};
      requestAnimationFrame(tick);
    });},{threshold:.6});
    nums.forEach(n=>countIO.observe(n));
  }
}

{
  const KO=window.KNUT_I18N_KO||{};
  const SEL='.nav nav a,.hero p,.hero .btn,.specs p,h2,h3,.lead,.facts li,th,td,.when,.road p,.note,figcaption,.divs p,.person .role,.person p,.sp p,.offer li,.btn,.foot p,dt,dd,.small';
  const els=[...document.querySelectorAll(SEL)].filter(el=>KO[el.innerHTML.trim()]!==undefined||(el.dataset.l&&KO[el.dataset.l]));
  els.forEach(el=>{el._en=el.innerHTML.trim();if(el.dataset.l)el._enl=el.dataset.l;});
  const btns=[...document.querySelectorAll('.lang button')];
  const apply=l=>{
    els.forEach(el=>{
      if(KO[el._en]!==undefined)el.innerHTML=l==='ko'?KO[el._en]:el._en;
      if(el._enl)el.dataset.l=l==='ko'?KO[el._enl]:el._enl;
    });
    document.documentElement.lang=l;
    btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
    try{localStorage.setItem('knut-lang',l)}catch(e){}
  };
  let l=null;
  try{l=new URLSearchParams(location.search).get('lang')}catch(e){}
  if(l!=='ko'&&l!=='en'){try{l=localStorage.getItem('knut-lang')}catch(e){}}
  if(l!=='ko'&&l!=='en')l=(navigator.language||'').toLowerCase().startsWith('ko')?'ko':'en';
  if(l==='ko')apply('ko');else btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang==='en'));
  btns.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.lang)));
}
