(function(){
  var el=document.getElementById('cl-splash');if(!el)return;
  var MIN_FIRST=900,MIN_NEXT=0,MAX=1800,t0=Date.now(),first=true,done=false;
  try{first=!sessionStorage.getItem('cl-splash');sessionStorage.setItem('cl-splash','1')}catch(e){}
  if(!first){el.classList.add('quick','fast','hide')}
  var min=first?MIN_FIRST:MIN_NEXT,loaded=document.readyState!=='loading';
  function hide(){if(done)return;done=true;el.classList.add('hide')}
  function check(){
    if(done)return;var app=document.getElementById('app'),ready=loaded&&(!app||app.children.length>0),el_=Date.now()-t0;
    if(ready&&el_>=min)hide();else if(el_>=MAX)hide();else setTimeout(check,60)
  }
  if(!loaded)document.addEventListener('DOMContentLoaded',function(){loaded=true});
  check();
  window.addEventListener('pageshow',function(e){if(e.persisted){el.classList.add('hide','fast')}});
})();
/* الزراير العايمة على الموبايل: تختفي وهي بتنزلي وترجع لما توقفي أو تطلعي */
(function(){
  if(!window.matchMedia||!matchMedia('(max-width:800px)').matches)return;
  var last=window.pageYOffset||0,t,de=document.documentElement;
  window.addEventListener('scroll',function(){
    var y=window.pageYOffset||0;
    if(y>last+6&&y>120)de.classList.add('fl-hide');else if(y<last-6)de.classList.remove('fl-hide');
    last=y;clearTimeout(t);t=setTimeout(function(){de.classList.remove('fl-hide')},900)
  },{passive:true});
})();
/* شريط أعلى الصفحة: بيبدّل الرسايل (شحن مجاني / خصم / دفع عند الاستلام) */
(function(){
  function go(){
    var el=document.querySelector('.top .tm');if(!el||el._r)return;el._r=1;
    var m=[];try{m=JSON.parse(el.getAttribute('data-msgs')||'[]')}catch(x){}
    if(m.length<2)return;var i=0;
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    setInterval(function(){el.classList.add('out');setTimeout(function(){i=(i+1)%m.length;el.textContent=m[i];el.classList.remove('out')},350)},4200);
  }
  var n=0,t=setInterval(function(){go();if(document.querySelector('.top .tm')||++n>40)clearInterval(t)},250);
})();
