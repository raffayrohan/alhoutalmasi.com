/* Al Hout Almasi v3 — vanilla JS, no libraries. ~7KB. */
(function(){
"use strict";
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    fine=window.matchMedia("(pointer: fine)").matches,
    $=function(s,c){return (c||document).querySelector(s)},
    $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

/* mobile menu */
var burger=$(".burger"),menu=$("#mainNav");
if(burger&&menu){
  burger.addEventListener("click",function(){
    var open=menu.classList.toggle("open");
    burger.setAttribute("aria-expanded",open?"true":"false");
    burger.textContent=open?"✕":"☰";
  });
  menu.addEventListener("click",function(e){
    if(e.target.tagName==="A"){menu.classList.remove("open");burger.setAttribute("aria-expanded","false");burger.textContent="☰";}
  });
}

/* header shrink + scroll progress + back-to-top */
var header=$("header"),bar=$("#progress i"),topBtn=$("#toTop");
function onScroll(){
  var y=window.scrollY;
  if(header)header.classList.toggle("scrolled",y>24);
  if(bar){var h=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=(h>0?(y/h)*100:0)+"%";}
  if(topBtn)topBtn.classList.toggle("show",y>600);
}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
if(topBtn)topBtn.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"});});

/* scroll reveal with stagger (delay by position among siblings) */
var revealEls=$$(".reveal");
function show(el){el.classList.add("in");}
if("IntersectionObserver" in window&&!reduce){
  var ro=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(!en.isIntersecting)return;
      var sibs=$$(".reveal",en.target.parentNode),i=sibs.indexOf(en.target);
      en.target.style.transitionDelay=(Math.min(i,5)*70)+"ms";
      show(en.target);ro.unobserve(en.target);
    });
  },{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  revealEls.forEach(function(el){ro.observe(el);});
}else{revealEls.forEach(show);}

/* animated counters */
function animateCount(el){
  var t=parseFloat(el.getAttribute("data-count")),dec=parseInt(el.getAttribute("data-dec")||"0",10),dur=1400,st=null;
  if(reduce){el.textContent=t.toFixed(dec);return;}
  function step(ts){if(!st)st=ts;var p=Math.min((ts-st)/dur,1),e=1-Math.pow(1-p,3);
    el.textContent=(t*e).toFixed(dec);if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}
var counters=$$("[data-count]");
if("IntersectionObserver" in window){
  var co=new IntersectionObserver(function(es){es.forEach(function(en){
    if(en.isIntersecting){animateCount(en.target);co.unobserve(en.target);}});},{threshold:.5});
  counters.forEach(function(el){co.observe(el);});
}else{counters.forEach(animateCount);}

/* pause hero waves + slot shimmer when off-screen */
if("IntersectionObserver" in window){
  var po=new IntersectionObserver(function(es){es.forEach(function(en){
    en.target.classList.toggle("paused",!en.isIntersecting);});});
  [".waves",".hero-art"].forEach(function(s){var n=$(s);if(n)po.observe(n);});
  var so=new IntersectionObserver(function(es){es.forEach(function(en){
    en.target.classList.toggle("paused",!en.isIntersecting);});});
  $$(".photo-slot").forEach(function(el){so.observe(el);});
}

/* premium tilt on cards (desktop pointer only) */
if(fine&&!reduce){
  $$(".tilt").forEach(function(card){
    card.addEventListener("mousemove",function(e){
      var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.transform="perspective(900px) rotateY("+(x*5)+"deg) rotateX("+(-y*5)+"deg) translateY(-6px)";
    });
    card.addEventListener("mouseleave",function(){card.style.transform="";});
  });
  /* magnetic gold buttons */
  $$(".btn-gold,.nav .cta").forEach(function(btn){
    btn.addEventListener("mousemove",function(e){
      var r=btn.getBoundingClientRect();
      btn.style.transform="translate("+((e.clientX-r.left-r.width/2)*.14)+"px,"+((e.clientY-r.top-r.height/2)*.22)+"px)";
    });
    btn.addEventListener("mouseleave",function(){btn.style.transform="";});
  });
  /* cursor glow follows the mouse */
  var glow=$("#glow");
  if(glow){
    var gx=0,gy=0,tx=0,ty=0,on=false;
    document.addEventListener("mousemove",function(e){tx=e.clientX;ty=e.clientY;
      if(!on){gx=tx;gy=ty;on=true;glow.classList.add("on");}});
    (function loop(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;
      glow.style.transform="translate("+(gx-170)+"px,"+(gy-170)+"px)";requestAnimationFrame(loop);})();
  }
}

/* gallery filters (projects page) */
var chips=$$(".chip");
if(chips.length){
  chips.forEach(function(chip){
    chip.addEventListener("click",function(){
      chips.forEach(function(c){c.classList.remove("on");c.setAttribute("aria-pressed","false");});
      chip.classList.add("on");chip.setAttribute("aria-pressed","true");
      var f=chip.getAttribute("data-filter");
      $$(".g-item").forEach(function(item){
        item.classList.toggle("hide",!(f==="all"||item.getAttribute("data-cat")===f));
      });
    });
  });
}

/* footer year */
var y=$("#year");if(y)y.textContent=new Date().getFullYear();

/* multi-step quote form -> WhatsApp (v4, vanilla, no backend) */
$$("[data-quote-form]").forEach(function(form){
  var lang=form.getAttribute("data-lang")||"ar",
      isAr=lang==="ar",
      steps=$$(".ms-step",form),
      prog=$$(".ms-progress li",form),
      opts=$$(".ms-opt",form),
      phone=$(".ms-phone",form),
      nameEl=$(".ms-name",form),
      cityEl=$(".ms-city",form),
      addrEl=$(".ms-addr",form),
      msgEl=$(".ms-msg",form),
      doneBox=$(".ms-done",form),
      cur=1;
  function sel(){return opts.filter(function(o){return o.classList.contains("sel");});}
  function err(n,show){var s=$('.ms-step[data-step="'+n+'"] .ms-err',form);if(s)s.hidden=!show;}
  function show(n){
    cur=n;
    steps.forEach(function(s){s.classList.toggle("on",+s.getAttribute("data-step")===n);});
    prog.forEach(function(li,i){
      li.classList.toggle("on",i+1===n);
      li.classList.toggle("done",i+1<n);
    });
    err(n,false);
    if(n>1){var f=$('.ms-step[data-step="'+n+'"] input, .ms-step[data-step="'+n+'"] button',form);
      if(f)f.focus({preventScroll:true});}
  }
  function updNext(){var b=$('.ms-step[data-step="1"] .ms-next',form);if(b)b.disabled=sel().length===0;}
  opts.forEach(function(o){
    o.addEventListener("click",function(){
      o.classList.toggle("sel");
      o.setAttribute("aria-pressed",o.classList.contains("sel")?"true":"false");
      updNext();
    });
  });
  $$(".ms-next",form).forEach(function(b){
    b.addEventListener("click",function(){
      if(cur===1){if(sel().length===0){err(1,true);return;}}
      if(cur===2){
        var v=(phone.value||"").replace(/[\s\-()]/g,"");
        if(!/^(05\d{8}|\+9665\d{8}|9665\d{8})$/.test(v)){err(2,true);phone.focus();return;}
      }
      show(cur+1);
    });
  });
  $$(".ms-back",form).forEach(function(b){b.addEventListener("click",function(){show(cur-1);});});
  try{
    var pre=new URLSearchParams(window.location.search).get("service");
    if(pre){opts.forEach(function(o){
      if(o.getAttribute("data-key")===pre){o.classList.add("sel");o.setAttribute("aria-pressed","true");}
    });updNext();}
  }catch(e){}
  form.addEventListener("submit",function(e){
    e.preventDefault();
    if(!(nameEl.value||"").trim()||!(cityEl.value||"").trim()){err(3,true);return;}
    var lines=isAr?
      ["السلام عليكم، أرغب بعرض سعر.",
       "الخدمة: "+sel().map(function(o){return o.getAttribute("data-value");}).join("، "),
       "الجوال: "+phone.value.trim(),
       "الاسم: "+nameEl.value.trim(),
       "المدينة / الحي: "+cityEl.value.trim()]:
      ["Hello, I would like a quotation.",
       "Service: "+sel().map(function(o){return o.getAttribute("data-value");}).join(", "),
       "Phone: "+phone.value.trim(),
       "Name: "+nameEl.value.trim(),
       "City / District: "+cityEl.value.trim()];
    var a=(addrEl.value||"").trim(),m=(msgEl.value||"").trim();
    if(a)lines.push(isAr?"العنوان: "+a:"Address: "+a);
    if(m)lines.push(isAr?"ملاحظات: "+m:"Notes: "+m);
    window.open("https://wa.me/966546565214?text="+encodeURIComponent(lines.join("\n")),"_blank");
    steps.forEach(function(s){s.classList.remove("on");});
    var pr=$(".ms-progress",form);if(pr)pr.style.display="none";
    doneBox.hidden=false;
    if(doneBox.scrollIntoView)doneBox.scrollIntoView({behavior:reduce?"auto":"smooth",block:"center"});
  });
  var rs=$(".ms-reset",form);
  if(rs)rs.addEventListener("click",function(){
    form.reset();
    opts.forEach(function(o){o.classList.remove("sel");o.setAttribute("aria-pressed","false");});
    var pr=$(".ms-progress",form);if(pr)pr.style.display="";
    doneBox.hidden=true;updNext();show(1);
  });
  updNext();
});
})();
