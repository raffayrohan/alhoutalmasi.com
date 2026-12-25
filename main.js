// v8.2 — burger, quote form (3 steps -> WhatsApp), estimator, before/after note
(function(){
document.documentElement.classList.add('js');
// v8.4 — transparent header: theme follows the surface under the header midpoint
// (own implementation of the reference pattern: passive scroll + rAF throttle,
// midpoint = header height / 2; hero -> transparent white, navy strip / warranty /
// footer -> transparent white, light sections -> solid off-white)
var header=document.querySelector('header');
var headerBlocks=header?Array.prototype.slice.call(document.querySelectorAll('section, .strip, footer')):[];
function headerSurfaceAtMid(){
  var mid=header.offsetHeight/2,i,el,r;
  for(i=0;i<headerBlocks.length;i++){
    el=headerBlocks[i];r=el.getBoundingClientRect();
    if(r.top<=mid&&r.bottom>mid)return el;
  }
  return null;
}
function applyHeaderTheme(){
  if(!header)return;
  var theme='paper';
  if(header.classList.contains('menu-open')){theme='paper';}
  else{
    var el=headerSurfaceAtMid();
    if(el){
      if(el.classList.contains('hero'))theme='hero';
      else if(el.classList.contains('strip')||el.classList.contains('war')||el.classList.contains('eng')||el.tagName==='FOOTER')theme='dark';
      else if(el.classList.contains('mist-sec'))theme='mist';
      else if(el.classList.contains('band-sec'))theme='band';
    }
  }
  header.classList.toggle('is-top',theme==='hero'&&!header.classList.contains('menu-open'));
  header.setAttribute('data-theme',theme);
  header.classList.toggle('is-solid',theme==='paper');
}
if(header){
  var headerTicking=false;
  function onHeaderScroll(){
    if(headerTicking)return;
    headerTicking=true;
    requestAnimationFrame(function(){headerTicking=false;applyHeaderTheme();});
  }
  window.addEventListener('scroll',onHeaderScroll,{passive:true});
  window.addEventListener('resize',onHeaderScroll);
  applyHeaderTheme();
}
// v8.5 — tap a moving strip to pause/resume it (touch has no hover, and the
// partners/clients marquees had no hover-pause at all). Hover pause is CSS;
// this only adds the tap toggle. Strips contain no links, so a tap never
// navigates anywhere. Click (not touchstart) so a scroll-drag never toggles.
document.querySelectorAll('.strip,.marq,.rev-marq').forEach(function(s){
  s.addEventListener('click',function(){s.classList.toggle('paused');});
});
// v8.7 — selected projects horizontal scroll (sticky viewport + scroll-linked track).
// v8.10 — DESKTOP LANDSCAPE ONLY (min-width:901px AND aspect >= 5/4). A phone in
// desktop mode has a very tall viewport (aspect ~0.5): the pin is disabled there
// and the row is a native swipe row, so no giant blank beige area. View height is
// capped at 780px and centred (top offset), pin shortened to 200vh; travel p is
// computed from the true stick travel so the end card is reached exactly at pin end.
// Mobile (<=900px), reduced-motion or no-JS: same native swipe row.
document.querySelectorAll('.selproj').forEach(function(sp){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var wrap=sp.querySelector('.hs-wrap'),view=sp.querySelector('.hs-view'),track=sp.querySelector('.hs-track');
  if(!wrap||!view||!track)return;
  var mq=window.matchMedia('(min-width: 901px) and (min-aspect-ratio: 5/4)');
  var rtl=document.documentElement.dir==='rtl';
  var ticking=false, active=false;
  // v8.18 — buttery scrub: TIME-BASED exponential smoothing (tau = 50ms)
  // instead of the v8.17 frame-count lerp (0.16/frame). The frame lerp trailed
  // the scroll by ~120px at normal wheel speed (~240px on a fast flick) and
  // its feel changed with refresh rate (60Hz vs 120Hz phones). Tau-based
  // smoothing is frame-rate independent: same glide on every screen, tight
  // tracking (~50px trail at 1000px/s) with the steps still eased out.
  // Snaps exactly to the target when close, so the end card still lands
  // exactly at pin end. Layout reads are cached (maxTravel/topOff change
  // only on resize); only the wrap rect is read per scroll frame.
  var target=0, cur=0, raf=null, maxTravel=0, topOff=0, lastT=0;
  function apply(){
    track.style.transform='translateX('+((rtl?1:-1)*cur*maxTravel)+'px)';
  }
  function loop(t){
    raf=null;
    var dt=lastT?Math.min(50,t-lastT):16.7;
    lastT=t;
    cur+=(target-cur)*(1-Math.exp(-dt/50));
    if(Math.abs(target-cur)<0.0005){cur=target;}
    apply();
    if(cur!==target){raf=requestAnimationFrame(loop);}
  }
  function kick(){if(raf===null){lastT=0;raf=requestAnimationFrame(loop);}}
  function measure(){
    topOff=parseFloat(window.getComputedStyle(view).top)||0;
    maxTravel=Math.max(0,track.scrollWidth-view.clientWidth);
  }
  function update(){
    ticking=false;
    var r=wrap.getBoundingClientRect();
    var total=r.height-view.offsetHeight-topOff;
    target=total>0?Math.min(1,Math.max(0,-r.top/total)):0;
    kick();
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update);}}
  function onResize(){measure();onScroll();}
  function enable(){
    if(active)return; active=true;
    sp.classList.add('hs-js');
    measure();
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onResize);
    update();
    cur=target; apply();
  }
  function disable(){
    if(!active)return; active=false;
    if(raf!==null){cancelAnimationFrame(raf);raf=null;}
    sp.classList.remove('hs-js');
    track.style.transform='';
    window.removeEventListener('scroll',onScroll);
    window.removeEventListener('resize',onResize);
  }
  function applyMQ(){ if(mq.matches)enable(); else disable(); }
  if(mq.addEventListener)mq.addEventListener('change',applyMQ);
  else if(mq.addListener)mq.addListener(applyMQ);
  applyMQ();
});
// v8.7 — FAQ single-open: opening one <details> closes the others in the same
// section (all FAQ groups sitewide; content untouched). A lone <details> with
// no open siblings is unaffected.
document.querySelectorAll('details').forEach(function(d){
  d.addEventListener('toggle',function(){
    if(!d.open)return;
    var scope=d.closest('section')||d.parentElement;
    if(!scope)return;
    scope.querySelectorAll('details').forEach(function(o){if(o!==d&&o.open)o.open=false;});
  });
});
// v8.4 X7 — projects filter pills (sample categories; only present on projects pages)
document.querySelectorAll('.pj-filters').forEach(function(bar){
  var sec=bar.closest('section');
  var grids=sec?sec.querySelectorAll('.gal'):[];
  if(!grids.length)return;
  bar.addEventListener('click',function(ev){
    var btn=ev.target.closest('button[data-filter]');if(!btn)return;
    bar.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b===btn);});
    var f=btn.getAttribute('data-filter');
    grids.forEach(function(grid){
      var any=false;
      grid.querySelectorAll('figure').forEach(function(fig){
        var vis=(f==='all'||fig.getAttribute('data-cat')===f);
        fig.style.display=vis?'':'none';
        if(vis)any=true;
      });
      grid.style.display=any?'':'none';
      var head=grid.previousElementSibling;
      if(head&&head.tagName==='H2')head.style.display=any?'':'none';
    });
  });
});
// reveal-on-scroll
(function(){
  // v8.5 — stagger card-grid reveals: 60ms per card, capped at 300ms, only
  // where the observer already fires (.rv children of .gal/.wwd grids).
  // The delay is cleared ~1s after the card reveals so hover lifts stay
  // instant (the .rv-d1/d2/d3 classes still apply where no inline delay is set).
  document.querySelectorAll('.gal,.wwd').forEach(function(grid){
    Array.prototype.slice.call(grid.children).forEach(function(card,i){
      if(!card.classList.contains('rv'))return;
      card.style.transitionDelay=(Math.min(i,5)*0.06)+'s';
    });
  });
  // auto-apply reveal to inner-page sections (not hero, not reviews, not already marked)
  document.querySelectorAll('section').forEach(function(s){
    if(s.classList.contains('hero'))return;
    if(s.querySelector('.rev-grid'))return;
    if(s.querySelector('.rv'))return;
    s.classList.add('rv');
  });
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('in');});return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);setTimeout(function(){en.target.style.transitionDelay='';},1000);}
    });
  },{threshold:0,rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(el){io.observe(el);});
})();
// v8.6 — process line fill: add .in to .steps when it scrolls into view
// (CSS draws the line + activates the dots; reduced-motion shows it filled).
// v8.20 — dot sync: each dot fills at the exact moment the line reaches it.
// The line eases (cubic-bezier(.22,1,.36,1)), so the old linear stagger filled
// the late dots up to ~0.9s after the line had passed them. Derive each dot's
// delay from its real position (fraction along the line, measured from layout)
// through the inverse of the line's ease, so line and dots share one timeline.
function bezierInvEase(f){
  // Invert the line's ease cubic-bezier(.22,1,.36,1). The ease maps TIME u to
  // PROGRESS y(t), where the parametric curve is (x(t), y(t)) and x(t)=u. So
  // given a progress f, find t with y(t)=f, then return x(t) — the time
  // fraction. (Solving x(u)=f instead inverts the wrong component and lands
  // ~0.4s late: that is exactly the old stagger's error in another form.)
  function bx(t){var v=1-t;return 3*v*v*t*0.22+3*v*t*t*0.36+t*t*t;}
  function by(t){var v=1-t;return 3*v*v*t+3*v*t*t+t*t*t;}
  var lo=0,hi=1,mid;
  for(var i=0;i<24;i++){mid=(lo+hi)/2;if(by(mid)<f)lo=mid;else hi=mid;}
  return bx((lo+hi)/2);
}
function syncSteps(st){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var steps=st.querySelectorAll('.step'),r=st.getBoundingClientRect();
  var w=window.innerWidth,rtl=document.documentElement.dir==='rtl';
  var i,s,sr,c,frac,arrival;
  if(w>=901){ // desktop: horizontal line, inset-inline:0, fills from inline-start
    for(i=0;i<steps.length;i++){s=steps[i];sr=s.getBoundingClientRect();
      c=rtl?sr.right-6:sr.left+6; // dot centre: 12px dot at the step's inline-start edge
      frac=rtl?(r.right-c)/r.width:(c-r.left)/r.width;
      frac=Math.max(0,Math.min(1,frac));
      arrival=0.2+bezierInvEase(frac)*1.6;
      s.style.setProperty('--dot-delay',arrival.toFixed(3)+'s');}
  }else{ // <=900px: vertical line, top:6/bottom:6, fills top-down (1 column)
    var start=r.top+6,len=r.height-12;
    if(len<=0)return;
    for(i=0;i<steps.length;i++){s=steps[i];sr=s.getBoundingClientRect();
      c=sr.top+12; // dot centre: 12px dot, top:6px within the step
      frac=Math.max(0,Math.min(1,(c-start)/len));
      arrival=0.2+bezierInvEase(frac)*1.6;
      s.style.setProperty('--dot-delay',arrival.toFixed(3)+'s');}
  }
}
document.querySelectorAll('.steps').forEach(function(st){
  if(!('IntersectionObserver' in window)){syncSteps(st);st.classList.add('in');return;}
  var io2=new IntersectionObserver(function(es){
    es.forEach(function(en){if(en.isIntersecting){syncSteps(st);st.classList.add('in');io2.disconnect();}});
  },{threshold:.3});
  io2.observe(st);
});
// v8.38 — hero video sequence: Ahmed's two final clips play one after the
// other in a continuous loop (pool first, then fountain), crossfading ~600ms
// on each switch. Ahmed reported stutter on his phone, so: (1) small screens
// and slow connections get capped-bitrate 720p mobile encodes (~1.6 Mbps,
// same resolution, frame-checked against the desktop files) instead of the
// ~2.4 Mbps desktop files; the source is chosen in JS before any download,
// so only one version ever transfers; (2) the second clip only starts
// downloading once the first has a healthy buffer ahead, so the two never
// fight for bandwidth while the first is playing; (3) playback pauses when
// the hero is off-screen or the tab is hidden, and the hidden clip is always
// paused, so only one video decodes at a time outside the brief crossfade;
// (4) reduced-motion visitors download nothing (photo shows via CSS).
// The dusk photo (img.bg) returns only if the first video fails
// (hero-video-failed) or under reduced motion. If the second clip fails,
// the first loops alone. Source choice is made once at load; rotating or
// resizing mid-visit does not swap files.
document.querySelectorAll('.hero').forEach(function(hero){
  var vids=hero.querySelectorAll('video.bgv');
  if(!vids.length)return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var conn=navigator.connection||{};
  var slowNet=!!conn.saveData||/^(slow-)?2g$|^3g$/.test(conn.effectiveType||'');
  var smallScreen=window.matchMedia&&(matchMedia('(max-width:900px)').matches||
    (matchMedia('(pointer:coarse)').matches&&matchMedia('(max-width:1280px)').matches));
  var useMobile=!!(smallScreen||slowNet);
  var a=vids[0],b=vids[1]||null,current=a,switching=false;
  var broken=new Map([[a,false],[b,!b]]);
  var heroVisible=true,docVisible=!document.hidden;
  function pick(v){return (useMobile&&v.getAttribute('data-src-mobile'))||v.getAttribute('data-src');}
  function show(v){v.classList.add('on');}
  function failFirst(){hero.classList.add('hero-video-failed');}
  function play(v){var p=v.play();if(p&&p.catch)p.catch(function(){});}
  function syncPlay(){
    if(switching)return;
    if(heroVisible&&docVisible){if(current.paused&&!current.ended)play(current);}
    else if(!current.paused)current.pause();
  }
  a.src=pick(a);a.preload='auto';a.load();
  if(b){b.src=pick(b);b.preload='none';}
  a.addEventListener('loadeddata',function(){show(a);},{once:true});
  a.addEventListener('canplay',function(){show(a);},{once:true});
  a.addEventListener('error',failFirst,{once:true});
  if(b)b.addEventListener('error',function(){broken.set(b,true);},{once:true});
  play(a);
  if(b){
    // Start fetching the second clip only once the first is playing with a
    // healthy buffer ahead of the playhead (or well into the clip), so its
    // download never starves the clip on screen.
    var secondStarted=false;
    function startSecond(){
      if(secondStarted)return;secondStarted=true;
      b.preload='auto';b.load();
    }
    function bufferAhead(){
      try{
        for(var i=0;i<a.buffered.length;i++){
          if(a.buffered.start(i)<=a.currentTime+0.1)return a.buffered.end(i)-a.currentTime;
        }
      }catch(e){}
      return 0;
    }
    function maybeStartSecond(){
      if(secondStarted)return;
      if((!a.paused&&bufferAhead()>=10)||a.currentTime>=25)startSecond();
    }
    a.addEventListener('playing',maybeStartSecond);
    a.addEventListener('progress',maybeStartSecond);
    a.addEventListener('timeupdate',maybeStartSecond);
    setTimeout(startSecond,30000);
  }
  function loopAlone(v){
    // Partner clip unusable: keep this one looping by itself.
    v.currentTime=0;
    play(v);
  }
  function switchTo(next,prev){
    if(switching)return;
    switching=true;
    next.currentTime=0;
    play(next);
    var faded=false;
    function fade(){
      if(faded)return;faded=true;
      next.classList.add('top','on');
      current=next;
      setTimeout(function(){
        prev.classList.remove('on','top');
        prev.pause();
        try{prev.currentTime=0;}catch(e){}
        switching=false;
        syncPlay();
      },650);
    }
    if(next.readyState>=3)fade();
    else{
      next.addEventListener('canplay',fade,{once:true});
      // Slow network / broken clip: never sit on a frozen last frame.
      setTimeout(function(){
        if(faded)return;
        next.removeEventListener('canplay',fade);
        broken.set(next,true);switching=false;
        loopAlone(prev);
      },4000);
    }
  }
  [a,b].forEach(function(v){
    if(!v)return;
    v.addEventListener('ended',function(){
      if(v!==current)return;
      var next=(v===a)?b:a;
      if(!next||broken.get(next))loopAlone(v);
      else switchTo(next,v);
    });
  });
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){
      heroVisible=es[0].isIntersecting;syncPlay();
    },{threshold:0.05}).observe(hero);
  }
  document.addEventListener('visibilitychange',function(){
    docVisible=!document.hidden;syncPlay();
  });
});
// accordion (technical services) — v8.16b: measured max-height so the open row
// (now taller with photos) never clips and never leaves a gap; .6s var(--ease).
// Photos fade in via CSS (.svc-photos opacity, .12s delay). Resize recomputes
// the open row; reduced motion gets the instant value (transition:none in CSS).
document.querySelectorAll('.svc.acc').forEach(function(acc){
  var head=acc.querySelector('.svc-head'),body=acc.querySelector('.svc-body');
  if(!head||!body)return;
  function setH(open){body.style.maxHeight=open?body.scrollHeight+'px':'0px';}
  // Row 01 ships open in the HTML: give it its measured height on load, or the
  // 900px CSS fallback clips it on narrow screens (content is ~1100px at 390px).
  if(acc.classList.contains('open'))setH(true);
  window.addEventListener('load',function(){if(acc.classList.contains('open'))setH(true);});
  head.addEventListener('click',function(){
    var isOpen=acc.classList.contains('open');
    var sec=acc.closest('section');
    var scope=sec?sec.querySelectorAll('.svc.acc'):document.querySelectorAll('.svc.acc');
    scope.forEach(function(o){o.classList.remove('open');var h=o.querySelector('.svc-head');if(h)h.setAttribute('aria-expanded','false');var b=o.querySelector('.svc-body');if(b)b.style.maxHeight='0px';});
    if(!isOpen){acc.classList.add('open');head.setAttribute('aria-expanded','true');setH(true);}
  });
  window.addEventListener('resize',function(){if(acc.classList.contains('open'))setH(true);});
});
var b=document.querySelector('.burger'),n=document.getElementById('mainNav');
if(b&&n){
  var mLabel=b.querySelector('.burger-label');
  var openText=mLabel?mLabel.textContent:'Menu';
  var closeText=document.documentElement.lang==='ar'?'إغلاق':'Close';
  var soc=document.createElement('div');soc.className='menu-social';
  var waA=document.createElement('a');waA.href='https://wa.me/966546565214';waA.setAttribute('aria-label','WhatsApp');
  waA.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  soc.appendChild(waA);
  document.querySelectorAll('footer .social a').forEach(function(x){soc.appendChild(x.cloneNode(true));});
  n.appendChild(soc);
  // v8.34 — smooth menu: overlay is solid from the first frame (CSS);
  // JS owns the closing state so the header stays navy while the links
  // fade out (.18s), then the overlay hides and the header theme fades
  // back. Scroll lock compensates the scrollbar width so nothing jumps.
  var menuOpen=false,menuTimer=null;
  var reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  function lockScroll(o){
    if(o){
      var sw=window.innerWidth-document.documentElement.clientWidth;
      if(sw>0){document.body.style.paddingRight=sw+'px';if(header)header.style.paddingRight=sw+'px';}
      document.documentElement.classList.add('menu-lock');
    }else{
      document.documentElement.classList.remove('menu-lock');
      document.body.style.paddingRight='';
      if(header)header.style.paddingRight='';
    }
  }
  function menuLabel(o){
    b.setAttribute('aria-expanded',o?'true':'false');
    b.setAttribute('aria-label',o?closeText:openText);
    if(mLabel)mLabel.textContent=o?closeText:openText;
  }
  function finishClose(){
    menuTimer=null;
    n.classList.remove('open','closing');
    lockScroll(false);
    if(header){header.classList.remove('menu-open');applyHeaderTheme();}
  }
  function setMenu(o,focusFirst){
    if(o){
      if(menuTimer){clearTimeout(menuTimer);menuTimer=null;}
      menuOpen=true;
      n.classList.remove('closing');
      n.classList.add('open');
      menuLabel(true);
      lockScroll(true);
      if(header){header.classList.add('menu-open');applyHeaderTheme();}
      if(focusFirst){var f=n.querySelector('a');if(f)f.focus({preventScroll:true});}
    }else{
      if(!menuOpen)return;
      menuOpen=false;
      menuLabel(false);
      if(reduceMotion.matches||window.innerWidth>900){finishClose();return;}
      n.classList.add('closing');
      menuTimer=setTimeout(finishClose,200);
    }
  }
  b.addEventListener('click',function(e){setMenu(!menuOpen,e.detail===0);});
  n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menuOpen){setMenu(false);b.focus();}});
  window.addEventListener('resize',function(){
    if(window.innerWidth>900&&(menuOpen||menuTimer)){
      if(menuTimer){clearTimeout(menuTimer);menuTimer=null;}
      menuOpen=false;menuLabel(false);finishClose();
    }
  });
}
// v8.9 — novalidate: native validation on hidden-step controls used to kill
// the submit silently (contact form: invalid email / empty city). The JS
// handler below owns ALL validation and shows .err messages + jumps back.
document.querySelectorAll('.quote-form').forEach(function(form){
  form.setAttribute('novalidate','');
  var steps=form.querySelectorAll('.qstep'),cur=0;
  function show(i){steps.forEach(function(s,j){s.classList.toggle('on',j===i);});cur=i;}
  show(0);
  form.querySelectorAll('[data-next]').forEach(function(btn){btn.addEventListener('click',function(){
    if(cur===0){var any=form.querySelectorAll('.checks input:checked').length;var e=form.querySelector('.err-svc');if(!any){if(e)e.style.display='block';return;}if(e)e.style.display='none';
      // v8.9 — contact form keeps city on step 1: validate it here, while it is
      // visible, instead of letting submit die on the hidden control.
      // Step-scoped: the home form's city lives on step 3, not step 1.
      var cty=steps[0].querySelector('input[name=city]');var ec=form.querySelector('.err-city');
      if(cty&&!cty.value.trim()){if(ec)ec.style.display='block';return;}if(ec)ec.style.display='none';}
    if(cur===1){var ph=form.querySelector('input[name=phone]');var e=form.querySelector('.err-phone');if(!/^05\d{8}$/.test(ph.value.trim())){if(e)e.style.display='block';return;}if(e)e.style.display='none';
      // v8.9 — contact form keeps email on step 2: validate it here, while visible.
      // Step-scoped (the home form has no email field on this step).
      var em1=steps[1].querySelector('input[name=email]');var ee1=form.querySelector('.err-email');
      if(em1&&em1.value.trim()&&!em1.validity.valid){if(ee1)ee1.style.display='block';return;}if(ee1)ee1.style.display='none';}
    show(Math.min(cur+1,steps.length-1));
  });});
  form.querySelectorAll('[data-prev]').forEach(function(btn){btn.addEventListener('click',function(){show(Math.max(cur-1,0));});});
  form.querySelectorAll('.checks label').forEach(function(l){l.addEventListener('click',function(){setTimeout(function(){l.classList.toggle('on',l.querySelector('input').checked);},0);});});
  // preselect from ?service=
  try{var q=new URLSearchParams(location.search);var sv=q.get('service')||q.get('services');
    if(sv){sv.split(',').forEach(function(s){var c=form.querySelector('.checks input[value="'+s.trim()+'"]');if(c){c.checked=true;c.closest('label').classList.add('on');}});}
    var est=q.get('est');if(est){var nt=form.querySelector('textarea[name=notes]');if(nt)nt.value=decodeURIComponent(est);}}catch(e){}
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    // B10 — contact form extras (fields only exist on contact pages; homepage form unaffected)
    form.querySelectorAll('.err').forEach(function(e){e.style.display='none';});
    var reqBad=null;
    form.querySelectorAll('input[required],textarea[required]').forEach(function(f){
      if(!reqBad&&!f.value.trim())reqBad=f;
    });
    if(reqBad){
      var rst=reqBad.closest('.qstep');
      if(rst)show(Array.prototype.indexOf.call(steps,rst));
      var re=form.querySelector('.err-'+reqBad.name);if(re)re.style.display='block';
      reqBad.focus();return;
    }
    var em0=form.querySelector('input[name=email]');
    if(em0&&em0.value.trim()&&!em0.validity.valid){
      var est=em0.closest('.qstep');if(est)show(Array.prototype.indexOf.call(steps,est));
      var ee=form.querySelector('.err-email');if(ee)ee.style.display='block';
      em0.focus();return;
    }
    var pv=form.querySelector('input[name=privacy]');
    if(pv&&!pv.checked){var ep=form.querySelector('.err-privacy');if(ep)ep.style.display='block';return;}
    var svcs=[];form.querySelectorAll('.checks input:checked').forEach(function(c){svcs.push(c.value);});
    var ph=form.querySelector('input[name=phone]').value.trim();
    var nm=form.querySelector('input[name=name]').value.trim();
    var co=form.querySelector('input[name=company]');
    var em=form.querySelector('input[name=email]');
    var city=form.querySelector('input[name=city]').value.trim();
    var nt=form.querySelector('textarea[name=notes]').value.trim();
    var msg='Hello Al Hout Almasi, I would like a free survey.%0A';
    msg+='Services: '+encodeURIComponent(svcs.join(', '))+'%0A';
    msg+='Phone: '+encodeURIComponent(ph)+'%0A';
    msg+='Name: '+encodeURIComponent(nm)+'%0A';
    if(co&&co.value.trim())msg+='Company: '+encodeURIComponent(co.value.trim())+'%0A';
    if(em&&em.value.trim())msg+='Email: '+encodeURIComponent(em.value.trim())+'%0A';
    msg+='City / district: '+encodeURIComponent(city);
    if(nt)msg+='%0A'+encodeURIComponent(nt);
    window.open('https://wa.me/966546565214?text='+msg,'_blank');
  });
});
// v8.9 — click-to-load videos: <source> ships as data-src only, so the
// Projects page no longer fetches video chunks on load. Tapping the overlay
// wires the real src in, then loads + plays. Posters stay visible until then.
document.querySelectorAll('.vid').forEach(function(box){
  var v=box.querySelector('video'),btn=box.querySelector('.vid-play');
  if(!v||!btn)return;
  btn.addEventListener('click',function(){
    var s=v.querySelector('source[data-src]');
    if(s){s.setAttribute('src',s.getAttribute('data-src'));s.removeAttribute('data-src');}
    btn.style.display='none';
    try{v.load();var p=v.play();if(p&&p.catch)p.catch(function(){});}catch(e){}
  });
});
// v8.9 — gallery lightbox (audit #16): clicking a project photo opens it large
// with caption + prev/next. Only visible (unfiltered) figures are navigable.
(function(){
  var dlg=document.createElement('div');
  dlg.className='lb';dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');
  var isAr=document.documentElement.lang==='ar';
  dlg.innerHTML='<button type="button" class="lb-x" aria-label="'+(isAr?'إغلاق':'Close')+'">\u00d7</button><button type="button" class="lb-prev" aria-label="'+(isAr?'السابق':'Previous')+'">\u2039</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-next" aria-label="'+(isAr?'التالي':'Next')+'">\u203a</button>';
  document.body.appendChild(dlg);
  var img=dlg.querySelector('img'),cap=dlg.querySelector('figcaption'),figs=[],idx=0,lastFocus=null;
  function fullSrc(src){return src.indexOf('-sm.webp')>-1?src.replace('-sm.webp','.webp'):src;}
  function show(i){
    idx=(i+figs.length)%figs.length;
    var f=figs[idx],im=f.querySelector('img');
    img.src=fullSrc(im.getAttribute('src'));img.alt=im.getAttribute('alt')||'';
    var c=f.querySelector('figcaption');cap.textContent=c?Array.prototype.map.call(c.childNodes,function(n){return n.textContent.trim();}).filter(Boolean).join(' — '):'';
    if(!dlg.classList.contains('open')){lastFocus=document.activeElement;}dlg.classList.add('open');document.body.style.overflow='hidden';dlg.querySelector('.lb-x').focus();
  }
  function close(){dlg.classList.remove('open');document.body.style.overflow='';if(lastFocus&&lastFocus.focus)lastFocus.focus();}
  dlg.querySelector('.lb-x').addEventListener('click',close);
  dlg.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1);});
  dlg.querySelector('.lb-next').addEventListener('click',function(){show(idx+1);});
  dlg.addEventListener('click',function(ev){if(ev.target===dlg)close();});
  document.addEventListener('keydown',function(ev){if(!dlg.classList.contains('open'))return;
    var rtl=document.documentElement.dir==='rtl';if(ev.key==='Escape')close();else if(ev.key==='ArrowLeft')show(idx+(rtl?1:-1));else if(ev.key==='ArrowRight')show(idx+(rtl?-1:1));else if(ev.key==='Home')show(0);else if(ev.key==='End')show(figs.length-1);});
  document.querySelectorAll('.gal figure').forEach(function(f){
    f.setAttribute('tabindex','0');f.setAttribute('role','button');
    var im=f.querySelector('img');f.setAttribute('aria-label',(isAr?'عرض الصورة: ':'View photo: ')+((im&&im.getAttribute('alt'))||''));
    f.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();f.click();}});
  });
  document.querySelectorAll('.gal').forEach(function(g){
    g.addEventListener('click',function(ev){
      var f=ev.target.closest('figure');if(!f)return;
      figs=Array.prototype.slice.call(g.querySelectorAll('figure')).filter(function(x){return x.style.display!=='none'&&x.offsetParent!==null;});
      show(figs.indexOf(f));
    });
  });
})();
// estimator — v8.23: strict validation + structured result.
// Bugs fixed vs v8.22: negative L/W gave negative area/volume; D=0 silently
// became 1.5; D<0 gave negative volume; "8abc"/"8,5" were silently read as 8;
// huge values (1e999 -> Infinity) threw on toFixed and killed the handler;
// a failed calc left a stale size in the WhatsApp notes field.
// Rules: L,W required, 0.5–100 m; D optional (empty = 1.5 m default), 0.3–5 m.
// Math unchanged: area = L*W (m²), volume = L*W*D (m³), 1 decimal. No prices.
document.querySelectorAll('.estimator').forEach(function(box){
  var calc=box.querySelector('[data-calc]'),out=box.querySelector('.est-out');
  if(!calc)return;
  out.setAttribute('aria-live','polite');
  var NUM=/^-?\d+(\.\d+)?([eE][-+]?\d+)?$/;
  function readNum(input){
    var raw=input.value.trim();
    if(raw==='')return null;                 // empty
    if(!NUM.test(raw))return NaN;            // "8abc", "8,5", "abc"
    var n=Number(raw);
    return isFinite(n)?n:NaN;                // "1e999" -> Infinity -> NaN
  }
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function fail(msg){
    out.classList.add('est-err');
    out.textContent=msg;
    var form=document.querySelector('.quote-form textarea[name=notes]');
    if(form&&box._lastNote!==undefined&&form.value===box._lastNote)form.value='';
  }
  calc.addEventListener('click',function(){
    var t=box.querySelector('select[name=ptype]').value;
    var L=readNum(box.querySelector('input[name=len]'));
    var W=readNum(box.querySelector('input[name=wid]'));
    var Draw=box.querySelector('input[name=dep]').value.trim();
    var D=Draw===''?1.5:readNum(box.querySelector('input[name=dep]'));
    if(L===null||W===null){fail(box.dataset.need||'Enter length and width.');return;}
    var bad=box.dataset.bad||'Enter valid numbers: length and width 0.5–100 m, depth 0.3–5 m.';
    if(isNaN(L)||isNaN(W)||L<0.5||L>100||W<0.5||W>100){fail(bad);return;}
    if(isNaN(D)||D<0.3||D>5){fail(bad);return;}
    var area=(L*W).toFixed(1),vol=(L*W*D).toFixed(1);
    out.classList.remove('est-err');
    var html=esc(box.dataset.out).replace('{t}',esc(t))
      .replace('{a}','<b class="est-num">'+area+'</b>')
      .replace('{v}','<b class="est-num">'+vol+'</b>');
    // keep each number glued to its unit (m²/m³) so narrow screens never
    // strand the superscript on its own line
    html=html.replace(/(<b class="est-num">[\d.]+<\/b>) (م²|m²|م³|m³)/g,'<span class="est-u">$1 $2</span>');
    out.innerHTML=html;
    var note=box.dataset.note.replace('{t}',t).replace('{a}',area).replace('{v}',vol);
    box._lastNote=note;
    var form=document.querySelector('.quote-form textarea[name=notes]');
    if(form)form.value=note;
  });
});
})();

// v8.13 — hero headline entrance: split into word spans for staggered rise.
// No-JS safe: without JS there are no .hw spans and the headline is plain visible text.
(function(){
  var h1=document.querySelector('.hero h1');
  if(!h1)return;
  var i=0;
  function split(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(child){
      if(child.nodeType===3){
        var frag=document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(function(part){
          if(!part)return;
          if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part));return;}
          var s=document.createElement('span');
          s.className='hw';s.style.setProperty('--i',i++);
          s.textContent=part;frag.appendChild(s);
        });
        node.replaceChild(frag,child);
      }else if(child.nodeType===1){split(child);}
    });
  }
  split(h1);
})();

// v8.13 — What-we-do switcher (live New Pool mechanism): mobile accordion rows +
// desktop far-side vertical tabs. Flex width transition .9s; v8.20 New Pool
// choreography (measured from newpool.com.sa): the newly opened panel fades+rises
// .62s after a .24s delay (CSS, fill both) while the closing panel fades out .24s
// on desktop / collapses .6s on mobile, then hides. The width glide masks the
// brief blank beat between the two fades — a sequential fade, not a crossfade.
// Single-open, always one open;
// clicking the open row is a no-op. Reduced motion: instant, no animation.
(function(){
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.wwdsw-acc').forEach(function(acc){
    var items=Array.prototype.slice.call(acc.querySelectorAll('.wwdsw-item'));
    function panelOf(it){return it.querySelector('.wwdsw-panel');}
    function headOf(it){return it.querySelector('.wwdsw-head');}
    items.forEach(function(it){var p=panelOf(it);p.classList.toggle('active',it.classList.contains('active'));if(!it.classList.contains('active'))p.hidden=true;});
    function open(it){
      if(it.classList.contains('active'))return;
      var mob=window.matchMedia('(max-width:900px)').matches;
      items.forEach(function(other){
        if(other===it||!other.classList.contains('active'))return;
        var p=panelOf(other);
        other.classList.remove('active');
        p.classList.remove('active');
        headOf(other).setAttribute('aria-expanded','false');
        if(reduced){p.hidden=true;return;}
        if(!mob)p.animate([{opacity:1},{opacity:0}],{duration:240,easing:'ease-out'});
        setTimeout(function(){if(!other.classList.contains('active'))p.hidden=true;},mob?620:240);
      });
      var p=panelOf(it);
      p.hidden=false;
      void p.offsetHeight; // register the visible state before the open animation runs
      it.classList.add('active');
      p.classList.add('active');
      headOf(it).setAttribute('aria-expanded','true');
    }
    items.forEach(function(it){headOf(it).addEventListener('click',function(){open(it);});});
  });
})();

// v8.24 hero stat counters + v8.31 About statsbar counters (Rohan
// 2026-12-14 / 2026-12-18) + LOCAL PREVIEW, unpushed: About "Real
// numbers" qstrip counters (194/15/10/6) added to the same pattern.
// Numbers count up from 0
// when they scroll into view, once, ~1.4s ease-out. Target + suffix are read
// from the markup text ("850+"), so swapping in Ahmed's real figures later
// needs no JS change. Reduced motion / no IntersectionObserver: the final
// number already in the markup is left untouched.
(function(){
  var els=document.querySelectorAll('.hero-stats b,.statsbar .stats b,.qstrip b');
  if(!els.length)return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(!('IntersectionObserver' in window))return;
  var items=[];
  els.forEach(function(b){
    var m=b.textContent.trim().match(/^([\d,]+)(.*)$/);
    if(!m)return;
    var target=parseInt(m[1].replace(/,/g,''),10);
    if(!isFinite(target))return;
    var grouped=m[1].indexOf(',')>-1, suffix=m[2]||'';
    b.setAttribute('role','img');
    b.setAttribute('aria-label',b.textContent.trim());
    var span=document.createElement('span');
    span.setAttribute('aria-hidden','true');
    span.textContent='0'+suffix;
    b.textContent='';b.appendChild(span);
    items.push({span:span,target:target,suffix:suffix,grouped:grouped,done:false});
  });
  if(!items.length)return;
  function fmt(n,grouped){return grouped?n.toLocaleString('en-US'):String(n);}
  function run(it){
    if(it.done)return;it.done=true;
    var dur=1400,t0=null;
    function frame(t){
      if(t0===null)t0=t;
      var p=Math.min((t-t0)/dur,1), e=1-Math.pow(1-p,3);
      it.span.textContent=fmt(Math.round(it.target*e),it.grouped)+it.suffix;
      if(p<1)requestAnimationFrame(frame);
      else it.span.textContent=fmt(it.target,it.grouped)+it.suffix;
    }
    requestAnimationFrame(frame);
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      items.forEach(function(it){if(it.span.parentNode===en.target)run(it);});
      io.unobserve(en.target);
    });
  },{threshold:0.4});
  els.forEach(function(b){io.observe(b);});
})();
