/* Captain V3 inner pages (project, portal, privacy, terms): phone menu, header shadow, links back to homepage sections, scroll reveal.
   The reveal is the homepage's scroll-linked "scrub" (matched to Captain Advisory): blocks marked .rv fade and rise with the scroll position, then stay. */
(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var rm=matchMedia('(prefers-reduced-motion: reduce)');
  window.CRE=window.CRE||{};
  CRE.rebuild=function(){var f=d.fonts&&d.fonts.ready?d.fonts.ready:Promise.resolve();f.then(function(){if(window.CaptainMetal)window.CaptainMetal.build()})};

  /* Links to a homepage section (index.html#projects) leave a one-time note so the homepage opens there; a refresh still opens at the hero */
  d.addEventListener('click',function(e){var a=e.target.closest('a[href^="index.html#"]');if(!a)return;try{sessionStorage.setItem('cre3-go',a.getAttribute('href').split('#')[1])}catch(x){}});
  /* In-page links scroll in place without changing the address */
  d.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a||a.hasAttribute('data-route'))return;var id=a.getAttribute('href').slice(1),t=id==='top'?d.body:d.getElementById(id);if(!t)return;e.preventDefault();
    if(id==='top')window.scrollTo({top:0,behavior:rm.matches?'instant':'smooth'});else{t.scrollIntoView({behavior:rm.matches?'instant':'smooth',block:'start'});t.setAttribute('tabindex','-1');t.focus({preventScroll:true})}});

  /* Phone menu */
  var btn=d.getElementById('menu-btn'),nav=d.getElementById('nav');
  function menu(open){nav.classList.toggle('is-open',open);btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'Close':'Menu';if(open)CRE.rebuild()}
  if(btn&&nav){btn.addEventListener('click',function(){menu(!nav.classList.contains('is-open'))});
    nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('is-open')){menu(false);btn.focus()}})}

  /* Scroll reveal: call CRE.reveal() after content is drawn; blocks with [data-rv] join */
  var live=[];
  CRE.reveal=function(){if(rm.matches)return;
    [].slice.call(d.querySelectorAll('[data-rv]:not(.rv)')).forEach(function(e){e.classList.add('rv');var sib=[].slice.call(e.parentElement.children).filter(function(c){return c.hasAttribute('data-rv')});e._o=Math.min(Math.max(sib.indexOf(e),0),3)*30;e._p=-1;live.push(e)});
    onScroll()};
  function scrub(){if(!live.length)return;var vh=window.innerHeight,start=vh*.96,len=vh*.32,end=window.scrollY+vh>=d.documentElement.scrollHeight-4;
    live.forEach(function(e){if(e._done)return;var p=end?1:Math.min(Math.max((start-e._o-e.getBoundingClientRect().top)/len,0),1);p=Math.round(p*500)/500;if(p===e._p)return;e._p=p;var q=1-(1-p)*(1-p);
      if(p>=1||q>.99){e.style.opacity='1';e.style.transform='none';e._done=true;return}
      e.style.opacity=q.toFixed(3);e.style.transform='translate3d(0,'+((1-q)*32).toFixed(1)+'px,0)'});
    live=live.filter(function(e){return !e._done})}
  var hdr=d.getElementById('hdr'),ticking=false;
  function frame(){ticking=false;if(hdr)hdr.classList.toggle('scrolled',window.scrollY>8);scrub()}
  function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(frame)}
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);window.addEventListener('load',onScroll);
  frame();

  /* Shared form checks for inner-page forms: rules = [[id, message, test], ...]. Returns true when every field passes. */
  CRE.check=function(rules,sum){
    function show(id,msg){var el=d.getElementById(id),m=d.getElementById(id+'-msg'),box=el.closest('.field,.check');if(msg){m.textContent=msg;m.hidden=false;box.setAttribute('data-invalid','');el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',id+'-msg')}else{m.hidden=true;box.removeAttribute('data-invalid');el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby')}}
    rules.forEach(function(r){var el=d.getElementById(r[0]);if(el._wired)return;el._wired=true;el.addEventListener(el.type==='checkbox'?'change':'input',function(){if(el.hasAttribute('aria-invalid')&&r[2](el))show(r[0],'')})});
    var bad=rules.filter(function(r){var ok=r[2](d.getElementById(r[0]));show(r[0],ok?'':r[1]);return !ok});
    if(sum){if(bad.length){sum.textContent=bad.length===1?'One field needs attention.':bad.length+' fields need attention.';sum.hidden=false}else sum.hidden=true}
    if(bad.length)d.getElementById(bad[0][0]).focus();
    return !bad.length};
  CRE.email=function(el){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())};
  CRE.filled=function(el){return el.value.trim()!==''};
})();
