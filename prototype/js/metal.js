/* Metal Button outline and glow. Ported from silver-metal-button.html; rebuilt when fonts load, the hero layout changes or the window resizes. */
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PAD = 16, DPR = Math.min(2, window.devicePixelRatio || 1), live = [];
  function outlinePoints(w, h, rad){
    var o = .75, W = w - 1.5, H = h - 1.5, R = Math.max(0, Math.min(rad - .75, H / 2));
    var LH = W - 2*R, LV = H - 2*R, q = Math.PI*R/2;
    var total = 2*LH + 2*LV + 4*q, n = Math.max(240, Math.round(total*1.5)), pts = [];
    var arc = function(cx, cy, a0){ return function(s){ var t = a0 + s/(R||1); return [cx + Math.cos(t)*R, cy + Math.sin(t)*R]; }; };
    var segs = [
      [LH, function(s){ return [o+R+s, o]; }],
      [q,  arc(o+W-R, o+R, -Math.PI/2)],
      [LV, function(s){ return [o+W, o+R+s]; }],
      [q,  arc(o+W-R, o+H-R, 0)],
      [LH, function(s){ return [o+W-R-s, o+H]; }],
      [q,  arc(o+R, o+H-R, Math.PI/2)],
      [LV, function(s){ return [o, o+H-R-s]; }],
      [q,  arc(o+R, o+R, Math.PI)]
    ];
    for (var i = 0; i < n; i++){
      var s = i/n*total, pt = null;
      for (var j = 0; j < segs.length; j++){
        if (s <= segs[j][0] || j === segs.length-1){ pt = segs[j][1](Math.min(s, segs[j][0])); break; }
        s -= segs[j][0];
      }
      pts.push([pt[0]+PAD, pt[1]+PAD]);
    }
    return {pts: pts, total: total};
  }
  function layer(btn, cls, w, h){
    var c = document.createElement('canvas');
    c.className = cls; c.setAttribute('aria-hidden', 'true');
    c.width = (w+2*PAD)*DPR; c.height = (h+2*PAD)*DPR;
    c.style.width = (w+2*PAD)+'px'; c.style.height = (h+2*PAD)+'px';
    btn.insertBefore(c, btn.firstChild);
    var x = c.getContext('2d'); x.scale(DPR, DPR); x.lineCap = 'round'; x.lineJoin = 'round';
    return [c, x];
  }
  function pulseAt(t){
    var s = .6*Math.sin(t*2*Math.PI/3.2) + .4*Math.sin(t*2*Math.PI/1.9 + 1.3);
    return .3 + .7*(s*.5 + .5);
  }
  function setup(btn, bi){
    var st = btn._metal || (btn._metal = {p: Math.random(), clock: bi*1.3, hover: false, target: null, bound: false});
    btn.querySelectorAll('canvas').forEach(function(c){ c.remove(); });
    var w = btn.offsetWidth, h = btn.offsetHeight;
    if (!w || !h) return;
    var rad = parseFloat(getComputedStyle(btn).borderTopLeftRadius) || 8;
    var o = outlinePoints(w, h, rad), pts = o.pts, n = pts.length;
    var ring = layer(btn, 'mb-ring', w, h)[1];
    var g1 = layer(btn, 'mb-glow1', w, h), g1c = g1[0], g1x = g1[1];
    var g2x = layer(btn, 'mb-glow2', w, h)[1];
    var sig = Math.min(30, o.total*.09)/o.total;
    var sd = function(u, c){ return ((u-c)%1 + 1.5)%1 - .5; };
    var g = function(d, s){ return Math.exp(-(d*d)/(2*s*s)); };
    var CW = w+2*PAD, CH = h+2*PAD;
    st.pts = pts; st.w = w; st.h = h;
    function draw(pulse){
      var p = st.p;
      ring.clearRect(0,0,CW,CH); g1x.clearRect(0,0,CW,CH); g2x.clearRect(0,0,CW,CH);
      ring.lineWidth = 1.5; g1x.lineWidth = 2.2;
      for (var i = 0; i < n; i++){
        var u = i/n, a = pts[i], z = pts[(i+1)%n];
        var d1 = sd(u, p);
        var k = Math.max(g(d1, sig)*(.8 + .2*pulse), .55*g(sd(u, p+.5), sig));
        var v = Math.min(1, .5 + .1*Math.sin((u-p)*Math.PI*4) + k*.55);
        var c = Math.round(110 + v*145);
        ring.strokeStyle = 'rgb('+c+','+(c+2)+','+Math.min(255, c+6)+')';
        ring.beginPath(); ring.moveTo(a[0], a[1]); ring.lineTo(z[0], z[1]); ring.stroke();
        var gk = d1 < 0 ? g(d1, sig*1.7) : g(d1, sig*.6), ga = gk*gk*.95*pulse;
        if (ga > .01){
          g1x.strokeStyle = 'rgba(255,255,255,'+ga.toFixed(3)+')';
          g1x.beginPath(); g1x.moveTo(a[0], a[1]); g1x.lineTo(z[0], z[1]); g1x.stroke();
        }
      }
      g2x.drawImage(g1c, 0, 0, CW, CH);
    }
    st.draw = draw; st.sd = sd;
    if (!st.bound){
      st.bound = true;
      btn.addEventListener('pointerenter', function(){ st.hover = true; });
      btn.addEventListener('pointermove', function(e){
        var r = btn.getBoundingClientRect(), mx = e.clientX - r.left + PAD, my = e.clientY - r.top + PAD;
        var P = st.pts, best = 0, bd = 1e9;
        for (var i = 0; i < P.length; i += 2){ var d = Math.pow(P[i][0]-mx, 2) + Math.pow(P[i][1]-my, 2); if (d < bd){ bd = d; best = i; } }
        st.target = best/P.length;
      });
      btn.addEventListener('pointerleave', function(){ st.hover = false; st.target = null; });
      live.push(st);
    }
    if (reduce){ st.p = .12; draw(.8); } else draw(pulseAt(st.clock));
  }
  function build(){ document.querySelectorAll('.metal-btn').forEach(setup); }
  var last = performance.now();
  function tick(t){
    var dt = Math.min(64, t - last)/1000; last = t;
    for (var i = 0; i < live.length; i++){
      var st = live[i]; if (!st.draw) continue;
      st.clock += dt;
      if (st.target !== null) st.p += st.sd(st.target, st.p)*Math.min(1, dt*6);
      else st.p += dt/(st.hover ? 2.4 : 7);
      st.p = (st.p%1 + 1)%1; st.draw(pulseAt(st.clock));
    }
    requestAnimationFrame(tick);
  }
  window.CaptainMetal={build:build};
  build();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  var rz; addEventListener('resize', function(){ clearTimeout(rz); rz = setTimeout(build, 150); });
  document.addEventListener('click', function(e){ if (e.target.closest('[data-hero-btn]')) setTimeout(function(){ (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(build); }, 0); });
  if (!reduce) requestAnimationFrame(tick);
})();
