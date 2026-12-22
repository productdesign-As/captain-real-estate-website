/* Captain V3 · Broker log-in state, shared by every page with the site header (Ankur, 21 Dec).
   Prototype: the state lives in sessionStorage for this browser tab only (cre3-broker, cre3-broker-email); nothing is checked or sent.
   The header button and the menu show the broker's name (from the email: marcus.whitfield@… → Marcus Whitfield); the prototype's
   sample broker is the fictional Marcus Whitfield, marcus.whitfield@northlinerealty.ca (Ankur, 21 Dec). The button's name has a max
   width and ends in "…" when longer; the full name is in its tooltip and accessible label.

   Header, logged out: "Broker Portal" with a lock icon, linking to the portal's Log In page.
   Header, logged in: the lock link is replaced by an account button (person icon, the broker's name, chevron). It opens a small menu:
     "Logged In As", the name and email, "Your Projects" (portal dashboard) and "Log Out". Esc, a click outside or choosing an item closes it.
   Phone and tablet menu (max-width 1023px): no dropdown; the same three lines sit in the menu as their own group.
   Logging in or out tells the page (event "cre:broker"), so project documents open or lock again without a reload. */
(function(){
  var d=document,K='cre3-broker',KE='cre3-broker-email',SAMPLE='marcus.whitfield@northlinerealty.ca';
  function get(k){try{return sessionStorage.getItem(k)}catch(x){return null}}
  function on(){return get(K)==='1'}
  function email(){var e=get(KE);return e&&e.indexOf('@')>0?e:SAMPLE}
  /* jordan.patel@… → Jordan Patel; jsmith@… → Jsmith */
  function who(){return email().split('@')[0].split(/[._-]+/).filter(Boolean).map(function(w){return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()}).join(' ')||'Broker'}
  function set(v,mail){
    try{if(v){sessionStorage.setItem(K,'1');sessionStorage.setItem(KE,mail&&mail.indexOf('@')>0?mail:SAMPLE)}else{sessionStorage.removeItem(K);sessionStorage.removeItem(KE)}}catch(x){}
    draw();d.dispatchEvent(new CustomEvent('cre:broker',{detail:{on:!!v}}))}
  function ico(n){return '<svg class="ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-'+n+'"/></svg>'}
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var acct=null;
  function close(focus){if(!acct)return;var b=acct.querySelector('.acct-btn');b.setAttribute('aria-expanded','false');acct.classList.remove('is-open');if(focus)b.focus()}
  function build(){
    acct=d.createElement('div');acct.className='acct';acct.id='acct';
    var dash=/portal\.html$/.test(location.pathname)&&location.hash!=='#sign-in';
    acct.innerHTML='<button class="acct-btn" type="button" aria-expanded="false" aria-controls="acct-menu" aria-label="Account menu, '+esc(who())+'" title="'+esc(who())+'">'+ico('person')+'<span class="acct-label">'+esc(who())+'</span>'+ico('keyboard_arrow_down')+'</button>'+
      '<div class="acct-menu" id="acct-menu"><p class="acct-who"><span class="label">Logged In As</span><span class="acct-name">'+esc(who())+'</span><span class="acct-email" title="'+esc(email())+'">'+esc(email())+'</span></p>'+
      '<a class="acct-item" href="portal.html#dashboard"'+(dash?' aria-current="page"':'')+'>'+ico('grid_view')+'<span>Your Projects</span></a>'+
      '<button class="acct-item" type="button" data-logout>'+ico('logout')+'<span>Log Out</span></button></div>';
    var btn=acct.querySelector('.acct-btn');
    btn.addEventListener('click',function(){var open=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',String(open));acct.classList.toggle('is-open',open);
      if(open){var f=acct.querySelector('.acct-item');if(f)f.focus()}});
    acct.querySelector('[data-logout]').addEventListener('click',function(){
      close(false);set(false);var a=d.querySelector('.nav .portal');if(a)a.focus();
      if(/portal\.html$/.test(location.pathname))location.hash='sign-in'});
    acct.addEventListener('keydown',function(e){if(e.key==='Escape'&&acct.classList.contains('is-open')){e.stopPropagation();close(true)}});
    return acct}
  d.addEventListener('click',function(e){if(acct&&acct.classList.contains('is-open')&&!acct.contains(e.target))close(false)});
  function draw(){
    var a=d.querySelector('.nav .portal');if(!a)return;
    if(on()){
      if(!acct||!d.contains(acct)){build();a.parentNode.insertBefore(acct,a.nextSibling)}
      acct.querySelector('.acct-name').textContent=who();var lb=acct.querySelector('.acct-label'),bt=acct.querySelector('.acct-btn');lb.textContent=who();bt.title=who();bt.setAttribute('aria-label','Account menu, '+who());var em=acct.querySelector('.acct-email');em.textContent=email();em.title=email();a.hidden=true;
    }else{a.hidden=false;if(acct){acct.remove();acct=null}}
  }
  window.CREBroker={on:on,set:set,who:who,email:email};
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',draw);else draw();
})();
