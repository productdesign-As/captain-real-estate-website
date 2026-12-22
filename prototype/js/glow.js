/* Captain V3 background glow, on every page (Figma section 2031:6267, frames "1" and "2"; styles in css/home.css, markup: .glow > #glow > .glow-breathe > #glow-core).
   Scrolling feeds the glow energy (0 to 1) from how fast the page moves. Energy rises quickly toward the scroll's level, holds a moment after scrolling
   stops, then decays slowly, so the glow swells while people scroll and fades gently while they read. One rAF loop runs only while there is energy or
   movement; it eases every frame with exponential smoothing, so nothing steps. Transform and opacity only. Reduced motion: still, at rest. */
(function(){
  var d=document,root=d.documentElement,glow=d.getElementById('glow'),core=d.getElementById('glow-core');
  if(!glow)return;
  var rm=matchMedia('(prefers-reduced-motion: reduce)'),cs=getComputedStyle(root);
  function num(n,f){var v=parseFloat(cs.getPropertyValue(n));return isNaN(v)?f:v}
  var gFrom=num('--glow-from',1.15),gTo=num('--glow-to',1.9856),gRise=num('--m-glow-rise',260),gHold=num('--m-glow-hold',180),gFade=num('--m-glow-fade',1800);
  var gE=0,gV=0,gY=window.scrollY,gLast=0,gMoved=0,gRaf=0;
  function paint(){var k=gE*gE*(3-2*gE);glow.style.transform='scale('+(gFrom+(gTo-gFrom)*k).toFixed(4)+')';if(core)core.style.opacity=k.toFixed(3)}
  function step(t){
    var dt=gLast?Math.min(t-gLast,64):16;gLast=t;
    var y=window.scrollY,dy=Math.abs(y-gY);gY=y;
    if(dy>.5)gMoved=t;
    gV+=(dy/dt-gV)*(1-Math.exp(-dt/120));                          /* smoothed speed, px per ms */
    var aim=t-gMoved<gHold?Math.max(.45,Math.min(1,.45+gV/1.6)):0;  /* any scroll lights it; faster scrolls go brighter */
    if(aim>gE)gE+=(aim-gE)*(1-Math.exp(-dt/gRise));else if(t-gMoved>=gHold)gE+=(aim-gE)*(1-Math.exp(-dt/gFade));
    if(gE<.002&&t-gMoved>gHold&&gV<.002){gE=0;gV=0;paint();gRaf=0;gLast=0;return}
    paint();gRaf=requestAnimationFrame(step);
  }
  function kick(){
    if(rm.matches){if(gRaf){cancelAnimationFrame(gRaf);gRaf=0;gLast=0}gE=0;gY=window.scrollY;paint();return}
    if(!gRaf)gRaf=requestAnimationFrame(step);
  }
  window.addEventListener('scroll',kick,{passive:true});
  if(rm.addEventListener)rm.addEventListener('change',kick);
  paint();
})();
