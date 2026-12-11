// v8.2 — burger, quote form (3 steps -> WhatsApp), estimator, before/after note
(function(){
document.documentElement.classList.add('js');
// reveal-on-scroll
(function(){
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
      if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}
    });
  },{threshold:0.12,rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(el){io.observe(el);});
})();
// accordion (technical services)
document.querySelectorAll('.svc.acc').forEach(function(acc){
  var head=acc.querySelector('.svc-head'),body=acc.querySelector('.svc-body');
  if(!head||!body)return;
  head.addEventListener('click',function(){
    var isOpen=acc.classList.contains('open');
    var sec=acc.closest('section');
    var scope=sec?sec.querySelectorAll('.svc.acc'):document.querySelectorAll('.svc.acc');
    scope.forEach(function(o){o.classList.remove('open');var h=o.querySelector('.svc-head');if(h)h.setAttribute('aria-expanded','false');});
    if(!isOpen){acc.classList.add('open');head.setAttribute('aria-expanded','true');}
  });
});
var b=document.querySelector('.burger'),n=document.getElementById('mainNav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});}
// quote forms (homepage + contact share .quote-form)
document.querySelectorAll('.quote-form').forEach(function(form){
  var steps=form.querySelectorAll('.qstep'),cur=0;
  function show(i){steps.forEach(function(s,j){s.classList.toggle('on',j===i);});cur=i;}
  show(0);
  form.querySelectorAll('[data-next]').forEach(function(btn){btn.addEventListener('click',function(){
    if(cur===0){var any=form.querySelectorAll('.checks input:checked').length;var e=form.querySelector('.err-svc');if(!any){if(e)e.style.display='block';return;}if(e)e.style.display='none';}
    if(cur===1){var ph=form.querySelector('input[name=phone]');var e=form.querySelector('.err-phone');if(!/^05\d{8}$/.test(ph.value.trim())){if(e)e.style.display='block';return;}if(e)e.style.display='none';}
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
    var svcs=[];form.querySelectorAll('.checks input:checked').forEach(function(c){svcs.push(c.value);});
    var ph=form.querySelector('input[name=phone]').value.trim();
    var nm=form.querySelector('input[name=name]').value.trim();
    var city=form.querySelector('input[name=city]').value.trim();
    var nt=form.querySelector('textarea[name=notes]').value.trim();
    var msg='Hello Al Hout Almasi, I would like a free survey.%0A';
    msg+='Services: '+encodeURIComponent(svcs.join(', '))+'%0A';
    msg+='Phone: '+encodeURIComponent(ph)+'%0A';
    msg+='Name: '+encodeURIComponent(nm)+'%0A';
    msg+='City / district: '+encodeURIComponent(city);
    if(nt)msg+='%0A'+encodeURIComponent(nt);
    window.open('https://wa.me/966546565214?text='+msg,'_blank');
  });
});
// estimator
document.querySelectorAll('.estimator').forEach(function(box){
  var calc=box.querySelector('[data-calc]'),out=box.querySelector('.est-out');
  if(!calc)return;
  calc.addEventListener('click',function(){
    var t=box.querySelector('select[name=ptype]').value;
    var L=parseFloat(box.querySelector('input[name=len]').value)||0;
    var W=parseFloat(box.querySelector('input[name=wid]').value)||0;
    var D=parseFloat(box.querySelector('input[name=dep]').value)||1.5;
    if(!L||!W){out.textContent=box.dataset.need||'Enter length and width.';return;}
    var area=(L*W).toFixed(1),vol=(L*W*D).toFixed(1);
    out.textContent=box.dataset.out.replace('{t}',t).replace('{a}',area).replace('{v}',vol);
    var form=document.querySelector('.quote-form textarea[name=notes]');
    if(form)form.value=box.dataset.note.replace('{t}',t).replace('{a}',area).replace('{v}',vol);
  });
});
})();
