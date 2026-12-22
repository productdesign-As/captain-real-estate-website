/* Captain V3 Project Admin. Design direction only: staff sign-in, project list, and one form to add or edit a project page
   (details with starting price, hero image, overview, documents, gallery, publishing). Visitors download documents only after registering
   on the project page or signing in to the Broker Portal (Ankur, 21 Dec), so there is no access setting per file.
   Nothing is checked, uploaded or stored: edits live in this browser tab and a reload resets them.
   Views by address: #sign-in (default), #list, #new, #edit/<id>. Project data comes from js/projects.js. */
(function(){
  var d=document,S=window.CRE_STATUS,T=window.CRE_TYPE,G=window.CRE_GALLERY,A=window.CRE_ACCESS;
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function slugify(s){return String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')}
  function titleCase(s){return String(s).replace(/\.[a-z0-9]+$/i,'').replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim().replace(/\b\w/g,function(c){return c.toUpperCase()})}
  var ICO={file:'description',up:'arrow_upward',down:'arrow_downward',del:'delete',add:'add',upload:'upload'};  /* names in img/icons.svg (Figma icon library) */
  function ico(n){return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="img/icons.svg#i-'+ICO[n]+'"/></svg>'}

  /* Working copy of the projects for this tab */
  var list=window.CRE_PROJECTS.map(function(p){
    var gal=[p.img].concat(G[p.type].filter(function(g){return g!==p.img})).slice(0,3);
    return {id:p.id,name:p.name,city:p.city,builder:p.builder,status:p.status,type:p.type,img:p.img,thumb:'',alt:p.alt,overview:'',
      docs:CRE_docsFor(p).map(function(f){return {name:f.name,access:f.access,file:p.id+'-'+slugify(f.name)+'.pdf',sample:true}}),
      gallery:gal.map(function(g){return {src:'img/p/'+g+'-800.webp',name:g}}),
      price:'',pub:'published',featured:true}});

  var vIn=d.getElementById('view-signin'),vList=d.getElementById('view-list'),vEdit=d.getElementById('view-edit');
  var out=d.getElementById('adm-out'),toast=d.getElementById('toast'),tt=0;
  function say(t){toast.textContent=t;toast.hidden=false;clearTimeout(tt);tt=setTimeout(function(){toast.hidden=true},3600)}
  function signedIn(){try{return sessionStorage.getItem('cre3-admin')==='1'}catch(x){return false}}
  function setSigned(v){try{v?sessionStorage.setItem('cre3-admin','1'):sessionStorage.removeItem('cre3-admin')}catch(x){}}

  /* Routing */
  function route(){
    var h=(location.hash||'').slice(1),view=h==='list'||h==='new'||h.indexOf('edit/')===0?h:'sign-in';
    if(view!=='sign-in'&&!signedIn())view='sign-in';
    vIn.hidden=view!=='sign-in';vList.hidden=view!=='list';vEdit.hidden=!(view==='new'||view.indexOf('edit/')===0);out.hidden=view==='sign-in';
    if(view==='list'){d.title='Projects · Project Admin · Captain Real Estate';drawList()}
    else if(view==='new')openEdit(null);
    else if(view.indexOf('edit/')===0){var p=find(view.slice(5));if(p)openEdit(p);else{location.hash='list';return}}
    else d.title='Log In · Project Admin · Captain Real Estate';
    window.scrollTo({top:0,behavior:'instant'});
    if(window.CRE){CRE.reveal();CRE.rebuild()}
  }
  function find(id){return list.filter(function(p){return p.id===id})[0]}

  /* Sign in */
  var sForm=d.getElementById('signin-form'),pass=d.getElementById('a-pass'),tog=d.getElementById('pw-toggle');
  tog.addEventListener('click',function(){var on=pass.type==='password';pass.type=on?'text':'password';tog.textContent=on?'Hide':'Show';tog.setAttribute('aria-pressed',String(on))});
  sForm.addEventListener('submit',function(e){e.preventDefault();
    if(!CRE.check([['a-email','Enter your Captain email address.',CRE.email],['a-pass','Enter your password.',CRE.filled]],d.getElementById('signin-summary')))return;
    pass.value='';pass.type='password';tog.textContent='Show';setSigned(true);location.hash='list'});
  out.addEventListener('click',function(){setSigned(false);location.hash='sign-in'});
  /* Prototype: open the admin as a sample staff member without credentials */
  d.getElementById('demo-signin').addEventListener('click',function(){d.getElementById('signin-summary').hidden=true;setSigned(true);location.hash='list'});

  /* Project list */
  var cur='all',flash='';
  function thumb(p){return p.thumb||'img/p/'+p.img+'-800.webp'}
  function drawList(){
    var items=list.filter(function(p){return cur==='all'||(cur==='draft'?p.pub==='draft':p.status===cur)});
    var el=d.getElementById('adm-list');
    if(!items.length){el.innerHTML='<p class="adm-empty">No projects here yet.</p>';return}
    el.innerHTML=items.map(function(p){var s=S[p.status];
      return '<article class="adm-row'+(p.id===flash?' is-new':'')+'"><div class="res-pic"><img src="'+esc(thumb(p))+'" width="800" height="534" loading="lazy" alt=""></div>'+
        '<div class="adm-row-body"><div class="res-top"><h2 class="serif">'+esc(p.name)+'</h2><span class="tag '+s.cls+'">'+s.label+'</span></div>'+
        '<span class="meta">'+esc(p.city+' · '+p.builder)+'</span>'+
        '<span class="adm-facts"><span>'+p.docs.length+' Document'+(p.docs.length===1?'':'s')+'</span><span>'+(p.pub==='draft'?'Draft':'Published')+(p.featured&&p.pub!=='draft'?' · Featured':'')+'</span></span></div>'+
        '<div class="adm-row-act"><a class="btn btn--secondary btn--sm" href="#edit/'+esc(p.id)+'" data-route aria-label="Edit '+esc(p.name)+'">Edit</a>'+
        (p.pub==='draft'||!p.live?'':'<a class="text-link" href="project.html#'+esc(p.id)+'" aria-label="View the '+esc(p.name)+' page">View Page</a>')+'</div></article>'}).join('');
    flash='';
  }
  list.forEach(function(p){p.live=true});
  d.querySelector('#view-list .filters').addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;cur=b.getAttribute('data-f');
    [].forEach.call(d.querySelectorAll('#view-list [data-f]'),function(x){x.setAttribute('aria-pressed',String(x===b))});drawList()});

  /* Add or edit */
  var main=d.getElementById('adm-main'),form=d.getElementById('edit-form'),sum=d.getElementById('edit-summary'),ed=null,orig=null,slugTouched=false;
  function blank(){return {id:'',name:'',city:'',builder:'',status:'soon',type:'town',img:'',thumb:'',alt:'',overview:'',docs:[],gallery:[],
    price:'',pub:'draft',featured:false}}
  function copy(p){return JSON.parse(JSON.stringify(p))}
  function opts(map,val){return Object.keys(map).map(function(k){var v=typeof map[k]==='string'?map[k]:map[k].label;return '<option value="'+k+'"'+(k===val?' selected':'')+'>'+esc(v)+'</option>'}).join('')}
  function field(id,label,input,hint,req){return '<div class="field"><label for="'+id+'">'+label+(req?' *':'')+'</label>'+input+(hint?'<span class="hint" id="'+id+'-hint">'+hint+'</span>':'')+'<span class="msg" id="'+id+'-msg" hidden></span></div>'}
  function inp(id,val,extra){return '<input id="'+id+'" type="text" value="'+esc(val)+'"'+(extra||'')+'>'}
  function card(id,title,intro,body){return '<section class="panel adm-card" aria-labelledby="'+id+'"><div class="adm-card-head"><h2 class="serif" id="'+id+'">'+title+'</h2>'+(intro?'<p>'+intro+'</p>':'')+'</div>'+body+'</section>'}

  function openEdit(p){
    orig=p;ed=p?copy(p):blank();slugTouched=!!p;sum.hidden=true;
    var isNew=!p;
    d.getElementById('edit-label').textContent=isNew?'Add Project':'Edit Project';
    d.getElementById('edit-h').textContent=isNew?'New Project':ed.name;
    d.getElementById('edit-crumb').textContent=isNew?'New Project':ed.name;
    d.title=(isNew?'New Project':ed.name)+' · Project Admin · Captain Real Estate';
    var h='';
    h+=card('c-basic','Project Details','',
      field('e-name','Project Name',inp('e-name',ed.name,' autocomplete="off" required'),'',1)+
      field('e-slug','Page Address',inp('e-slug',ed.id,' autocomplete="off" spellcheck="false" aria-describedby="e-slug-hint"'),'project.html#<b id="e-slug-show">'+esc(ed.id||'project-name')+'</b>. Lowercase letters, numbers and hyphens.',1)+
      '<div class="form-row">'+field('e-city','City',inp('e-city',ed.city,' required'),'',1)+field('e-builder','Builder',inp('e-builder',ed.builder,' required'),'',1)+'</div>'+
      '<div class="form-row">'+field('e-status','Sales Status','<select id="e-status">'+opts(S,ed.status)+'</select>','',1)+field('e-type','Home Type','<select id="e-type">'+opts(T,ed.type)+'</select>','',1)+'</div>'+
      field('e-price','Starting Price',inp('e-price',ed.price,' inputmode="text" placeholder="For example: From $000,000" aria-describedby="e-price-hint"'),'Shown in the project facts. Leave empty to show To Be Announced.'));
    h+=card('c-hero','Hero Image','The large rendering at the top of the project page and on its tile.',
      '<div class="adm-hero"><div class="adm-hero-pic" id="e-hero-pic">'+(ed.img||ed.thumb?'<img src="'+esc(ed.thumb||'img/p/'+ed.img+'-800.webp')+'" alt="">':'<span>No image yet</span>')+'</div>'+
      '<div class="adm-hero-side"><div class="field"><span class="field-label">Image File'+(isNew?' *':'')+'</span><button class="upload" type="button" data-pick="e-hero">'+ico('upload')+'<span>'+(isNew?'Upload Image':'Replace Image')+'</span></button><input id="e-hero" type="file" accept="image/jpeg,image/png,image/webp" hidden><span class="hint">JPG, PNG or WebP, at least 2400px wide.</span><span class="msg" id="e-hero-msg" hidden></span></div>'+
      field('e-alt','Image Description','<textarea id="e-alt" rows="3" required>'+esc(ed.alt)+'</textarea>','Describe what the image shows, for people using screen readers.',1)+'</div></div>');
    h+=card('c-ov','Overview','The builder\'s description of the project. Empty shows sample copy.',
      field('e-ov','Overview Text','<textarea id="e-ov" rows="6" placeholder="Describe the homes, the setting and who they suit.">'+esc(ed.overview)+'</textarea>','Separate paragraphs with a blank line.'));
    h+=card('c-docs','Documents','Brochures, price sheets, floorplans and other files for this project. Visitors download them after registering on the project page or signing in to the Broker Portal.',
      '<ul class="adm-docs" id="e-docs"></ul><div class="adm-add"><button class="btn btn--secondary btn--sm" type="button" data-pick="e-doc-new">'+ico('add')+'<span>Add Document</span></button><input id="e-doc-new" type="file" accept="application/pdf" multiple hidden><span class="hint">PDF, up to 25 MB each.</span></div>');
    h+=card('c-gal','Gallery','Up to six images, shown in this order. The first one appears largest.',
      '<ul class="adm-gal" id="e-gal"></ul><input id="e-gal-new" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden>');
    main.innerHTML=h;
    d.getElementById(ed.pub==='draft'?'e-draft':'e-pub').checked=true;
    d.getElementById('e-feat').checked=!!ed.featured;
    var view=d.getElementById('e-view');view.hidden=isNew||!orig.live;view.href='project.html#'+ed.id;
    d.getElementById('e-del-wrap').hidden=isNew;d.getElementById('e-del-confirm').hidden=true;
    d.getElementById('e-save').textContent=isNew?'Save Project':'Save Changes';
    drawDocs();drawGal();
  }

  /* Documents */
  function drawDocs(focus){
    var el=d.getElementById('e-docs');
    if(!ed.docs.length){el.innerHTML='<li class="adm-empty">No documents yet. Add the brochure, price sheet or floorplans as PDFs.</li>';return}
    el.innerHTML=ed.docs.map(function(f,k){var n=esc(f.name||'document'),last=k===ed.docs.length-1;
      return '<li class="adm-doc" data-k="'+k+'"><span class="doc-ico">'+ico('file')+'</span>'+
        '<div class="adm-doc-main"><div class="field"><label for="d-name-'+k+'">Document Name *</label><input id="d-name-'+k+'" type="text" value="'+esc(f.name)+'" data-doc-name><span class="msg" id="d-name-'+k+'-msg" hidden></span></div>'+
        '<span class="adm-file">'+(f.sample?'Sample · ':'')+esc(f.file||'No file')+' <button class="link-btn" type="button" data-act="file">Replace File</button><input type="file" accept="application/pdf" hidden data-doc-file></span></div>'+
        '<div class="adm-tools" role="group" aria-label="'+n+' order">'+
          '<button class="icon-btn" type="button" data-act="up" aria-label="Move '+n+' up"'+(k?'':' disabled')+'>'+ico('up')+'</button>'+
          '<button class="icon-btn" type="button" data-act="down" aria-label="Move '+n+' down"'+(last?' disabled':'')+'>'+ico('down')+'</button>'+
          '<button class="icon-btn" type="button" data-act="del" aria-label="Remove '+n+'">'+ico('del')+'</button></div></li>'}).join('');
    if(focus){var b=el.querySelector('[data-k="'+focus[0]+'"] [data-act="'+focus[1]+'"]');if(b&&!b.disabled)b.focus();else{var f=el.querySelector('[data-k="'+focus[0]+'"] input');if(f)f.focus()}}
  }
  function addDocs(files){[].forEach.call(files,function(file){ed.docs.push({name:titleCase(file.name),access:'public',file:file.name})});drawDocs([ed.docs.length-1,'name'])}

  /* Gallery */
  function drawGal(){
    var el=d.getElementById('e-gal');
    el.innerHTML=ed.gallery.map(function(g,k){return '<li class="adm-gal-item"><img src="'+esc(g.src)+'" alt="">'+(k===0?'<span class="adm-gal-first">First</span>':'')+
      '<div class="adm-gal-tools"><button class="icon-btn" type="button" data-g="up" data-k="'+k+'" aria-label="Move image '+(k+1)+' earlier"'+(k?'':' disabled')+'>'+ico('up')+'</button>'+
      '<button class="icon-btn" type="button" data-g="del" data-k="'+k+'" aria-label="Remove image '+(k+1)+'">'+ico('del')+'</button></div></li>'}).join('')+
      (ed.gallery.length<6?'<li><button class="upload upload--tile" type="button" data-pick="e-gal-new">'+ico('upload')+'<span>Add Images</span></button></li>':'');
  }

  /* Edits: keep the working copy in step with the fields */
  main.addEventListener('input',function(e){var t=e.target,li=t.closest('.adm-doc');
    if(t.id==='e-name'&&!slugTouched){var sl=slugify(t.value);d.getElementById('e-slug').value=sl;d.getElementById('e-slug-show').textContent=sl||'project-name'}
    if(t.id==='e-slug'){slugTouched=true;d.getElementById('e-slug-show').textContent=t.value||'project-name'}
    if(li&&t.hasAttribute('data-doc-name'))ed.docs[+li.getAttribute('data-k')].name=t.value;
  });
  main.addEventListener('change',function(e){var t=e.target,li=t.closest('.adm-doc');
    if(li&&t.hasAttribute('data-doc-file')&&t.files.length){var f=ed.docs[+li.getAttribute('data-k')];f.file=t.files[0].name;f.sample=false;drawDocs([li.getAttribute('data-k'),'file'])}
    if(t.id==='e-doc-new'&&t.files.length){addDocs(t.files);t.value=''}
    if(t.id==='e-gal-new'&&t.files.length){[].slice.call(t.files,0,6-ed.gallery.length).forEach(function(f){ed.gallery.push({src:URL.createObjectURL(f),name:f.name})});t.value='';drawGal()}
    if(t.id==='e-hero'&&t.files.length){ed.thumb=URL.createObjectURL(t.files[0]);d.getElementById('e-hero-pic').innerHTML='<img src="'+esc(ed.thumb)+'" alt="">'}});
  main.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    var pick=b.getAttribute('data-pick');if(pick){d.getElementById(pick).click();return}
    var li=b.closest('.adm-doc'),act=b.getAttribute('data-act');
    if(li&&act){var k=+li.getAttribute('data-k'),x;
      if(act==='file'){li.querySelector('[data-doc-file]').click();return}
      if(act==='up'&&k>0){x=ed.docs.splice(k,1)[0];ed.docs.splice(k-1,0,x);drawDocs([k-1,'up'])}
      if(act==='down'&&k<ed.docs.length-1){x=ed.docs.splice(k,1)[0];ed.docs.splice(k+1,0,x);drawDocs([k+1,'down'])}
      if(act==='del'){var gone=ed.docs.splice(k,1)[0];drawDocs(ed.docs.length?[Math.min(k,ed.docs.length-1),'del']:null);if(!ed.docs.length)d.querySelector('[data-pick="e-doc-new"]').focus();say('Removed '+(gone.name||'document')+'. Save to keep the change.')}
      return}
    var g=b.getAttribute('data-g');
    if(g){var i=+b.getAttribute('data-k'),y;if(g==='up'&&i>0){y=ed.gallery.splice(i,1)[0];ed.gallery.splice(i-1,0,y)}if(g==='del')ed.gallery.splice(i,1);drawGal();return}
  });

  /* Delete, with an inline confirmation (no browser dialogs) */
  var conf=d.getElementById('e-del-confirm');
  d.getElementById('e-del').addEventListener('click',function(){conf.hidden=false;d.getElementById('e-del-yes').focus()});
  d.getElementById('e-del-no').addEventListener('click',function(){conf.hidden=true;d.getElementById('e-del').focus()});
  d.getElementById('e-del-yes').addEventListener('click',function(){var n=orig.name;list.splice(list.indexOf(orig),1);location.hash='list';say('Deleted '+n+' in this tab. Nothing is stored.')});

  /* Save */
  form.addEventListener('submit',function(e){e.preventDefault();
    var slug=d.getElementById('e-slug');
    var rules=[['e-name','Enter the project name.',CRE.filled],
      ['e-slug','Use lowercase letters, numbers and hyphens, and a name no other project uses.',function(el){var v=el.value.trim();return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v)&&!list.some(function(p){return p.id===v&&p!==orig})}],
      ['e-city','Enter the city.',CRE.filled],['e-builder','Enter the builder.',CRE.filled],
      ['e-hero','Upload the hero image.',function(){return !!(ed.img||ed.thumb)}],
      ['e-alt','Describe the hero image.',CRE.filled]];
    ed.docs.forEach(function(f,k){rules.push(['d-name-'+k,'Name this document, for example Price Sheet.',CRE.filled])});
    if(!CRE.check(rules,sum)){sum.scrollIntoView({block:'center'});return}
    var v=function(id){return d.getElementById(id).value.trim()};
    ed.name=v('e-name');ed.id=slug.value.trim();ed.city=v('e-city');ed.builder=v('e-builder');ed.status=v('e-status');ed.type=v('e-type');
    ed.alt=v('e-alt');ed.overview=d.getElementById('e-ov').value;ed.price=v('e-price');
    ed.pub=d.getElementById('e-draft').checked?'draft':'published';ed.featured=d.getElementById('e-feat').checked;
    if(orig){ed.live=orig.live;list[list.indexOf(orig)]=ed}else{ed.live=false;list.unshift(ed)}
    flash=ed.id;cur='all';[].forEach.call(d.querySelectorAll('#view-list [data-f]'),function(x){x.setAttribute('aria-pressed',String(x.getAttribute('data-f')==='all'))});
    location.hash='list';
    say((orig?'Saved changes to ':'Added ')+ed.name+' in this tab. This prototype does not store anything.')});

  window.addEventListener('hashchange',route);
  route();
})();
