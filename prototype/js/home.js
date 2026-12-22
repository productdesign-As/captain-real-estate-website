/* Captain V3 homepage behaviour: hero option, menu, scroll motion (matched to the Captain Advisory site), contact form. */
(function(){
  var root=document.documentElement; root.classList.add('js');
  /* Always open at the top: a refresh must not return to the last scroll position or to a section link */
  try{if('scrollRestoration' in history)history.scrollRestoration='manual'}catch(e){}
  function toTop(){window.scrollTo({top:0,left:0,behavior:'instant'})}
  /* Arriving from another page through a section link (index.html#projects): pages.js leaves a one-time note, and the homepage goes to that section once */
  var go=null;try{go=sessionStorage.getItem('cre3-go');sessionStorage.removeItem('cre3-go')}catch(e){}
  var goEl=go&&location.hash==='#'+go?document.getElementById(go):null;
  try{if(location.hash)history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  function land(){if(goEl){goEl.scrollIntoView({behavior:'instant',block:'start'})}else toTop()}
  land();window.addEventListener('load',land);window.addEventListener('pageshow',function(e){if(e.persisted)toTop()});
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function rebuild(){var f=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();f.then(function(){if(window.CaptainMetal)window.CaptainMetal.build()})}

  /* Hero option (review only) */
  function setHero(v){root.setAttribute('data-hero',v);document.querySelectorAll('[data-hero-btn]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-hero-btn')===v))});rebuild()}
  var saved=get('cre3-hero'); if(saved==='split'||saved==='full')setHero(saved);
  document.addEventListener('click',function(e){var h=e.target.closest('[data-hero-btn]');if(h){var v=h.getAttribute('data-hero-btn');setHero(v);put('cre3-hero',v)}});

  /* Section links scroll in place and leave the address alone, so a refresh starts at the hero */
  document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1),t=id==='top'?document.body:document.getElementById(id);if(!t)return;e.preventDefault();
    var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(id==='top')window.scrollTo({top:0,behavior:calm?'instant':'smooth'});else t.scrollIntoView({behavior:calm?'instant':'smooth',block:'start'});
    if(id!=='top'){t.setAttribute('tabindex','-1');t.focus({preventScroll:true})}});

  /* Phone menu */
  var btn=document.getElementById('menu-btn'),nav=document.getElementById('nav');
  function menu(open){nav.classList.toggle('is-open',open);btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'Close':'Menu';if(open)rebuild()}
  btn.addEventListener('click',function(){menu(!nav.classList.contains('is-open'))});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('is-open')){menu(false);btn.focus()}});

  /* Scroll work, matched to the Captain Advisory site: one handler, throttled to animation frames */
  var rm=matchMedia('(prefers-reduced-motion: reduce)'),hdr=document.getElementById('hdr'),d=document;
  var links={};d.querySelectorAll('.nav a.nav-link').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
  var ids=Object.keys(links);
  /* current section: the one crossing a line 35% down the screen */
  function spy(){var y=window.innerHeight*.35,cur=null;ids.forEach(function(id){var el=d.getElementById(id);if(!el)return;var r=el.getBoundingClientRect();if(r.top<=y&&r.bottom>y)cur=id});ids.forEach(function(id){if(id===cur)links[id].setAttribute('aria-current','true');else links[id].removeAttribute('aria-current')})}
  /* scroll-linked reveal: opacity and rise follow the scroll position; a block is fully in by the time its top is 60% up the screen, then stays in; siblings start 30px apart */
  var scrub=function(){};
  if(!rm.matches){
    var sel=['.sec-head-title > *','.sec-head-copy > *','.tile','.diff-media','.acc','.svc','.about-copy > *','.person','.contact-copy > *','#contact-form'].join(',');
    var els=[].slice.call(d.querySelectorAll(sel));
    els.forEach(function(e){e.classList.add('rv');var sib=[].slice.call(e.parentElement.children).filter(function(c){return c.matches(sel)});e._o=Math.min(Math.max(sib.indexOf(e),0),3)*30;e._p=-1});
    var live=els.slice();
    scrub=function(){if(!live.length)return;var vh=window.innerHeight,start=vh*.96,len=vh*.32,end=window.scrollY+vh>=d.documentElement.scrollHeight-4;
      var ps=live.map(function(e){return end?1:Math.min(Math.max((start-e._o-e.getBoundingClientRect().top)/len,0),1)});
      live.forEach(function(e,k){if(e._done)return;var p=Math.round(ps[k]*500)/500;if(p===e._p)return;e._p=p;var q=1-(1-p)*(1-p);
        if(p>=1||q>.99){e.style.opacity='1';e.style.transform='none';e._done=true;return}
        e.style.opacity=q.toFixed(3);e.style.transform='translate3d(0,'+((1-q)*32).toFixed(1)+'px,0)'});
      live=live.filter(function(e){return !e._done})};
  }
  /* image motion: the hero photo drifts slower than the page (wide screens); other images open from a slightly inset frame (rounded like the image's own corners) and drift inside it */
  var P=[].slice.call(d.querySelectorAll('[data-par]')),wideQ=matchMedia('(min-width: 960px)');
  function clearPar(f){f.style.clipPath='';if(f.dataset.par==='hero'){f.style.transform='';return}f.querySelectorAll('img').forEach(function(i){i.style.transform=''})}
  function parFx(){if(rm.matches){P.forEach(clearPar);return}var vh=window.innerHeight;
    P.forEach(function(f){var kind=f.dataset.par;if(kind==='hero'&&!wideQ.matches){clearPar(f);return}
      var r=f.getBoundingClientRect();if(r.bottom<-300||r.top>vh+300)return;
      var p=Math.max(-1,Math.min(1,((r.top+r.height/2)-vh/2)/(vh/2+r.height/2)));
      if(kind==='hero'){f.style.transform='translate3d(0,'+(Math.max(0,-p)*44).toFixed(1)+'px,0) scale(1.06)';return}
      var amt=Math.min(40,r.height*.045),tf='translate3d(0,'+(p*amt).toFixed(1)+'px,0) scale(1.1)';
      f.querySelectorAll('img').forEach(function(i){i.style.transform=tf});
      if(kind==='clip'){var c=Math.max(0,Math.min(1,(vh-r.top)/(vh*.6))),k=Math.pow(1-c,3);var rad=getComputedStyle(f).borderTopLeftRadius||'0px';f.style.clipPath=k<.002?'':'inset('+(k*10).toFixed(2)+'% '+(k*7).toFixed(2)+'% '+(k*10).toFixed(2)+'% '+(k*7).toFixed(2)+'% round '+rad+')'}})}
  var ticking=false;
  function frame(){ticking=false;hdr.classList.toggle('scrolled',window.scrollY>8);spy();scrub();parFx()}
  function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(frame)}
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);window.addEventListener('load',onScroll);
  if(rm.addEventListener)rm.addEventListener('change',onScroll);
  frame();

  /* Captain Difference accordion: one pillar open at a time, each with its own photo (the open pillar's photo fades in; the others are hidden from screen readers).
     On desktop, without reduced motion, the section is scroll-stepped: the whole section (or just the list and image on short windows) holds in place and each stretch of scroll opens the next pillar; after the fourth the page moves on. Clicking a title scrolls to its step. */
  (function(){var acc=d.querySelector('[data-acc]');if(!acc)return;
    var items=[].slice.call(acc.querySelectorAll('.acc-item')),imgs=[].slice.call(d.querySelectorAll('.diff-media img[data-i]'));
    var track=d.querySelector('[data-diff-track]'),diff=track&&track.querySelector('.diff'),deskQ=matchMedia('(min-width: 1024px)');
    var cur=0,pinned=false,top=0,step=0,lock=0,tick=false;
    function setOpen(k){if(k===cur&&items[k].classList.contains('is-open'))return;cur=k;var it=items[k];
      items.forEach(function(o){var on=o===it;o.classList.toggle('is-open',on);o.querySelector('.acc-btn').setAttribute('aria-expanded',on?'true':'false')});
      imgs.forEach(function(im){var on=im.dataset.i===it.dataset.i;im.classList.toggle('is-on',on);if(on){im.removeAttribute('aria-hidden');im.loading='eager'}else im.setAttribute('aria-hidden','true')})}
    var stage=track&&track.querySelector('.diff-stage'),off=0;
    function measure(){if(!track)return;track.classList.remove('is-pinned','pin-all','pin-list');pinned=false;
      if(!deskQ.matches||rm.matches)return;
      var hh=hdr.offsetHeight,vh=window.innerHeight,H=stage.offsetHeight,h=diff.offsetHeight,room=vh-hh-48,box;
      if(H<=room){track.classList.add('pin-all');box=H;off=0}           /* title, intro, list and image all hold */
      else if(h<=room){track.classList.add('pin-list');box=h;off=diff.offsetTop-stage.offsetTop}   /* only the list and image hold */
      else return;
      top=Math.round(Math.max(hh+24,(vh-box)/2+hh/2));step=Math.round(vh*.45);
      track.style.setProperty('--diff-h',H+'px');track.style.setProperty('--diff-top',top+'px');track.style.setProperty('--diff-step',step+'px');
      track.classList.add('is-pinned');pinned=true;update()}
    function update(){tick=false;if(!pinned||Date.now()<lock)return;var p=(top-track.getBoundingClientRect().top-off)/step;setOpen(Math.min(items.length-1,Math.max(0,Math.floor(p))))}
    items.forEach(function(it,k){it.querySelector('.acc-btn').addEventListener('click',function(){if(it.classList.contains('is-open'))return;setOpen(k);
      if(pinned){lock=Date.now()+1000;var y=window.scrollY+track.getBoundingClientRect().top+off-top+k*step+Math.round(step*.5);window.scrollTo({top:y,behavior:'smooth'})}})});
    window.addEventListener('scroll',function(){if(pinned&&!tick){tick=true;requestAnimationFrame(update)}},{passive:true});
    var rz;window.addEventListener('resize',function(){later()});
    if(deskQ.addEventListener)deskQ.addEventListener('change',measure);if(rm.addEventListener)rm.addEventListener('change',measure);
    /* measure once the closed descriptions have finished collapsing and the fonts are in; again if the section's height changes noticeably */
    var lastH=0;function later(){clearTimeout(rz);rz=setTimeout(function(){lastH=diff?diff.offsetHeight:0;measure()},350)}
    later();window.addEventListener('load',later);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);
    if(window.ResizeObserver&&diff)new ResizeObserver(function(){if(Math.abs(diff.offsetHeight-lastH)>80)later()}).observe(diff);
  })();

  /* Contact form: per-field errors, summary, live clearing. Nothing is sent: the prototype has no backend. */
  var form=document.getElementById('contact-form'),sum=document.getElementById('form-summary'),done=document.getElementById('form-done');
  var rules=[['f-first','Enter your first name.',function(el){return el.value.trim()!==''}],['f-last','Enter your last name.',function(el){return el.value.trim()!==''}],['f-email','Enter a full email address, like name@company.ca.',function(el){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())}],['f-consent','Tick this box so we can reply to your inquiry.',function(el){return el.checked}]];
  function show(id,msg){var el=document.getElementById(id),m=document.getElementById(id+'-msg'),box=el.closest('.field,.check');if(msg){m.textContent=msg;m.hidden=false;box.setAttribute('data-invalid','');el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',id+'-msg')}else{m.hidden=true;box.removeAttribute('data-invalid');el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby')}}
  rules.forEach(function(r){var el=document.getElementById(r[0]);el.addEventListener(el.type==='checkbox'?'change':'input',function(){if(el.hasAttribute('aria-invalid')&&r[2](el))show(r[0],'')})});
  form.addEventListener('submit',function(e){
    e.preventDefault();done.hidden=true;
    var bad=rules.filter(function(r){var ok=r[2](document.getElementById(r[0]));show(r[0],ok?'':r[1]);return !ok});
    if(bad.length){sum.textContent=bad.length===1?'One field needs attention before you can send this.':bad.length+' fields need attention before you can send this.';sum.hidden=false;document.getElementById(bad[0][0]).focus();return}
    sum.hidden=true;
    done.textContent='Thank you. This prototype is not connected to an inbox yet, so your message was not sent. To reach Captain now, call 416.848.2000 or email info@captainrealestate.ca.';
    done.hidden=false;form.reset();
  });
})();
