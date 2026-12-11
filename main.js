/* Al Hout Almasi v4.1 — performance fix. Vanilla JS, no libraries.
   No per-mousemove JS, no rAF loops, no cursor glow, no tilt/magnetic.
   Only cheap work: rAF-throttled scroll, one-shot reveal/counters. */
(function(){
"use strict";
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    $=function(s,c){return (c||document).querySelector(s)},
    $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

/* ---------- mobile menu: click toggles, link/Escape closes ---------- */
var burger=$(".burger"),menu=$("#mainNav");
if(burger&&menu){
  burger.addEventListener("click",function(){
    var open=menu.classList.toggle("open");
    burger.setAttribute("aria-expanded",open?"true":"false");
    burger.textContent=open?"\u2715":"\u2630";
  });
  menu.addEventListener("click",function(e){
    if(e.target.closest("a")){
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded","false");
      burger.textContent="\u2630";
    }
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&menu.classList.contains("open")){
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded","false");
      burger.textContent="\u2630";
      burger.focus();
    }
  });
  window.addEventListener("resize",function(){
    if(window.innerWidth>860&&menu.classList.contains("open")){
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded","false");
      burger.textContent="\u2630";
    }
  });
}

/* ---------- header shrink + scroll progress + back-to-top (rAF-throttled) ---------- */
var header=$("header"),bar=$("#progress i"),topBtn=$("#toTop"),ticking=false;
function onScroll(){
  var y=window.scrollY;
  if(header)header.classList.toggle("scrolled",y>24);
  if(bar){var h=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=(h>0?(y/h)*100:0)+"%";}
  if(topBtn)topBtn.classList.toggle("show",y>600);
  ticking=false;
}
window.addEventListener("scroll",function(){
  if(!ticking){ticking=true;requestAnimationFrame(onScroll);}
},{passive:true});
onScroll();
if(topBtn)topBtn.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"});});

/* floating WhatsApp/call buttons: fade out near the footer so they never cover footer text */
var floatBox=$(".float"),footerEl=$("footer");
if(floatBox&&footerEl&&"IntersectionObserver" in window){
  var fo=new IntersectionObserver(function(es){es.forEach(function(en){
    floatBox.classList.toggle("dim",en.isIntersecting);});},{rootMargin:"0px 0px -30px 0px"});
  fo.observe(footerEl);
}

/* ---------- scroll reveal: opacity + translateY(12px) once, then unobserve ---------- */
var revealEls=$$(".reveal");
function show(el){
  el.classList.add("in");
  el.addEventListener("transitionend",function h(){
    el.style.willChange="auto";
    el.removeEventListener("transitionend",h);
  });
}
if("IntersectionObserver" in window&&!reduce){
  var ro=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(!en.isIntersecting)return;
      var sibs=$$(".reveal",en.target.parentNode),i=sibs.indexOf(en.target);
      en.target.style.transitionDelay=(Math.min(i,5)*60)+"ms";
      en.target.style.willChange="opacity,transform";
      show(en.target);ro.unobserve(en.target);
    });
  },{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  revealEls.forEach(function(el){ro.observe(el);});
}else{revealEls.forEach(show);}

/* ---------- animated counters: once, rAF, no layout thrash ---------- */
function animateCount(el){
  /* v6.7: no count-up — screenshots caught mid-animation values (4.4/45).
     The final value is already in the HTML; just make sure it is exact. */
  var t=parseFloat(el.getAttribute("data-count")),dec=parseInt(el.getAttribute("data-dec")||"0",10);
  el.textContent=t.toFixed(dec);
}
var counters=$$("[data-count]");
if("IntersectionObserver" in window){
  var co=new IntersectionObserver(function(es){es.forEach(function(en){
    if(en.isIntersecting){animateCount(en.target);co.unobserve(en.target);}});},{threshold:.5});
  counters.forEach(function(el){co.observe(el);});
}else{counters.forEach(animateCount);}

/* ---------- gallery filters (projects page) ---------- */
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
      pageShown=PAGE_SIZE;applyPage();
    });
  });
}

/* ---------- gallery pagination (projects page) ---------- */
var PAGE_SIZE=24,pageShown=PAGE_SIZE;
function applyPage(){
  var masonry=document.querySelector(".masonry");
  if(!masonry)return;
  var vis=$$(".g-item").filter(function(it){return !it.classList.contains("hide");});
  vis.forEach(function(it,i){it.classList.toggle("pg-hide",i>=pageShown);});
  var gc=document.getElementById("galCount");
  if(gc){var ar=document.documentElement.lang==="ar";
    gc.textContent=ar?("عرض "+Math.min(pageShown,vis.length)+" من "+vis.length+" صورة")
      :("Showing "+Math.min(pageShown,vis.length)+" of "+vis.length+" photos");}
  var btn=document.getElementById("loadMore");
  if(btn)btn.hidden=vis.length<=pageShown;
}
if(document.querySelector(".masonry"))applyPage();
var loadMoreBtn=document.getElementById("loadMore");
if(loadMoreBtn)loadMoreBtn.addEventListener("click",function(){pageShown+=24;applyPage();});

/* ---------- reviews marquee: click toggles pause/play (hover pauses via CSS) ---------- */
$$("[data-marquee]").forEach(function(mq){
  var wrap=mq.closest("section")||mq.parentNode;
  var btn=wrap?wrap.querySelector(".marquee-toggle"):null;
  function setPaused(p){
    mq.classList.toggle("paused",p);
    if(btn){
      btn.setAttribute("aria-pressed",p?"true":"false");
      var label=p?btn.getAttribute("data-label-play"):btn.getAttribute("data-label-pause");
      if(label)btn.textContent=label;
    }
  }
  if(btn)btn.addEventListener("click",function(){setPaused(!mq.classList.contains("paused"));});
});

/* ---------- footer year ---------- */
var y=$("#year");if(y)y.textContent=new Date().getFullYear();

/* ---------- multi-step quote form -> WhatsApp (vanilla, no backend) ---------- */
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
      emailEl=$(".ms-email",form),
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
    /* keep the form in view on every step change: scroll the form itself
       into view (scroll-margin-top keeps it clear of the sticky header),
       then focus without scrolling so the page never jumps to the footer */
    if(form.scrollIntoView)form.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
    if(n>1){var f=$('.ms-step[data-step="'+n+'"] input, .ms-step[data-step="'+n+'"] button',form);
      if(f)f.focus({preventScroll:true});}
  }
  function updNext(){var b=$('.ms-step[data-step="1"] .ms-next',form);if(b)b.disabled=sel().length===0;}
  /* Advance from the current step; returns false when the step is invalid.
     Shared by Next buttons AND by Enter/submit on steps 1-2, so Enter never
     looks dead. */
  function advance(){
    if(cur===1){if(sel().length===0){err(1,true);return false;}}
    if(cur===2){
      var v=(phone.value||"").replace(/[\s\-()]/g,"");
      if(!/^(05\d{8}|\+9665\d{8}|9665\d{8})$/.test(v)){err(2,true);phone.focus();return false;}
    }
    if(cur<3){show(cur+1);return true;}
    return false;
  }
  opts.forEach(function(o){
    o.addEventListener("click",function(){
      o.classList.toggle("sel");
      o.setAttribute("aria-pressed",o.classList.contains("sel")?"true":"false");
      updNext();
    });
  });
  $$(".ms-next",form).forEach(function(b){
    b.addEventListener("click",function(){advance();});
  });
  $$(".ms-back",form).forEach(function(b){b.addEventListener("click",function(){show(cur-1);});});
  try{
    var qs=new URLSearchParams(window.location.search);
    var pre=qs.get("service"),preList=(qs.get("services")||"").split(",").filter(Boolean);
    if(pre)preList.push(pre);
    if(preList.length){opts.forEach(function(o){
      if(preList.indexOf(o.getAttribute("data-key"))>-1){o.classList.add("sel");o.setAttribute("aria-pressed","true");}
    });updNext();}
    var estTxt=qs.get("est");
    if(estTxt&&msgEl){msgEl.value=estTxt;}
  }catch(e){}
  form.addEventListener("submit",function(e){
    e.preventDefault();
    if(cur<3){advance();return;} /* Enter on step 1/2 advances, it is not dead */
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
    var a=(addrEl.value||"").trim(),m=(msgEl.value||"").trim(),em=(emailEl.value||"").trim();
    if(em)lines.push(isAr?"البريد الإلكتروني: "+em:"Email: "+em);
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

/* ---- v4.2: pool cost estimator (no prices — summary only) ---- */
(function(){
  var est=document.querySelector("[data-estimator]");
  if(!est)return;
  var isAr=est.getAttribute("data-lang")==="ar";
  var len=est.querySelector(".est-len"),wid=est.querySelector(".est-wid"),dep=est.querySelector(".est-dep");
  var areaVal=est.querySelector(".est-area-val"),sumText=est.querySelector(".est-sum-text"),
      clampNote=est.querySelector(".est-clamp-note");
  var send=est.querySelector(".est-send");
  var unit=isAr?" م":" m",unit2=isAr?" م²":" m²",sep=isAr?"، ":", ";
  function clamp(v,min,max){v=parseFloat(v);if(isNaN(v))v=min;return Math.min(max,Math.max(min,v));}
  function summary(){
    var type=est.querySelector('input[name="est-type"]:checked');
    var tLabel=type?type.getAttribute("data-label"):"";
    var shape=est.querySelector('input[name="est-shape"]:checked');
    var sLabel=shape?shape.getAttribute("data-label"):"";
    var rawL=parseFloat(len.value),rawW=parseFloat(wid.value),rawD=dep?parseFloat(dep.value):1.5;
    var l=clamp(len.value,3,30),w=clamp(wid.value,2,15),d=dep?clamp(dep.value,0.8,3):1.5;
    var area=Math.round(l*w*10)/10;
    var vol=Math.round(area*d*10)/10;
    var extras=[];
    est.querySelectorAll('.est-extra input:checked').forEach(function(c){extras.push(c.getAttribute("data-label"));});
    var noEx=isAr?"بدون إضافات":"No extras";
    var volTxt=isAr?("، ≈"+vol+" م³ ماء بعمق "+d+" م"):(", ≈"+vol+" m³ water at "+d+" m depth");
    sumText.textContent=tLabel+(sLabel?" — "+sLabel:"")+" — "+l+unit+" × "+w+unit+" ("+area+unit2+volTxt+") — "+(extras.length?extras.join(sep):noEx);
    if(areaVal)areaVal.textContent=area+unit2;
    var volVal=est.querySelector(".est-vol-val");
    if(volVal)volVal.textContent=vol+(isAr?" م³":" m³");
    if(clampNote){
      var msgs=[];
      if(!isNaN(rawL)&&rawL!==l)msgs.push(isAr?"الطول الأقصى 30 م":"max length 30 m");
      if(!isNaN(rawW)&&rawW!==w)msgs.push(isAr?"العرض الأقصى 15 م":"max width 15 m");
      if(dep&&!isNaN(rawD)&&rawD!==d)msgs.push(isAr?"العمق الأقصى 3 م":"max depth 3 m");
      if(msgs.length){clampNote.textContent=(isAr?"ملاحظة: تم تعديل القيمة المدخلة — ":"Note: your value was adjusted — ")+msgs.join(isAr?"، ":", ");clampNote.hidden=false;}
      else{clampNote.hidden=true;}
    }
    return {type:type?type.value:"",tLabel:tLabel,l:l,w:w,d:d,area:area,vol:vol,extras:extras};
  }
  function syncSel(){
    est.querySelectorAll(".est-type").forEach(function(l){
      l.classList.toggle("sel",!!l.querySelector("input:checked"));
    });
    est.querySelectorAll(".est-extra").forEach(function(l){
      l.classList.toggle("sel",!!l.querySelector("input:checked"));
    });
    summary();
  }
  est.addEventListener("change",syncSel);
  est.addEventListener("input",summary);
  send.addEventListener("click",function(){
    summary();
    var services=["pools"];
    est.querySelectorAll('.est-extra input:checked').forEach(function(c){services.push(c.getAttribute("data-service"));});
    var form=document.querySelector("[data-quote-form]");
    if(form){
      /* v7.0: never wipe data the user already typed. Reset to step 1
         only when the form is pristine (no user-entered values in any
         text field). Otherwise go to step 1 with the form's own Back
         buttons, which move a step without clearing any field. */
      var fields=Array.prototype.slice.call(form.querySelectorAll("input,textarea"));
      var hasData=fields.some(function(el){
        if(el.tagName==="TEXTAREA")return !!(el.value||"").trim();
        var t=(el.type||"").toLowerCase();
        return (t==="text"||t==="tel"||t==="email")&&!!(el.value||"").trim();
      });
      var doneBox=form.querySelector(".ms-done");
      if(!hasData||(doneBox&&!doneBox.hidden)){
        var rs=form.querySelector(".ms-reset");
        if(rs)rs.click(); /* reset to step 1 */
      }else{
        var curEl=form.querySelector(".ms-step.on");
        var curN=curEl?parseInt(curEl.getAttribute("data-step"),10):1;
        for(var s=curN;s>1;s--){
          var backBtn=form.querySelector('.ms-step[data-step="'+s+'"] .ms-back');
          if(!backBtn)break;
          backBtn.click();
        }
      }
      services.forEach(function(k){
        var o=form.querySelector('.ms-opt[data-key="'+k+'"]');
        if(o&&!o.classList.contains("sel"))o.click();
      });
      var msg=form.querySelector(".ms-msg");
      if(msg){
        if(!(msg.value||"").trim()){msg.value=sumText.textContent;}
        /* keep a note the user already typed; append the summary instead
           of overwriting it, and never append the same summary twice */
        else if(msg.value.indexOf(sumText.textContent)===-1){msg.value=msg.value.replace(/\s+$/,"")+"\n"+sumText.textContent;}
      }
      if(form.scrollIntoView)form.scrollIntoView({behavior:"smooth",block:"start"});
      var first=form.querySelector('.ms-opt[data-key="pools"]');
      if(first&&first.focus)first.focus({preventScroll:true});
      return;
    }
    var qs=new URLSearchParams();
    qs.set("services",services.join(","));
    qs.set("est",sumText.textContent);
    var cBase=location.pathname.indexOf("/en/")===0?"/en/contact/?":"/contact/?";
    window.location.href=cBase+qs.toString();
  });
  syncSel();
})();

/* ---- v4.2: gallery lightbox (works with slots now, real photos later) ---- */
(function(){
  var lb=document.getElementById("lightbox");
  if(!lb)return;
  var img=lb.querySelector(".lb-img"),empty=lb.querySelector(".lb-empty"),
      emptyTxt=lb.querySelector(".lb-empty-txt"),cap=lb.querySelector(".lb-cap"),
      count=lb.querySelector(".lb-count");
  var isAr=document.documentElement.lang==="ar";
  var items=Array.prototype.slice.call(document.querySelectorAll(".g-item"));
  if(!items.length)return;
  var cur=0,lastFocus=null,startX=0;
  function data(item){
    var im=item.querySelector(".slot-img");
    var fc=item.querySelector("figcaption");
    var src=im?(im.getAttribute("data-full")||im.getAttribute("src")):"";
    var real=src&&src.indexOf("data:")!==0;
    return {src:real?src:null,alt:im?im.getAttribute("alt"):"",cap:fc?Array.prototype.slice.call(fc.querySelectorAll("b,span,i")).map(function(e){return e.textContent.trim();}).filter(Boolean).join(" "):""};
  }
  function show(i){
    var n=items.length;
    if(!n)return;
    var j=((i%n)+n)%n;
    /* v7.0: navigating past the loaded grid page auto-loads the next
       page through the existing Load more button (same applyPage logic). */
    var lm=document.getElementById("loadMore"),guard=0;
    while(guard++<20){
      var loaded=items.filter(function(it){return !it.classList.contains("pg-hide");}).length;
      if(j<loaded||loaded>=n||!lm)break;
      lm.click();
    }
    cur=j;
    var d=data(items[cur]);
    if(d.src){img.src=d.src;img.alt=d.alt;img.style.display="";empty.hidden=true;}
    else{img.removeAttribute("src");img.style.display="none";empty.hidden=false;emptyTxt.textContent=d.alt||"";}
    cap.textContent=(d.cap||d.alt||"");
    count.textContent=(cur+1)+" / "+items.length;
  }
  /* v7.0: the lightbox lists every item matching the current filter,
     ignoring pagination (.pg-hide) but respecting the filter (.hide),
     so it no longer stops at photo 24. */
  function filteredItems(){return Array.prototype.slice.call(document.querySelectorAll(".g-item:not(.hide)"));}
  function open(item){
    items=filteredItems();
    if(!items.length)return;
    var i=items.indexOf(item);
    lastFocus=document.activeElement;
    lb.hidden=false;
    requestAnimationFrame(function(){lb.classList.add("open");});
    document.body.style.overflow="hidden";
    show(i<0?0:i);
    var c=lb.querySelector(".lb-close");if(c)c.focus();
  }
  function close(){
    lb.classList.remove("open");document.body.style.overflow="";
    setTimeout(function(){lb.hidden=true;},300);
    if(lastFocus&&lastFocus.focus)lastFocus.focus();
  }
  items.forEach(function(item,i){
    var slot=item.querySelector(".photo-slot");
    if(!slot)return;
    slot.setAttribute("tabindex","0");slot.setAttribute("role","button");
    slot.addEventListener("click",function(){open(item);});
    slot.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){e.preventDefault();open(item);}
    });
  });
  lb.querySelector(".lb-close").addEventListener("click",close);
  lb.querySelector(".lb-prev").addEventListener("click",function(){show(cur-1);});
  lb.querySelector(".lb-next").addEventListener("click",function(){show(cur+1);});
  lb.addEventListener("click",function(e){if(e.target===lb)close();});
  document.addEventListener("keydown",function(e){
    if(lb.hidden)return;
    if(e.key==="Escape")close();
    else if(e.key==="ArrowLeft")show(isAr?cur+1:cur-1);
    else if(e.key==="ArrowRight")show(isAr?cur-1:cur+1);
  });
  lb.addEventListener("touchstart",function(e){startX=e.touches[0].clientX;},{passive:true});
  lb.addEventListener("touchend",function(e){
    var dx=e.changedTouches[0].clientX-startX;
    if(Math.abs(dx)>40)show(dx<0?(isAr?cur-1:cur+1):(isAr?cur+1:cur-1));
  },{passive:true});
})();

/* ---- v4.3: before/after slider (pointer drag + buttons + keyboard) ---- */
(function(){
  var bas=document.querySelectorAll("[data-ba]");
  if(!bas.length)return;
  var isAr=document.documentElement.lang==="ar";
  bas.forEach(function(ba){
    var handle=ba.querySelector(".ba-handle");
    var x=50;
    function set(v){
      x=Math.max(5,Math.min(95,v));
      ba.style.setProperty("--ba-x",x+"%");
      if(handle)handle.setAttribute("aria-valuenow",String(Math.round(x)));
    }
    function fromEvent(e){
      var r=ba.getBoundingClientRect();
      var px=(e.clientX-r.left)/r.width*100;
      set(isAr?100-px:px);
    }
    var dragging=false;
    ba.addEventListener("pointerdown",function(e){
      dragging=true;
      try{ba.setPointerCapture(e.pointerId);}catch(_){}
      fromEvent(e);
    });
    ba.addEventListener("pointermove",function(e){if(dragging)fromEvent(e);});
    ["pointerup","pointercancel"].forEach(function(ev){
      ba.addEventListener(ev,function(){dragging=false;});
    });
    /* v7.0: the preset buttons sit in the .ba-btns sibling AFTER each
       slider, not inside it (ba.querySelectorAll would bind zero
       buttons), and all sliders share one parent, so scope to the
       slider's own following .ba-btns, falling back to buttons inside. */
    var btnWrap=(ba.nextElementSibling&&ba.nextElementSibling.classList&&ba.nextElementSibling.classList.contains("ba-btns"))?ba.nextElementSibling:ba;
    btnWrap.querySelectorAll("[data-ba-set]").forEach(function(b){
      b.addEventListener("click",function(){set(parseFloat(b.getAttribute("data-ba-set")));});
    });
    if(handle){
      handle.addEventListener("keydown",function(e){
        var d=isAr?-1:1;
        if(e.key==="ArrowLeft"){e.preventDefault();set(x-5*d);}
        else if(e.key==="ArrowRight"){e.preventDefault();set(x+5*d);}
        else if(e.key==="Home"){e.preventDefault();set(5);}
        else if(e.key==="End"){e.preventDefault();set(95);}
      });
    }
    set(50);
  });
})();

/* ---- v4.3: hero video — play only while visible (no-op until a video src is set) ---- */
(function(){
  var hv=document.querySelector(".hero-video");
  if(!hv)return;
  if(!hv.getAttribute("src")&&!hv.querySelector("source"))return; /* no video yet */
  function play(){var p=hv.play();if(p&&p.catch)p.catch(function(){});}
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting)play();else hv.pause();});
    },{threshold:.1}).observe(hv);
  }else{play();}
  document.addEventListener("visibilitychange",function(){
    if(document.hidden)hv.pause();else play();
  });
})();

/* ---- v5: hero headline word-by-word fade-up ---- */
(function(){
  var h1=document.querySelector('.hero h1');
  if(!h1||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var i=0;
  function split(node){
    if(node.nodeType===3){
      var frag=document.createDocumentFragment();
      node.textContent.split(/\s+/).filter(Boolean).forEach(function(w){
        var s=document.createElement('span');s.className='w';s.textContent=w;
        s.style.animationDelay=(i*0.08)+'s';i++;frag.appendChild(s);
        frag.appendChild(document.createTextNode(' '));
      });
      node.parentNode.replaceChild(frag,node);
    }else if(node.nodeType===1){
      Array.prototype.slice.call(node.childNodes).forEach(split);
    }
  }
  Array.prototype.slice.call(h1.childNodes).forEach(split);
})();
/* ---- v5: pool visualizer (length/width/depth -> SVG sketch + WhatsApp) ---- */
(function(){
  var len=document.getElementById('viz-len');if(!len)return;
  var wid=document.getElementById('viz-wid'),dep=document.getElementById('viz-dep'),
      pool=document.getElementById('viz-pool'),lt=document.getElementById('viz-len-t'),
      wt=document.getElementById('viz-wid-t'),out=document.getElementById('viz-out'),
      wa=document.getElementById('viz-wa'),note=document.getElementById('viz-note'),
      ar=document.documentElement.lang==='ar';
  function upd(){
    var rawL=parseFloat(len.value),rawW=parseFloat(wid.value),rawD=parseFloat(dep.value);
    var L=Math.max(2,Math.min(25,rawL||8)),
        W=Math.max(2,Math.min(15,rawW||4)),
        D=Math.max(0.8,Math.min(3,rawD||1.5));
    var pw=40+ (L/25)*260, ph=30+(W/15)*110;
    pool.setAttribute('x',String(200-pw/2));pool.setAttribute('y',String(125-ph/2));
    pool.setAttribute('width',String(pw));pool.setAttribute('height',String(ph));
    /* v6.7: shape selector redraws the pool — rectangle (square corners),
       freeform (fully rounded, organic), plunge (small, soft corners). */
    var shapeEl=document.querySelector('input[name="viz-shape"]:checked');
    var shape=shapeEl?shapeEl.value:'rectangle';
    if(shape==='freeform'){pool.setAttribute('rx',String(Math.max(24,Math.round(ph/2))));}
    else if(shape==='plunge'){pool.setAttribute('rx','26');}
    else{pool.setAttribute('rx','12');}
    if(note){
      var msgs=[];
      if(!isNaN(rawL)&&(rawL<2||rawL>25))msgs.push(ar?'الطول 2–25 م':'length 2–25 m');
      if(!isNaN(rawW)&&(rawW<2||rawW>15))msgs.push(ar?'العرض 2–15 م':'width 2–15 m');
      if(!isNaN(rawD)&&(rawD<0.8||rawD>3))msgs.push(ar?'العمق 0.8–3 م':'depth 0.8–3 m');
      if(msgs.length){note.textContent=(ar?'ملاحظة: تم تعديل المقاس إلى الحد المسموح — ':'Note: size adjusted to the allowed range — ')+msgs.join(ar?'، ':', ');note.hidden=false;}
      else{note.hidden=true;}
    }
    var u=ar?' م':' m';
    lt.textContent=L+u; wt.textContent=W+u;
    var area=(L*W).toFixed(1), vol=(L*W*D).toFixed(1);
    out.textContent=ar?('المساحة: '+area+' م² — حجم الماء: '+vol+' م³')
                     :('Area: '+area+' m² — Water volume: '+vol+' m³');
    var msg=ar?('السلام عليكم، أريد الاستفسار عن مسبح بمقاس '+L+' × '+W+' متر وعمق '+D+' متر.')
              :('Hello, I would like to ask about a pool sized '+L+' x '+W+' m, depth '+D+' m.');
    wa.href='https://wa.me/966546565214?text='+encodeURIComponent(msg);
  }
  [len,wid,dep].forEach(function(el){el.addEventListener('input',upd);});
  Array.prototype.slice.call(document.querySelectorAll('input[name="viz-shape"]')).forEach(function(el){el.addEventListener('change',upd);});
  Array.prototype.slice.call(document.querySelectorAll('.viz-shapes .est-type')).forEach(function(l){
    l.addEventListener('click',function(){
      document.querySelectorAll('.viz-shapes .est-type').forEach(function(x){x.classList.toggle('sel',x===l);});
    });
  });
  upd();
})();
/* ---- v5: maintenance reminder -> WhatsApp (no backend storage) ---- */
(function(){
  var f=document.getElementById('remind-form');if(!f)return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var name=document.getElementById('remind-name').value.trim(),
        ph=document.getElementById('remind-phone').value.trim(),
        ar=document.documentElement.lang==='ar';
    var msg=ar?('السلام عليكم، أنا '+name+'، رقم واتساب: '+ph+' — أريد تذكيراً دورياً بصيانة المسبح.')
              :('Hello, I am '+name+', WhatsApp: '+ph+' — I would like a periodic pool maintenance reminder.');
    window.open('https://wa.me/966546565214?text='+encodeURIComponent(msg),'_blank','noopener');
  });
})();

/* ---- v6.7: seasonal banner follows the calendar ---- */
(function(){
  var b=document.querySelector('.season-banner b');
  if(!b)return;
  var m=new Date().getMonth()+1, ar=document.documentElement.lang==='ar';
  if(m>=3&&m<=9){
    b.textContent=ar?'☀️ موسم الصيف — احجز معاينتك المجانية مبكراً':'☀️ Summer season — book your free survey early';
  }
})();

/* ---- v6.8: gallery Night filter (data-night="1", keeps data-cat intact) ---- */
(function(){
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
  var PAGE=24;
  function nightApply(){
    var vis=$$(".g-item").filter(function(it){return !it.classList.contains("hide");});
    vis.forEach(function(it,i){it.classList.toggle("pg-hide",i>=PAGE);});
    var gc=document.getElementById("galCount");
    if(gc){var ar=document.documentElement.lang==="ar";
      gc.textContent=ar?("عرض "+Math.min(PAGE,vis.length)+" من "+vis.length+" صورة")
        :("Showing "+Math.min(PAGE,vis.length)+" of "+vis.length+" photos");}
    var btn=document.getElementById("loadMore");
    if(btn)btn.hidden=vis.length<=PAGE;
  }
  $$(".chip").forEach(function(chip){
    chip.addEventListener("click",function(){
      if(chip.getAttribute("data-filter")!=="night")return;
      $$(".g-item").forEach(function(item){
        item.classList.toggle("hide",item.getAttribute("data-night")!=="1");
      });
      nightApply();
    });
  });
})();

/* ---- v6.8: 60-second pool quiz ---- */
(function(){
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
  $$("[data-quiz]").forEach(function(qz){
    var lang=qz.getAttribute("data-lang")||"ar", isAr=lang==="ar",
        steps=$$(".quiz-step",qz), back=qz.querySelector(".quiz-back"),
        done=qz.querySelector(".quiz-done"), sum=qz.querySelector(".quiz-sum"),
        wa=qz.querySelector(".quiz-wa"), prog=qz.querySelector(".quiz-step-label"),
        bar=qz.querySelector(".quiz-bar i"), cur=1, ans={};
    var labels=isAr?["نوع المسبح","المقاس","الحي"]:["Pool type","Size","Area"];
    var runId=0; /* v7.0: invalidates a pending auto-advance when the user goes back or restarts */
    /* v7.0: one recommendation sentence, built ONLY from the site's own
       comparison-table "Best for" line for the chosen pool type, plus the
       area the user picked. Exact advice needs a free survey. */
    var bestFor=isAr?{
      "أوفرفلو":"الفلل الفاخرة والمساحات الواسعة",
      "إنفنتي":"الفلل ذات الإطلالة المفتوحة والمرتفعات",
      "سكمرات":"جميع المساحات والميزانيات العملية"
    }:{
      "Overflow":"Luxury villas and wide spaces",
      "Infinity":"Villas with an open view or elevated site",
      "Skimmer":"Every space and practical budget"
    };
    var recEl=null;
    function recommendation(){
      var type=(ans[1]||"").trim(),best=bestFor[type],area=(ans[3]||"").trim();
      if(!best)return "";
      if(isAr){
        var areaTxt=area.indexOf("حي")===0?area:("حي "+area);
        return "توصيتنا: مسبح "+type+" هو الأنسب ل"+best+"، وهو خيار مناسب لمساحتك في "+areaTxt+"، لكن التوصية الدقيقة تحتاج معاينة مجانية.";
      }
      var aTxt=area==="Another area in Madinah"?"another area in Madinah":area;
      var art=/^[AEIOUaeiou]/.test(type)?"an":"a";
      return "Recommendation: "+art+" "+type+" pool is best for "+best+", a good match for your space in "+aTxt+", but exact advice needs a free survey.";
    }
    function show(n){
      cur=n;
      steps.forEach(function(s){s.classList.toggle("on",+s.getAttribute("data-qstep")===n);});
      /* v7.0: arriving on a step (again) re-enables its options so an
         answer can still be changed via Back; the 220 ms window itself
         stays locked by the data-answered guard in the click handler. */
      var stepEl=qz.querySelector('.quiz-step[data-qstep="'+n+'"]');
      if(stepEl){
        stepEl.removeAttribute("data-answered");
        $$(".quiz-opt",stepEl).forEach(function(o){o.disabled=false;});
      }
      if(back)back.hidden=(n<=1);
      if(prog)prog.textContent=isAr?("الخطوة "+n+" من 3"):("Step "+n+" of 3");
      if(bar)bar.style.width=Math.round(n/3*100)+"%";
    }
    $$(".quiz-opt",qz).forEach(function(b){
      b.addEventListener("click",function(){
        var step=b.closest(".quiz-step"), n=+step.getAttribute("data-qstep");
        /* v7.0: one answer per step. Lock the step's buttons at once so a
           second click inside the 220 ms auto-advance window cannot
           schedule a second finish timeout. */
        if(step.getAttribute("data-answered")==="1")return;
        step.setAttribute("data-answered","1");
        $$(".quiz-opt",step).forEach(function(o){o.disabled=true;});
        $$(".quiz-opt",step).forEach(function(o){o.classList.remove("sel");o.setAttribute("aria-pressed","false");});
        b.classList.add("sel");b.setAttribute("aria-pressed","true");
        ans[n]=b.getAttribute("data-qlabel")||b.textContent.trim();
        var myRun=++runId;
        setTimeout(function(){
          if(myRun!==runId)return;
          if(n<3){show(n+1);return;}
          steps.forEach(function(s){s.classList.remove("on");});
          if(back)back.hidden=true;
          if(prog)prog.textContent=isAr?"اكتملت الإجابات":"All done";
          if(bar)bar.style.width="100%";
          var lines=isAr?["السلام عليكم، أريد الاستفسار عن مسبح."]:["Hello, I would like to ask about a pool."];
          for(var i=1;i<=3;i++){lines.push(labels[i-1]+": "+ans[i]);}
          if(sum){
            sum.textContent="";
            lines.slice(1).forEach(function(l,i){
              if(i>0)sum.appendChild(document.createElement("br"));
              sum.appendChild(document.createTextNode(l));
            });
          }
          /* v7.0: one recommendation sentence under the echoed answers
             (element created here so no HTML change is needed). */
          var recTxt=recommendation();
          if(recTxt){
            if(!recEl){
              recEl=document.createElement("p");
              recEl.className="quiz-rec";
              if(sum&&sum.parentNode)sum.parentNode.insertBefore(recEl,sum.nextSibling);
              else if(done)done.insertBefore(recEl,done.firstChild);
            }
            recEl.textContent=recTxt;
          }
          if(wa)wa.href="https://wa.me/966546565214?text="+encodeURIComponent(lines.join("\n"));
          if(done){done.hidden=false;if(done.scrollIntoView)done.scrollIntoView({behavior:"smooth",block:"center"});}
        },220);
      });
    });
    if(back)back.addEventListener("click",function(){if(cur>1){runId++;show(cur-1);}});
    var rs=qz.querySelector(".quiz-restart");
    if(rs)rs.addEventListener("click",function(){
      runId++;ans={};done.hidden=true;
      $$(".quiz-opt",qz).forEach(function(o){o.classList.remove("sel");o.setAttribute("aria-pressed","false");o.disabled=false;});
      $$(".quiz-step",qz).forEach(function(s){s.removeAttribute("data-answered");});
      show(1);
    });
    show(1);
  });
})();
