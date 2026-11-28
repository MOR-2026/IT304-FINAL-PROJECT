// Scroll progress + active nav link
(function(){
  const bar=document.getElementById('progress');
  const links=[...document.querySelectorAll('.nav a.link')];
  const secs=links.map(a=>document.querySelector(a.getAttribute('href')));
  function onScroll(){
    const h=document.documentElement;
    bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
    let cur=0;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<120)cur=i});
    links.forEach((a,i)=>a.classList.toggle('active',i===cur&&h.scrollTop>300));
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();
})();

// Reveal on scroll + animate bars
(function(){
  const els=document.querySelectorAll('.reveal, .bar');
  const max=40; // bar scale: 40% = full width
  function show(el){
    el.classList.add('in');
    if(el.classList.contains('bar')) el.style.width=Math.min(100,parseFloat(el.dataset.w)/max*100)+'%';
  }
  if(!('IntersectionObserver' in window)){els.forEach(show);return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target)}}),{threshold:.15});
  els.forEach(el=>io.observe(el));
  addEventListener('beforeprint',()=>els.forEach(show));
})();

// Ethical lens tabs
(function(){
  const tabs=[...document.querySelectorAll('.lens-tabs [role=tab]')];
  function select(t){
    tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;
      document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});
  }
  tabs.forEach((t,i)=>{
    t.addEventListener('click',()=>select(t));
    t.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        const n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];select(n);n.focus();
      }
    });
  });
  // When printing, show all lens panels
  addEventListener('beforeprint',()=>tabs.forEach(x=>document.getElementById(x.getAttribute('aria-controls')).hidden=false));
  addEventListener('afterprint',()=>select(tabs.find(x=>x.getAttribute('aria-selected')==='true')||tabs[0]));
})();

// Base-rate simulator (illustrative)
(function(){
  const crowd=document.getElementById('crowd'),fpr=document.getElementById('fpr'),wanted=document.getElementById('wanted');
  const dots=document.getElementById('dots');
  const fmt=n=>Math.round(n).toLocaleString('en-US');
  function update(){
    const N=+crowd.value,r=+fpr.value/100,w=+wanted.value;
    const fa=(N-w)*r, ppv=w/(w+fa);
    document.getElementById('crowdOut').textContent=fmt(N);
    document.getElementById('fprOut').textContent=(+fpr.value).toFixed(2).replace(/0$/,'')+'%';
    document.getElementById('wantedOut').textContent=w;
    document.getElementById('falseN').textContent=fmt(fa);
    document.getElementById('ppv').textContent=(ppv*100).toFixed(ppv<0.01?2:1)+'%';
    const total=400, hits=Math.max(1,Math.round(ppv*total));
    let html='';for(let i=0;i<total;i++)html+='<i class="'+(i<hits?'hit':'false')+'"></i>';
    dots.innerHTML=html;
  }
  [crowd,fpr,wanted].forEach(el=>el.addEventListener('input',update));update();
})();

// Nav border on scroll + theme toggle
(function(){
  const nav=document.querySelector('.nav');
  const f=()=>nav.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',f,{passive:true});f();
  const btn=document.getElementById('themeToggle');
  btn.addEventListener('click',()=>{
    const root=document.documentElement;const next=root.dataset.theme==='dark'?'light':'dark';
    root.dataset.theme=next;try{localStorage.setItem('theme',next)}catch(e){}
  });
})();
