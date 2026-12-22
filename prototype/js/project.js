/* Captain V3 project page template. The address names the project (project.html#belmont); the page is drawn from js/projects.js.
   One template for every development: hero rendering with status, name, location and builder; facts (with starting price); overview;
   project assets (documents); gallery; (public files download; registered files unlock after registering); registration (Now Selling and Coming Soon) or a closed note (Past);
   more projects. Captain's role was removed from the page (Greg, 21 Dec: case-study content). Overview copy is generic by home type until real content arrives (no on-page sample labels, Ankur 21 Dec). */
(function(){
  var d=document,P=window.CRE_PROJECTS,S=window.CRE_STATUS,T=window.CRE_TYPE,G=window.CRE_GALLERY;
  var root=d.getElementById('p-root'),crumb=d.getElementById('crumb-name');
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function pic(name,sizes,alt,eager){return '<img src="img/p/'+name+'-1400.webp" srcset="img/p/'+name+'-800.webp 800w,img/p/'+name+'-1400.webp 1400w" sizes="'+sizes+'" width="1400" height="934"'+(eager?'':' loading="lazy"')+' alt="'+esc(alt)+'">'}
  function tag(p){var s=S[p.status];return '<span class="tag '+s.cls+'">'+s.label+'</span>'}
  var I_FILE='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-description"/></svg>',
      I_DOWN='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-download"/></svg>',
      I_LOCK='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-lock"/></svg>';
  /* Documents are for registered visitors and signed-in brokers only (Ankur, 21 Dec). Locked: the list sits under a progressive blur
     with "Register or Log In". Open after the registration form is sent (this project) or after Broker Portal sign-in (every project).
     Prototype: both last for this browser tab only. */
  function isOpen(p){try{return sessionStorage.getItem('cre3-unlock-'+p.id)==='1'||sessionStorage.getItem('cre3-broker')==='1'}catch(x){return false}}
  function docsCopy(p){if(isOpen(p))return 'Download the files for '+esc(p.name)+'.';
    return p.status==='past'?'Log in to the Broker Portal, or contact Captain, to download the files for '+esc(p.name)+'.':'Register your interest below or log in to the Broker Portal to download the brochure, floorplans and other files for '+esc(p.name)+'.'}
  function docsPanel(p){var un=isOpen(p),files=CRE_docsFor(p),total=files.length;if(!un)files=files.slice(0,5);
    var rows=files.map(function(f){var full=p.name+' '+f.name;
      return '<li><button class="doc" type="button" data-doc="'+esc(full)+'" aria-label="Download '+esc(full)+', PDF"><span class="doc-ico">'+I_FILE+'</span><span class="doc-text"><span class="doc-name">'+esc(f.name)+'</span><span class="doc-meta">PDF</span></span><span class="doc-act">'+I_DOWN+'<span data-text="Download">Download</span></span></button></li>'}).join('');
    /* Total count on the right of the title (Ankur, 21 Dec): every file for the project, also while locked */
    var head='<div class="docs-head"><h3 class="docs-title">Project Assets</h3><span class="docs-count" aria-label="'+total+' documents">'+total+' '+(total===1?'Document':'Documents')+'</span></div>';
    if(un)return head+'<div class="docs-body"><ul class="docs" id="docs">'+rows+'</ul></div>';
    /* Two clear actions (Ankur, 21 Dec): Register (primary, white) or Log In (outline); Past projects: Contact Us or Log In */
    var reg=p.status==='past'?'<a class="btn btn--primary btn--sm" href="index.html#contact">Contact Us</a>':'<button class="btn btn--primary btn--sm" type="button" data-access="reg" aria-haspopup="dialog">Register</button>';
    return head+'<div class="docs-body"><ul class="docs" id="docs" inert aria-hidden="true">'+rows+'</ul>'+
      '<div class="docs-gate"><div class="docs-blur" aria-hidden="true"><span></span><span></span><span></span></div>'+
      '<div class="docs-cta"><span class="docs-cta-ico">'+I_LOCK+'</span><p class="docs-cta-note">'+(p.status==='past'?'Log in for these files, or contact us for a copy.':'Files open after you register or log in.')+'</p>'+
      '<div class="docs-cta-row">'+reg+'<span class="docs-or">or</span><button class="btn btn--secondary btn--sm" type="button" data-access="log" aria-haspopup="dialog">Log In</button></div></div></div></div>'}
  function drawDocs(p){var panel=d.getElementById('docs-panel');if(!panel)return;var un=isOpen(p);
    panel.classList.toggle('is-locked',!un);panel.innerHTML=docsPanel(p);
    var c=d.getElementById('doc-copy');if(c)c.innerHTML=docsCopy(p);fitDocs()}

  var OVERVIEW=window.CRE_OVERVIEW;
  /* Hero layout for review (Ankur, 21 Dec): V1 image across the top with the details below (current);
     V2 image 70% with a details panel 30% on the right; V3 the same panel beside an image carousel. Choice kept in this browser. */
  var HV=(function(){try{return localStorage.getItem('cre3-phero')||'1'}catch(x){return '1'}})();
  var I_PREV='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-chevron_left"/></svg>',
      I_NEXT='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-chevron_right"/></svg>';
  function price(p){return p.status==='past'?'Sold Out':p.price?esc(p.price):'To Be Announced'}
  function heroHTML(p,gal){var type=T[p.type];
    if(HV==='1')return '<section class="wrap p-hero" aria-labelledby="p-h">'+
      '<div class="p-media" data-rv>'+tag(p)+pic(p.img,'(max-width:1360px) 92vw,1360px',p.name+', '+p.city+': '+p.alt,true)+'</div>'+
      '<div class="p-head"><div data-rv><h1 class="serif" id="p-h">'+esc(p.name)+'</h1><p class="p-meta">'+esc(p.city)+', Ontario · '+esc(p.builder)+'</p></div>'+
      '<dl class="facts" data-rv><div><dt>Location</dt><dd>'+esc(p.city)+', Ontario</dd></div><div><dt>Builder</dt><dd>'+esc(p.builder)+'</dd></div>'+
      '<div><dt>Status</dt><dd>'+S[p.status].label+'</dd></div><div><dt>Home Type</dt><dd>'+type+'</dd></div>'+
      '<div class="fact-price"><dt>Starting Price</dt><dd>'+price(p)+'</dd></div></dl></div></section>';
    var media;
    if(HV==='3'){media='<div class="p-carousel" data-rv role="region" aria-roledescription="carousel" aria-label="'+esc(p.name)+' images" tabindex="0">'+
        gal.map(function(g,k){var src=P.filter(function(x){return x.img===g})[0];return '<div class="p-slide'+(k?'':' is-on')+'" role="group" aria-roledescription="slide" aria-label="'+(k+1)+' of '+gal.length+'"'+(k?' aria-hidden="true"':'')+'>'+pic(g,'(max-width:1023px) 92vw,66vw',k?(src?src.alt:type):p.name+', '+p.city+': '+p.alt,!k)+'</div>'}).join('')+
        '<div class="p-car-ctrl"><button class="p-car-btn" type="button" data-car="-1" aria-label="Previous image">'+I_PREV+'</button>'+
        '<span class="p-car-count" aria-live="polite"><span data-car-n>1</span> / '+gal.length+'</span>'+
        '<button class="p-car-btn" type="button" data-car="1" aria-label="Next image">'+I_NEXT+'</button></div>'+
        '<div class="p-car-dots">'+gal.map(function(g,k){return '<button type="button" data-car-to="'+k+'" aria-label="Show image '+(k+1)+'"'+(k?'':' aria-current="true"')+'></button>'}).join('')+'</div></div>'}
    else media='<div class="p-media" data-rv>'+pic(p.img,'(max-width:1023px) 92vw,66vw',p.name+', '+p.city+': '+p.alt,true)+'</div>';
    var cta=p.status==='past'?'<a class="btn btn--secondary" href="index.html#projects">Explore Current Projects</a>':'<button class="metal-btn" type="button" data-access="reg" aria-haspopup="dialog"><span class="mb-label">Register For Project Details</span></button>';
    return '<section class="wrap p-hero p-hero--side p-hero--v'+HV+'" aria-labelledby="p-h">'+media+
      '<aside class="p-info" data-rv>'+tag(p)+'<div><h1 class="serif" id="p-h">'+esc(p.name)+'</h1><p class="p-meta">'+esc(p.city)+', Ontario</p></div>'+
      '<dl class="p-facts"><div class="p-fact-price"><dt>Starting Price</dt><dd>'+price(p)+'</dd></div><div><dt>Status</dt><dd>'+S[p.status].label+'</dd></div>'+
      '<div><dt>Builder</dt><dd>'+esc(p.builder)+'</dd></div><div><dt>Home Type</dt><dd>'+type+'</dd></div></dl>'+
      '<div class="p-info-cta">'+cta+'</div></aside></section>'}
  function wireCarousel(){var c=root.querySelector('.p-carousel');if(!c)return;var sl=c.querySelectorAll('.p-slide'),dots=c.querySelectorAll('[data-car-to]'),n=c.querySelector('[data-car-n]'),i=0,x0=null;
    function go(k){i=(k+sl.length)%sl.length;[].forEach.call(sl,function(s,j){s.classList.toggle('is-on',j===i);s.setAttribute('aria-hidden',String(j!==i))});
      [].forEach.call(dots,function(b,j){if(j===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});n.textContent=i+1}
    c.addEventListener('click',function(e){var b=e.target.closest('[data-car]');if(b)go(i+(+b.getAttribute('data-car')));var t=e.target.closest('[data-car-to]');if(t)go(+t.getAttribute('data-car-to'))});
    c.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();go(i-1)}if(e.key==='ArrowRight'){e.preventDefault();go(i+1)}});
    c.addEventListener('pointerdown',function(e){x0=e.clientX});c.addEventListener('pointerup',function(e){if(x0!==null&&Math.abs(e.clientX-x0)>40)go(i+(e.clientX<x0?1:-1));x0=null})}
  /* Hero switch in the breadcrumb bar */
  (function(){var g=d.querySelector('.hero-opt');if(!g)return;
    function mark(){[].forEach.call(g.querySelectorAll('[data-phero]'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-phero')===HV))})}
    mark();g.addEventListener('click',function(e){var b=e.target.closest('[data-phero]');if(!b)return;HV=b.getAttribute('data-phero');try{localStorage.setItem('cre3-phero',HV)}catch(x){}mark();
      var y=window.scrollY;render();window.scrollTo({top:y,behavior:'instant'})})})();
  /* More than five documents: cap the list at five rows and half of the sixth; it scrolls with the native scrollbar */
  function fitDocs(){var ul=d.getElementById('docs');if(!ul||ul.hasAttribute('inert'))return;var li=ul.children;
    ul.style.maxHeight='';if(li.length<=5){ul.classList.remove('is-scroll');ul.removeAttribute('tabindex');ul.removeAttribute('aria-label');return}
    ul.classList.add('is-scroll');ul.tabIndex=0;ul.setAttribute('aria-label','Project documents, '+li.length+' files. Scroll for more.');
    ul.style.maxHeight=Math.round(li[5].offsetTop+li[5].offsetHeight*0.5)+'px'}
  window.addEventListener('resize',fitDocs);

  function render(){
    var id=(location.hash||'').slice(1),p=P.filter(function(x){return x.id===id})[0]||P[0],i=P.indexOf(p);
    var type=T[p.type],open=p.status!=='past';
    d.title=p.name+' · Captain Real Estate';crumb.textContent=p.name;
    var gal=[p.img].concat(G[p.type].filter(function(g){return g!==p.img})).slice(0,3);
    var more=[1,2,3].map(function(k){return P[(i+k)%P.length]});
    var h='';
    /* Hero (V1 / V2 / V3, see heroHTML) */
    h+=heroHTML(p,gal);
    /* Overview */
    h+='<section class="sec" aria-labelledby="ov-h"><div class="wrap p-split"><div class="sec-head-title" data-rv><span class="label">Overview</span><h2 class="serif" id="ov-h">About '+esc(p.name)+'</h2></div>'+
      '<div class="p-copy" data-rv>'+OVERVIEW[p.type].map(function(t){return '<p>'+t+'</p>'}).join('')+'</div></div></section>';
    /* Documents */
    var docs=CRE_docsFor(p);
    if(docs.length)h+='<section class="sec" id="documents" aria-labelledby="doc-h"><div class="wrap p-split"><div class="sec-head-title doc-head" data-rv><span class="label">Documents</span><h2 class="serif" id="doc-h">Project Documents</h2>'+
      '<p id="doc-copy">'+docsCopy(p)+'</p>'+
      '</div><div class="docs-panel'+(isOpen(p)?'':' is-locked')+'" id="docs-panel" data-rv>'+docsPanel(p)+'</div></div></section>';
    /* Gallery */
    h+='<section class="sec" aria-labelledby="gal-h"><div class="wrap"><div class="sec-head" data-rv><span class="label">Gallery</span><h2 class="serif" id="gal-h">'+esc(p.name)+' Gallery</h2></div>'+
      '<div class="gallery">'+gal.map(function(g,k){var src=P.filter(function(x){return x.img===g})[0];return '<figure data-rv>'+pic(g,k?'(max-width:600px) 92vw,(max-width:1000px) 46vw,30vw':'(max-width:600px) 92vw,60vw',src?src.alt:type)+'</figure>'}).join('')+'</div></div></section>';
    /* Register or closed */
    if(open){
      var soon=p.status==='soon';
      h+='<section class="sec" id="register" aria-labelledby="reg-h"><div class="wrap reg">'+
        '<div class="reg-copy" data-rv><span class="label">'+(soon?'Coming Soon':'Now Selling')+'</span><h2 class="serif" id="reg-h">Register For Project Details</h2>'+
        '<p>Whether you\'re a broker seeking project information or a purchaser exploring your next home, register below and our team will connect with you to help you take the next step.</p>'+
        '<ul class="contact-list reg-contact">'+
        '<li class="ci"><svg class="ico ico--phone" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-call"/></svg><span class="label">Phone</span><a href="tel:+14168482000">416.848.2000</a></li>'+
        '<li class="ci"><svg class="ico ico--mail" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-mail"/></svg><span class="label">Email</span><a href="mailto:info@captainrealestate.ca">info@captainrealestate.ca</a></li></ul></div>'+
        '<form class="form" id="reg-form" novalidate data-rv>'+
        '<div class="form-summary" id="reg-summary" role="alert" hidden></div>'+
        '<div class="form-row"><div class="field"><label for="r-first">First Name *</label><input id="r-first" name="first" type="text" autocomplete="given-name" required><span class="msg" id="r-first-msg" hidden></span></div>'+
        '<div class="field"><label for="r-last">Last Name *</label><input id="r-last" name="last" type="text" autocomplete="family-name" required><span class="msg" id="r-last-msg" hidden></span></div></div>'+
        '<div class="form-row"><div class="field"><label for="r-email">Email *</label><input id="r-email" name="email" type="email" autocomplete="email" required><span class="msg" id="r-email-msg" hidden></span></div>'+
        '<div class="field"><label for="r-phone">Phone</label><input id="r-phone" name="phone" type="tel" autocomplete="tel"></div></div>'+
        '<fieldset class="field reg-who" id="r-who"><legend>Which Best Describes You? *</legend>'+
        '<div class="opt"><input id="r-who-broker" name="who" type="radio" value="broker" required><label for="r-who-broker">I am a broker seeking portal access</label></div>'+
        '<div class="opt"><input id="r-who-buyer" name="who" type="radio" value="buyer"><label for="r-who-buyer">I am a buyer looking for project information</label></div>'+
        '<span class="msg" id="r-who-broker-msg" hidden></span></fieldset>'+
        '<div class="check"><input id="r-consent" name="consent" type="checkbox" required><label for="r-consent">I agree to the <a href="privacy.html">Privacy Policy</a> and consent to being contacted about my inquiry as well as future Captain Real Estate news and projects knowing I may unsubscribe at any time. *</label><span class="msg" id="r-consent-msg" hidden></span></div>'+
        '<div class="form-actions"><button class="metal-btn metal-btn--lg" type="submit"><span class="mb-label">'+(soon?'Register for Updates':'Register Now')+'</span></button></div>'+
        '<div class="form-done" id="reg-done" role="status" hidden></div></form></div></section>';
    }else{
      h+='<section class="sec" aria-labelledby="reg-h"><div class="wrap"><div class="panel closed" data-rv><span class="label">Past Project</span><h2 class="serif" id="reg-h">Registration Is Closed.</h2>'+
        '<p>'+esc(p.name)+' is one of Captain\'s past projects. Explore the communities selling now, or contact us about upcoming releases.</p>'+
        '<a class="btn btn--secondary" href="index.html#projects">Explore Current Projects</a></div></div></section>';
    }
    /* More projects */
    h+='<section class="sec p-more" aria-labelledby="more-h"><div class="wrap"><div class="sec-head" data-rv><span class="label">More Projects</span><h2 class="serif" id="more-h">Explore Other Communities</h2></div>'+
      '<div class="tiles">'+more.map(function(m){return '<a class="tile" href="project.html#'+m.id+'" data-route data-rv aria-label="'+esc(m.name+', '+m.city+'. '+m.builder+'. '+S[m.status].label+'. View project')+'">'+
        pic(m.img,'(max-width:600px) 92vw,(max-width:1000px) 46vw,30vw',m.name+', '+m.city+': '+m.alt)+
        '<span class="tile-top">'+tag(m)+'</span><span class="tile-body"><span class="serif tile-name">'+esc(m.name)+'</span><span class="tile-meta">'+esc(m.city+' · '+m.builder)+'</span><span class="tile-link">View Project</span></span></a>'}).join('')+'</div></div></section>';
    root.innerHTML=h;
    wireForm(p);fitDocs();wireCarousel();
    if(window.CRE){CRE.reveal();CRE.rebuild()}
  }

  function wireForm(p){
    var form=d.getElementById('reg-form');if(!form)return;
    var sum=d.getElementById('reg-summary'),done=d.getElementById('reg-done');
    var rules=[['r-first','Enter your first name.',CRE.filled],['r-last','Enter your last name.',CRE.filled],['r-email','Enter a full email address, like name@company.ca.',CRE.email],
      ['r-who-broker','Choose whether you are a broker or a buyer.',function(){return !!form.querySelector('input[name=who]:checked')}],['r-consent','Tick this box so the sales team can reply.',function(el){return el.checked}]];
    /* The question is one radio group: picking either answer clears its message */
    var who=d.getElementById('r-who');who.addEventListener('change',function(){var m=d.getElementById('r-who-broker-msg'),r=d.getElementById('r-who-broker');
      if(!who.hasAttribute('data-invalid'))return;m.hidden=true;who.removeAttribute('data-invalid');r.removeAttribute('aria-invalid');r.removeAttribute('aria-describedby')});
    form.addEventListener('submit',function(e){e.preventDefault();done.hidden=true;if(!CRE.check(rules,sum))return;
      var had=!isOpen(p);
      try{sessionStorage.setItem('cre3-unlock-'+p.id,'1')}catch(x){}
      drawDocs(p);
      done.textContent='Thank you. This prototype is not connected yet, so your registration for '+p.name+' was not sent. To reach Captain now, call 416.848.2000 or email info@captainrealestate.ca.'+(had?' To show the flow, the project documents above are now unlocked.':'');
      done.hidden=false;form.reset()});
  }

  /* Unlocked files: downloads are not connected in this prototype */
  var toast=d.getElementById('toast'),tt=0;
  root.addEventListener('click',function(e){var b=e.target.closest('[data-doc]');if(!b||!toast)return;
    toast.textContent='Sample file: '+b.getAttribute('data-doc')+'. Downloads are not connected in this prototype.';toast.hidden=false;clearTimeout(tt);tt=setTimeout(function(){toast.hidden=true},3200)});

  /* Access dialog (Ankur, 21 Dec): "Register" or "Login" on the locked documents opens a pop-up with two tabs.
     Register: the project registration (same fields and question as the page form). Log In: Broker Portal sign-in.
     Either one opens the documents in place. Past projects show Log In only (their registration is closed). Prototype: nothing is sent. */
  var I_X='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-close"/></svg>';
  var dlg=null,dlgP=null,opener=null;
  function buildDialog(){
    dlg=d.createElement('dialog');dlg.className='modal';dlg.id='access';dlg.setAttribute('aria-labelledby','acc-h');dlg.setAttribute('aria-describedby','acc-sub');
    dlg.innerHTML='<div class="modal-head"><h2 class="serif" id="acc-h">Access Project Documents</h2><button class="modal-x" type="button" data-close aria-label="Close">'+I_X+'</button></div>'+
      '<p class="modal-sub" id="acc-sub"></p>'+
      '<div class="tabs" role="tablist" aria-label="Register or log in"><button class="tab" type="button" role="tab" id="t-reg" aria-controls="p-reg">Register</button><button class="tab" type="button" role="tab" id="t-log" aria-controls="p-log">Log In</button></div>'+
      '<div class="tab-panel" role="tabpanel" id="p-reg" aria-labelledby="t-reg"><form class="modal-form" id="m-reg" novalidate>'+
        '<div class="form-summary" id="m-reg-sum" role="alert" hidden></div>'+
        '<div class="form-row"><div class="field"><label for="m-first">First Name *</label><input id="m-first" type="text" autocomplete="given-name" required><span class="msg" id="m-first-msg" hidden></span></div>'+
        '<div class="field"><label for="m-last">Last Name *</label><input id="m-last" type="text" autocomplete="family-name" required><span class="msg" id="m-last-msg" hidden></span></div></div>'+
        '<div class="form-row"><div class="field"><label for="m-email">Email *</label><input id="m-email" type="email" autocomplete="email" required><span class="msg" id="m-email-msg" hidden></span></div>'+
        '<div class="field"><label for="m-phone">Phone</label><input id="m-phone" type="tel" autocomplete="tel"></div></div>'+
        '<fieldset class="field reg-who" id="m-who"><legend>Which Best Describes You? *</legend>'+
          '<div class="opt"><input id="m-who-broker" name="m-who" type="radio" value="broker" required><label for="m-who-broker">I am a broker seeking portal access</label></div>'+
          '<div class="opt"><input id="m-who-buyer" name="m-who" type="radio" value="buyer"><label for="m-who-buyer">I am a buyer looking for project information</label></div>'+
          '<span class="msg" id="m-who-broker-msg" hidden></span></fieldset>'+
        '<div class="check"><input id="m-consent" type="checkbox" required><label for="m-consent">I agree to the <a href="privacy.html">Privacy Policy</a> and consent to being contacted about my inquiry as well as future Captain Real Estate news and projects knowing I may unsubscribe at any time. *</label><span class="msg" id="m-consent-msg" hidden></span></div>'+
        '<button class="btn btn--primary" type="submit">Register and Open Documents</button></form></div>'+
      '<div class="tab-panel" role="tabpanel" id="p-log" aria-labelledby="t-log" hidden><form class="modal-form" id="m-log" novalidate>'+
        '<div class="form-summary" id="m-log-sum" role="alert" hidden></div>'+
        '<div class="field"><label for="m-bemail">Email</label><input id="m-bemail" type="email" autocomplete="username" required><span class="msg" id="m-bemail-msg" hidden></span></div>'+
        '<div class="field"><label for="m-bpass">Password</label><div class="pw"><input id="m-bpass" type="password" autocomplete="current-password" required><button type="button" id="m-pw" aria-controls="m-bpass" aria-pressed="false">Show</button></div><span class="msg" id="m-bpass-msg" hidden></span></div>'+
        '<div class="auth-row"><span></span><button class="link-btn" type="button" id="m-forgot">Forgot Password?</button></div>'+
        '<div class="note" id="m-forgot-note" role="status" hidden>Password reset is not connected in this prototype. Brokers would receive a reset link by email.</div>'+
        '<button class="btn btn--primary" type="submit">Log In</button>'+
        /* PROTOTYPE ONLY: sample sign-in for reviewing the mockup. Remove in production. */
        '<button class="btn btn--secondary btn--proto" type="button" id="m-demo" data-prototype-only>Sample Broker · Prototype Only</button>'+
        '<div class="auth-foot" id="m-log-foot"><span>New to the portal? <button class="link-btn" type="button" data-tab="reg">Register for this project</button> and choose the broker option.</span></div></form></div>';
    d.body.appendChild(dlg);
    function tab(which,focus){var reg=which==='reg';
      ['reg','log'].forEach(function(k){var t=d.getElementById('t-'+k),on=(k==='reg')===reg;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;d.getElementById('p-'+k).hidden=!on});
      if(focus)d.getElementById(reg?'m-first':'m-bemail').focus()}
    dlg._tab=tab;
    d.getElementById('t-reg').addEventListener('click',function(){tab('reg')});
    d.getElementById('t-log').addEventListener('click',function(){tab('log')});
    dlg.querySelector('[role=tablist]').addEventListener('keydown',function(e){if(!/Arrow(Left|Right)|Home|End/.test(e.key))return;e.preventDefault();
      if(d.getElementById('t-reg').hidden)return;var next=d.activeElement.id==='t-reg'?'log':'reg';tab(next);d.getElementById('t-'+next).focus()});
    dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('[data-close]'))dlg.close();var t=e.target.closest('[data-tab]');if(t)tab(t.getAttribute('data-tab'),true)});
    dlg.addEventListener('close',function(){if(opener&&d.contains(opener))opener.focus();else{var b=d.querySelector('#docs .doc');if(b)b.focus()}});
    d.getElementById('m-pw').addEventListener('click',function(){var i=d.getElementById('m-bpass'),on=i.type==='password';i.type=on?'text':'password';this.textContent=on?'Hide':'Show';this.setAttribute('aria-pressed',String(on))});
    d.getElementById('m-forgot').addEventListener('click',function(){d.getElementById('m-forgot-note').hidden=false});
    var who=d.getElementById('m-who');who.addEventListener('change',function(){if(!who.hasAttribute('data-invalid'))return;d.getElementById('m-who-broker-msg').hidden=true;who.removeAttribute('data-invalid');var r=d.getElementById('m-who-broker');r.removeAttribute('aria-invalid');r.removeAttribute('aria-describedby')});
    d.getElementById('m-reg').addEventListener('submit',function(e){e.preventDefault();var f=this;
      if(!CRE.check([['m-first','Enter your first name.',CRE.filled],['m-last','Enter your last name.',CRE.filled],['m-email','Enter a full email address, like name@company.ca.',CRE.email],
        ['m-who-broker','Choose whether you are a broker or a buyer.',function(){return !!f.querySelector('input[name=m-who]:checked')}],['m-consent','Tick this box so the sales team can reply.',function(el){return el.checked}]],d.getElementById('m-reg-sum')))return;
      try{sessionStorage.setItem('cre3-unlock-'+dlgP.id,'1')}catch(x){}
      f.reset();opener=null;dlg.close();drawDocs(dlgP);
      say('Thank you. The documents for '+dlgP.name+' are open. This prototype is not connected, so your registration was not sent.')});
    function logIn(name){d.getElementById('m-log').reset();opener=null;dlg.close();CREBroker.set(true,name);say('Logged in to the Broker Portal (sample). The documents are open on every project page.')}
    d.getElementById('m-log').addEventListener('submit',function(e){e.preventDefault();
      if(!CRE.check([['m-bemail','Enter the email address you use for the portal.',CRE.email],['m-bpass','Enter your password.',CRE.filled]],d.getElementById('m-log-sum')))return;logIn(d.getElementById('m-bemail').value.trim())});
    d.getElementById('m-demo').addEventListener('click',function(){logIn()});
  }
  function openAccess(p,which,from){if(!dlg)buildDialog();dlgP=p;opener=from||null;var past=p.status==='past';
    d.getElementById('acc-sub').textContent=past?'Log in to the Broker Portal to download the files for '+p.name+'.':'Register for '+p.name+' or log in to the Broker Portal to download the files.';
    d.getElementById('t-reg').hidden=past;d.getElementById('m-log-foot').hidden=past;
    ['m-reg-sum','m-log-sum','m-forgot-note'].forEach(function(id){d.getElementById(id).hidden=true});
    dlg._tab(past?'log':which);dlg.showModal();d.getElementById(past||which==='log'?'m-bemail':'m-first').focus()}
  function say(t){if(!toast)return;toast.textContent=t;toast.hidden=false;clearTimeout(tt);tt=setTimeout(function(){toast.hidden=true},4200)}
  root.addEventListener('click',function(e){var b=e.target.closest('[data-access]');if(!b)return;
    var id=(location.hash||'').slice(1),p=P.filter(function(x){return x.id===id})[0]||P[0];openAccess(p,b.getAttribute('data-access'),b)});

  /* Broker logs in or out in another view (header Log Out): lock or open the documents again */
  d.addEventListener('cre:broker',function(){var id=(location.hash||'').slice(1),p=P.filter(function(x){return x.id===id})[0]||P[0];drawDocs(p)});
  render();
  /* Another project from the same page: redraw and go to the top */
  window.addEventListener('hashchange',function(){render();window.scrollTo({top:0,behavior:'instant'})});
})();
