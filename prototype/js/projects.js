/* Captain V3 project data, shared by project.html (template) and portal.html.
   Name, city, builder and status come from the V2 site data. Home type follows the image each project uses on the homepage.
   Everything marked sample below (overview copy, Captain's role, gallery choice, documents) is placeholder until real project content arrives.
   price: starting price shown in the project facts. Illustrative figures for the mockup (Ankur, 21 Dec: realistic pricing),
   in line with the area and home type; replace with each builder's price list before launch. Past projects show "Sold Out".
   A project may carry its own docs:[{name,access}] list; without one it uses the sample set for its status (CRE_DOCS). */
window.CRE_PROJECTS=[
  {id:'belmont',price:'From the low $800s',name:'Belmont',city:'Newcastle',builder:'Treasure Hill',status:'now',type:'town',img:'town-a',
   alt:'three-storey brick and stone townhomes on a tree-lined street in evening light'},
  {id:'weber-yards-circuit',price:'From the mid $400s',name:'Weber Yards - Circuit',city:'Kitchener',builder:'ELM Developments',status:'soon',type:'condo',img:'condo-a',
   alt:'mid-rise condominium with glass balconies and street-level shops at dusk'},
  {id:'greystone-village',price:'From the high $500s',name:'Greystone Village',city:'Owen Sound',builder:'FLATO Developments',status:'now',type:'mixed',img:'mixed-a',
   alt:'aerial view of a new community of townhomes and detached homes around a pond'},
  {id:'eversley-estates',price:'From $2.4M',name:'Eversley Estates',city:'King City',builder:'Treasure Hill',status:'now',type:'single',img:'single-a',
   alt:'two-storey stone detached home with a double garage and landscaped front garden'},
  {id:'lindsay-heights',price:'From the high $700s',name:'Lindsay Heights',city:'Lindsay',builder:'Tribute Communities',status:'now',type:'single',img:'single-b',
   alt:'street of brick and stone detached homes at sunset'},
  {id:'46-on-main',price:'From the mid $600s',name:'46 on Main',city:'Markham',builder:'Eringate Homes',status:'now',type:'condo',img:'condo-b',
   alt:'condominium tower above a podium beside a landscaped park'},
  {id:'urban-green',price:'From $1.1M',name:'Urban Green',city:'Kleinburg',builder:'Pine Valley Estates',status:'now',type:'town',img:'town-b',
   alt:'row of stone townhomes with covered porches and lit windows at sunset'},
  {id:'spring-valley-estates',price:'From $1.4M',name:'Spring Valley Estates',city:'Brampton',builder:'Pearl Valley Homes',status:'soon',type:'single',img:'single-c',
   alt:'white detached home with a dark metal roof and timber porch beside open fields'},
  {id:'the-treasury',name:'The Treasury',city:'Oakville',builder:'Treasure Hill',status:'past',type:'mixed',img:'mixed-b',
   alt:'brick townhomes and detached homes along a quiet street in soft evening light'}
];
window.CRE_STATUS={now:{label:'Now Selling',cls:'tag--now'},soon:{label:'Coming Soon',cls:'tag--soon'},past:{label:'Past',cls:'tag--past'}};
window.CRE_TYPE={town:'Townhomes',condo:'Condominium',single:'Detached Homes',mixed:'Townhomes and Detached Homes'};
/* Gallery stand-ins: the project's own image first, then two from the same pool that suit its type */
window.CRE_GALLERY={town:['town-a','town-b','town-c'],condo:['condo-a','condo-b','mixed-a'],single:['single-a','single-b','single-c'],mixed:['mixed-a','mixed-b','town-c']};
/* Project documents (sample set by status until real files arrive). access: 'public' downloads from the project page;
   'registered' unlocks after the visitor submits the registration form. Admin sets the access per file (Ankur, 21 Dec). */
window.CRE_DOCS={
  now:[{name:'Brochure',access:'public'},{name:'Feature Sheet',access:'public'},{name:'Site Plan',access:'public'},{name:'Amenities Map',access:'public'},{name:'Floorplans',access:'registered'},{name:'Price Sheet',access:'registered'},{name:'Deposit Structure',access:'registered'}],
  soon:[{name:'Brochure',access:'public'},{name:'Launch Details',access:'registered'}],
  past:[{name:'Brochure',access:'public'}]};
window.CRE_ACCESS={public:'Public',registered:'Registered Visitors'};
window.CRE_docsFor=function(p){return (p.docs||window.CRE_DOCS[p.status]||[]).map(function(x){return {name:x.name,access:x.access,file:x.file||''}})};
/* Sample overview copy by home type, until each builder supplies its own */
window.CRE_OVERVIEW={
  town:['A collection of contemporary townhomes designed for everyday living, with thoughtful layouts, private outdoor space and a streetscape that feels established from day one.','Close to schools, parks, shopping and commuter routes, the community suits first-time buyers, growing families and downsizers alike.'],
  condo:['A boutique condominium with a considered mix of suites, shared amenity spaces and street-level retail that connects residents to the neighbourhood.','Steps from transit, dining and daily essentials, it brings a walkable, low-maintenance lifestyle to a growing urban centre.'],
  single:['A community of detached homes on generous lots, with classic architecture, quality finishes and room for families to grow.','Set close to parks, trails and local amenities, it pairs a quieter setting with easy access to the wider region.'],
  mixed:['A master-planned community offering a range of home types, from townhomes to detached homes, around green space and walkable streets.','Designed to grow into a complete neighbourhood, it gives buyers at every stage a place to put down roots.']};
window.CRE_ROLES=[
  ['Positioning and Pricing','Market research, product mix and pricing strategy shaped around local demand.'],
  ['Marketing and Launch','Brand, creative and campaign planning that builds a qualified audience before launch.'],
  ['Sales and Broker Engagement','Sales centre management, buyer follow-up and a broker program that keeps momentum through every release.']];

