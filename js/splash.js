(function(){
  var el=document.getElementById('cl-splash');if(!el)return;
  var MIN_FIRST=1100,MIN_NEXT=400,MAX=2500,t0=Date.now(),first=true,done=false;
  try{first=!sessionStorage.getItem('cl-splash');sessionStorage.setItem('cl-splash','1')}catch(e){}
  if(!first)el.classList.add('quick');
  var min=first?MIN_FIRST:MIN_NEXT,loaded=document.readyState==='complete';
  function hide(){if(done)return;done=true;el.classList.add('hide')}
  function check(){
    if(done)return;var app=document.getElementById('app'),ready=loaded&&(!app||app.children.length>0),el_=Date.now()-t0;
    if(ready&&el_>=min)hide();else if(el_>=MAX)hide();else setTimeout(check,60)
  }
  if(!loaded)window.addEventListener('load',function(){loaded=true});
  check();
  // show again right away when leaving to another page of the site
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    if(a.target&&a.target!=='_self')return;if(a.hasAttribute('download'))return;
    var u;try{u=new URL(a.href,location.href)}catch(x){return}
    if(u.origin!==location.origin||/^(mailto|tel|sms|javascript)/.test(a.getAttribute('href')))return;
    if(u.pathname===location.pathname&&u.search===location.search)return;
    el.classList.remove('hide','quick');el.classList.add('fast');done=false;
    el.style.animation='none'; // cancel safety timer; page change replaces us
    setTimeout(function(){el.style.animation=''},3000)
  },true);
  window.addEventListener('pageshow',function(e){if(e.persisted){el.classList.add('hide','fast')}});
})();
