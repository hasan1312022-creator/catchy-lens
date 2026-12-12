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
