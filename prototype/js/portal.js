/* Captain V3 Broker Portal, Option A (one central login, then every project's resources). Design direction only: nothing is checked, sent or stored
   beyond this browser tab. Views: #sign-in (default) and #dashboard. Signing in with any email and password opens the sample account. */
(function(){
  var d=document,P=window.CRE_PROJECTS,S=window.CRE_STATUS;
  var vIn=d.getElementById('view-signin'),vDash=d.getElementById('view-dash'),list=d.getElementById('res-list'),toast=d.getElementById('toast');
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var DOC='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-download"/></svg>';
  /* Which resources each status shows (sample set) */
  var FILES={now:['Pricing and Availability','Floorplans','Feature Sheet','Brochure','Renderings','Incentives'],soon:['Brochure','Renderings','Launch Details'],past:['Renderings','Closing Notes']};

  function show(view){
    var dash=view==='dashboard';
    /* Signed in: project pages open their documents too, and the header shows Log Out (js/broker.js; prototype: this tab only) */
    if(dash&&!CREBroker.on())CREBroker.set(true);
    vIn.hidden=dash;vDash.hidden=!dash;
    d.title=(dash?'Your Projects':'Log In')+' · Broker Portal · Captain Real Estate';
    window.scrollTo({top:0,behavior:'instant'});
    if(dash)draw(cur);
    if(window.CRE){CRE.reveal();CRE.rebuild()}
  }
  /* A signed-in broker who opens the portal goes straight to the dashboard */
  function route(){show(location.hash==='#dashboard'||(location.hash!=='#sign-in'&&CREBroker.on())?'dashboard':'sign-in')}

  /* Sign-in */
  var form=d.getElementById('signin-form'),sum=d.getElementById('signin-summary'),pass=d.getElementById('b-pass'),tog=d.getElementById('pw-toggle');
  tog.addEventListener('click',function(){var on=pass.type==='password';pass.type=on?'text':'password';tog.textContent=on?'Hide':'Show';tog.setAttribute('aria-pressed',String(on))});
  d.getElementById('forgot').addEventListener('click',function(){d.getElementById('forgot-note').hidden=false});
  form.addEventListener('submit',function(e){e.preventDefault();
    var ok=CRE.check([['b-email','Enter the email address you use for the portal.',CRE.email],['b-pass','Enter your password.',CRE.filled]],sum);
    if(!ok)return;
    CREBroker.set(true,d.getElementById('b-email').value.trim());
    pass.value='';pass.type='password';tog.textContent='Show';tog.setAttribute('aria-pressed','false');
    location.hash='dashboard'});

  /* Signed-in view */
  var cur='all';
  function draw(f){
    var items=P.filter(function(p){return f==='all'||p.status===f});
    list.innerHTML=items.map(function(p){var s=S[p.status];
      return '<article class="res" data-rv><div class="res-pic"><img src="img/p/'+p.img+'-800.webp" width="800" height="534" loading="lazy" alt="'+esc(p.name+', '+p.city+': '+p.alt)+'"></div>'+
        '<div class="res-body"><div class="res-top"><h2 class="serif">'+esc(p.name)+'</h2><span class="tag '+s.cls+'">'+s.label+'</span></div>'+
        '<span class="meta">'+esc(p.city+' · '+p.builder)+'</span>'+
        '<ul class="files" aria-label="'+esc(p.name)+' resources">'+FILES[p.status].map(function(n){return '<li><button type="button" data-file="'+esc(p.name+' · '+n)+'">'+DOC+'<span>'+n+'</span></button></li>'}).join('')+'</ul>'+
        '<a class="tile-link" href="project.html#'+p.id+'">View Project Page</a></div></article>'}).join('');
    if(window.CRE)CRE.reveal();
  }
  d.querySelector('.filters').addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;cur=b.getAttribute('data-f');
    [].forEach.call(d.querySelectorAll('[data-f]'),function(x){x.setAttribute('aria-pressed',String(x===b))});draw(cur)});
  var tt=0;
  list.addEventListener('click',function(e){var b=e.target.closest('[data-file]');if(!b)return;
    toast.textContent='Sample file: '+b.getAttribute('data-file')+'. Downloads are not connected in this prototype.';toast.hidden=false;clearTimeout(tt);tt=setTimeout(function(){toast.hidden=true},3200)});
  d.getElementById('sign-out').addEventListener('click',function(){CREBroker.set(false);location.hash='sign-in'});
  /* Log Out in the header while on the dashboard */
  d.addEventListener('cre:broker',function(e){if(!e.detail.on&&!vDash.hidden)location.hash='sign-in'});
  /* Keep "Your Projects" marked as the current page in the account menu */
  window.addEventListener('hashchange',function(){var a=d.querySelector('.acct-item[href="portal.html#dashboard"]');if(!a)return;if(location.hash==='#sign-in')a.removeAttribute('aria-current');else a.setAttribute('aria-current','page')});
  /* Prototype: open the sample account without credentials */
  d.getElementById('demo-signin').addEventListener('click',function(){sum.hidden=true;CREBroker.set(true);location.hash='dashboard'});
  d.getElementById('updates').innerHTML=[
    ['New floorplans posted','Belmont'],['Launch details coming soon','Spring Valley Estates'],['Updated pricing and availability','Urban Green'],['Broker incentive extended','Greystone Village']
  ].map(function(u){return '<li><b>'+esc(u[0])+'</b><span>'+esc(u[1])+'</span></li>'}).join('');

  window.addEventListener('hashchange',route);
  route();
})();
