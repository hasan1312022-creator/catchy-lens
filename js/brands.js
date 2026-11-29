(function(){
var CL=window.CL,U=CL.url,e=CL.esc;
Promise.all([CL.data.catalog(),CL.data.settings()]).then(function(r){
 var P=r[0]||[],s=r[1]||{};CL.ui.init(s,P);
 var BL=CL.brandList(P,s);
 var a=document.getElementById('app');a.removeAttribute('aria-busy');document.title='الماركات | Catchy Lens';
 a.innerHTML=CL.ui.header()+'<main id="main" class="wrap"><h1>الماركات</h1><p class="lead">اختاري الماركة واتفرّجي على كل ألوانها.</p>'
  +CL.brandTiles(BL)+'</main>'+CL.ui.footer();
 CL.ui.bind();
});
})();
