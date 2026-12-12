(function(){
var CL=window.CL,e=CL.esc,I=CL.icon,A=CL.asset;
var U=CL.url={home:'index.html',catalog:'catalog.html',lenses:'catalog.html?category=lenses',care:'catalog.html?category=care',accessories:'catalog.html?category=accessories',quiz:'quiz.html',tracking:'order.html',offers:'offers.html',tryon:'try-on.html',cart:'cart.html',wishlist:'wishlist.html',search:'catalog.html?focus=q',about:'about.html',faq:'faq.html',shipping:'shipping.html',returns:'returns.html',privacy:'privacy.html',terms:'terms.html',contact:'contact.html',
 product:function(p){return 'product.html?slug='+encodeURIComponent(p.slug)}};
U.cart='cart.html';U.offers='offers.html';['quiz','tryon','wishlist'].forEach(function(k){U[k]='extra.html?p='+k});['about','faq','shipping','returns','privacy','terms','contact'].forEach(function(k){U[k]='page.html?p='+k});U.brands='brands.html';
var SOC={facebook:'<svg class="soc" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8.5V6.9c0-.7.2-1.1 1.2-1.1H17V2.6c-.3-.1-1.3-.2-2.4-.2-2.4 0-4 1.5-4 4.1v2H8v3.4h2.6V21H14v-9.1h2.6l.4-3.4H14z"/></svg>',
 instagram:'<svg class="soc" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3.9" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.1" cy="6.9" r="1.15" fill="currentColor"/></svg>',
 tiktok:'<svg class="soc" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 2h-3.3v13.1a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.2 6.2 0 1 0 5.3 6.1V8.7a7.4 7.4 0 0 0 4.3 1.4V6.9A4.3 4.3 0 0 1 16.6 2z"/></svg>'};
var S={},PRODUCTS=[],LAST=null,SHP=null,self2=null,GAL=null;
function img(file,alt,extra){var d=CL.dims[file]||[];return '<img src="'+A(file)+'" alt="'+e(alt||'')+'"'+(d[0]?' width="'+d[0]+'" height="'+d[1]+'"':'')+(extra||'')+'>'}
var NAV=[['الرئيسية','home'],['العدسات','lenses'],['الماركات','brands'],['المحاليل والتعقيم','care'],['الإكسسوارات','accessories'],['اعثري على عدستك','quiz'],['تتبعي طلبك','tracking'],['العروض','offers'],['جرّبي اللون','tryon']];
CL.TINT={gray:['#eceff2','#8d99a6'],blue:['#e6f0fb','#5b8fd0'],brown:['#f3eae2','#8a6a55'],green:['#e7f4ea','#5aa36e'],hazel:['#f1ecd9','#a08a4e'],honey:['#f9edd3','#d3a24a'],lilac:['#f0e8fa','#9b7cc9'],cocoa:['#efe3dc','#7b5648']};
CL.brandList=function(P,S0){
 var HH=(S0&&S0.home)||{},BH=HH.brandHide||{},ORD=HH.brandOrder||[],BI=HH.brandImg||{},BL=HH.brandLogo||{},BT=HH.brandTag||{},seen={},names=[],cnt={};
 (P||[]).forEach(function(p){if(p.category==='lenses'&&p.brand){cnt[p.brand]=(cnt[p.brand]||0)+1;if(!seen[p.brand]){seen[p.brand]=1;names.push(p.brand)}}});
 return ORD.filter(function(n){return seen[n]}).concat(names.filter(function(n){return ORD.indexOf(n)<0})).filter(function(n){return !BH[n]}).map(function(n){
  var f=(P||[]).filter(function(p){return p.brand===n&&p.image&&p.image.indexOf('lens-box')<0})[0];
  return {name:n,image:BI[n]||(f&&f.image)||'',logo:BL[n]||'',tag:BT[n]||'',n:cnt[n]}});
};
CL.brandTiles=function(list){
 return '<div class="btiles">'+list.map(function(b){
  return '<a class="btile" href="'+CL.url.catalog+'?brand='+encodeURIComponent(b.name)+'" aria-label="'+e(b.name)+'">'+(b.image?img(b.image,'',' class="bt-bg" loading="lazy" decoding="async"'):'<span class="bt-bg bt-ph"></span>')+'<span class="bt-ov"></span>'
   +(b.logo?img(b.logo,b.name,' class="bt-logo" loading="lazy" decoding="async"'):'<b class="bt-name">'+e(b.name)+'</b>')
   +(b.tag?'<span class="bt-tag"><i>'+e(b.tag)+'</i></span>':'')+'</a>'}).join('')+'</div>';
};
/* try-on helper: which lenses have a try-on colour (shared by home / catalog / product / try-on page) */
CL.try=(function(){
 var DEF=[['Siri Green','أخضر'],['Siri Blue','أزرق'],['Siri Gray','رمادي'],['Siri Brown','بني'],['Siri Crown Brown','كراون بني'],['Siri Latte','لاتيه'],['Siri Hazy Gray','هيزي رمادي'],['Siri Crown Gray','كراون رمادي'],['Siri Rainbow Blue','رينبو أزرق'],['Siri Crown Green','كراون أخضر']];
 function norm(t){return String(t||'').toLowerCase().replace(/\s+/g,' ').trim()}
 function isSiri(t){return /siri|سيري|سيرى/i.test(t)}
 function strip(t){return norm(t).replace(/^(siri|سيري|سيرى)(\s+(eyes|ايز|آيز|إيز))?\s*/i,'').trim()}
 function defaults(){return DEF.map(function(d,i){return {name:d[1],en:d[0],brand:'Siri Eyes',img:'img/tryon/siri-'+(i<9?'0':'')+(i+1)+'.webp'}})}
 function items(S){
  var a=(S&&S.tryon&&S.tryon.items&&S.tryon.items.length)?S.tryon.items:defaults();
  a=a.filter(function(i){return i&&i.img});
  a.forEach(function(it){it.brand=(it.brand&&String(it.brand).trim())||'Siri Eyes'});
  return a;
 }
 function match(it,P){
  if(it.variant)return (P||[]).filter(function(p){return p.id===+it.variant})[0]||null;
  var enAr={};DEF.forEach(function(d){enAr[norm(d[1])]=norm(d[0]);enAr[norm(d[0])]=norm(d[1])});
  var cand=[norm(it.name),norm(it.en||'')];cand.push(enAr[cand[0]]||'');cand.push(enAr[cand[1]]||'');
  var cs=cand.filter(Boolean),cs2=cs.map(strip),siri=isSiri(it.brand)||isSiri(it.en||''),nb=norm(it.brand);
  return (P||[]).filter(function(p){
   if(p.category!=='lenses')return false;
   var pb=norm(p.brand+' '+(p.fullName||''));
   if(siri?!isSiri(pb):!(nb&&(pb.indexOf(nb)>-1||(norm(p.brand)&&nb.indexOf(norm(p.brand))>-1))))return false;
   var pn=norm(p.name),ps=strip(p.name);
   return cs.indexOf(pn)>-1||cs2.indexOf(ps)>-1||cs.indexOf(ps)>-1;
  })[0]||null;
 }
 var ST=null;
 function init(S,P){var it=items(S);it.forEach(function(x){x.p=match(x,P)});ST={items:it,ids:{}};it.forEach(function(x){if(x.p)ST.ids[x.p.id]=1})}
 return {DEF:DEF,defaults:defaults,items:items,match:match,init:init,
  list:function(){return ST?ST.items.filter(function(x){return x.p}):[]},
  has:function(p){return !!(ST&&p&&ST.ids[p.id])},
  url:function(p){return CL.url.tryon+'&c='+encodeURIComponent(p.id)}};
})();
CL.ui={
 img:img,
 init:function(s,p){S=s||{};PRODUCTS=p||[];try{CL.try.init(S,PRODUCTS)}catch(x){}
  try{if(S.wheel&&S.wheel.on&&!/(cart|order|admin|extra)\.html/.test(location.pathname)&&!window.__NOWHEEL){var sc=document.createElement('script');sc.src=CL.config.base+'js/wheel.js';sc.onload=function(){CL.wheel.start(S.wheel)};document.head.appendChild(sc)}}catch(x){}},
 trust:function(){return '<div class="trust">'+[['eye','عدسات أصلية'],['truck','شحن سريع'],['bag','دفع عند الاستلام'],['return','استرجاع']].map(function(x){return '<span>'+I(x[0])+x[1]+'</span>'}).join('')+'</div>'},
 header:function(){
  function topbar(){
   var m=[];
   if(+S.freeShipMin)m.push('🚚 شحن مجاني للطلبات فوق '+CL.money(S.freeShipMin));
   var best=null;PRODUCTS.forEach(function(p){if(p.state!=='out'&&p.oldPrice>p.price){var d=Math.round((1-p.price/p.oldPrice)*100);if(!best||d>best.d)best={d:d,b:p.brand}}});
   if(best&&best.d>0)m.push('✨ خصم '+best.d+'% على '+best.b);
   m.push('💳 الدفع عند الاستلام');
   var a=(S.announcement||'').trim();if(a&&!/your eyes/i.test(a))m.unshift(a);
   return '<span class="tm" data-msgs="'+e(JSON.stringify(m))+'">'+e(m[0])+'</span>'}
  var n=CL.cart.count();
  return '<a class="sr" href="#main">تخطي إلى المحتوى</a><div class="top">'+topbar()+'</div>'+(/p=tryon/.test(location.search)&&/extra\.html/.test(location.pathname)?'':'<a class="trystrip" href="'+U.tryon+'"><span aria-hidden="true">👁️</span> جرّبي أي لون على عينك <b>جرّبي دلوقتي ‹</b></a>')+'<header><div class="head"><div class="tools"><button class="iconbtn" data-menu aria-label="القائمة">'+I('menu')+'</button><a class="iconbtn" href="'+U.search+'" aria-label="بحث">'+I('search')+'</a><a class="iconbtn" href="'+U.catalog+'?filters=1" aria-label="فلتر">'+I('filter')+'</a></div><a href="'+U.home+'" aria-label="Catchy Lens">'+img('logo.svg','Catchy Lens',' class="logo"')+'</a><div class="tools end"><a class="iconbtn desktop-only" href="'+U.wishlist+'" aria-label="المفضلة">'+I('heart')+'</a><a class="iconbtn" data-cartlink href="'+U.cart+'" aria-label="السلة">'+I('bag')+(n?'<span class="count">'+n+'</span>':'')+'</a></div></div><nav class="nav">'+NAV.map(function(x){return '<a href="'+U[x[1]]+'">'+x[0]+'</a>'}).join('')+'</nav></header><div class="drawer navdr" hidden><nav aria-label="القائمة"><button class="x" data-menu aria-label="إغلاق">×</button><div class="dr-main">'+NAV.concat([['من نحن','about'],['الأسئلة الشائعة','faq'],['تواصلي معانا','contact']]).map(function(x){return x[1]==='lenses'?'<button type="button" class="dr-sub" data-sub="1"><span>'+x[0]+'</span><i aria-hidden="true">‹</i></button>':'<a href="'+U[x[1]]+'">'+x[0]+'</a>'}).join('')+'</div><div class="dr-panel"><button type="button" class="dr-back" data-sub="0"><i aria-hidden="true">›</i><span>رجوع</span></button><a class="dr-all" href="'+U.lenses+'">كل العدسات</a>'+(function(){var seen={},o=[];PRODUCTS.forEach(function(p){if(p.category==='lenses'&&p.brand&&!seen[p.brand]){seen[p.brand]=1;o.push(p.brand)}});return o.map(function(b){return '<a href="'+U.catalog+'?category=lenses&brand='+encodeURIComponent(b)+'">'+e(b)+'</a>'}).join('')})()+'</div></nav></div>';
 },
 footer:function(){
  var D=CL.defaults||{},wl=S.whatsapp?'https://wa.me/'+e(S.whatsapp):'';
  var soc=[['فيسبوك','facebook',S.facebook||D.facebook],['إنستجرام','instagram',S.instagram||D.instagram],['تيك توك','tiktok',S.tiktok||D.tiktok]].filter(function(x){return x[2]});
  var icons=soc.map(function(x){return '<a class="si" href="'+e(x[2])+'" target="_blank" rel="noopener" aria-label="'+x[0]+'">'+SOC[x[1]]+'</a>'}).concat(wl?['<a class="si" href="'+wl+'" target="_blank" rel="noopener" aria-label="واتساب">'+I('chat')+'</a>']:[]);
  var social=icons.length?'<div class="social icons">'+icons.join('')+'</div>':'';
  var fl=[soc.filter(function(x){return x[1]==='instagram'})[0],soc.filter(function(x){return x[1]==='facebook'})[0]].filter(Boolean).map(function(x){return '<a class="fl" href="'+e(x[2])+'" target="_blank" rel="noopener" aria-label="'+x[0]+'">'+SOC[x[1]]+'</a>'}).join('');
  var floaters=(fl||wl)?'<div class="floaters">'+fl+(wl?'<a class="wa" href="'+wl+'" target="_blank" rel="noopener" aria-label="واتساب">'+I('chat')+'</a>':'')+'</div>':'';
  function footInfo(){
   var ph=String(S.phone||S.whatsapp||'').replace(/[^0-9]/g,''),show=ph.replace(/^20/,'0'),o=[];
   if(ph)o.push('<span>📞 <a href="tel:+'+e(ph.replace(/^0/,'20'))+'" dir="ltr">'+e(show)+'</a></span>');
   o.push('<span>🚚 توصيل لكل المحافظات'+(S.leadDays?' · '+e(S.leadDays)+' أيام':'')+'</span>');
   o.push('<span>💳 الدفع عند الاستلام</span>');
   if(+S.freeShipMin)o.push('<span>🎁 شحن مجاني فوق '+CL.money(S.freeShipMin)+'</span>');
   return '<div class="foot-info">'+o.join('')+'</div>'}
  function col(h,l){return '<div><h3>'+h+'</h3>'+l.map(function(x){return '<a href="'+U[x[1]]+'">'+x[0]+'</a>'}).join('')+'</div>'}
  return '<footer class="footer"><div class="wrap"><div class="footgrid"><div>'+img('logo.svg','Catchy Lens')+'<p><bdi dir="ltr">Your Eyes. Your Magic.</bdi></p><small>عدسات وألوان... بطريقتك.</small></div>'+col('اكتشفي',[['كل المنتجات','catalog'],['الماركات','brands'],['اعثري على عدستك','quiz'],['المفضلة','wishlist'],['من نحن','about'],['العروض','offers'],['جرّبي اللون','tryon']])+col('نساعدك',[['تتبعي طلبك','tracking'],['الأسئلة الشائعة','faq'],['الشحن','shipping'],['الاستبدال والاسترجاع','returns'],['الخصوصية','privacy'],['الشروط','terms'],['تواصلي معانا','contact']])+'</div>'+social+footInfo()+'<div class="copyright">© Catchy Lens</div></div></footer>'+floaters+'<button type="button" class="as-launch" data-asst aria-label="المساعد"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg><span>اسألي مساعدنا</span></button>';
 },
 card:function(p){
  var d=CL.dims[p.image]||[],disc=p.oldPrice&&p.price&&p.oldPrice>p.price?Math.round((1-p.price/p.oldPrice)*100):0,href=U.product(p);
  var out=p.state==='out',chip='',tl=p.category==='lenses'?CL.typeLabel(p):'';
  var tn=p.category==='lenses'&&CL.TINT[p.color];
  return '<article class="card'+(tn?' tc':'')+'"'+(tn?' style="--ct:'+tn[0]+';--ctd:'+tn[1]+'"':'')+'><button class="wish'+(CL.wish.has(p.id)?' selected':'')+'" data-wish="'+p.id+'" aria-label="المفضلة" aria-pressed="'+CL.wish.has(p.id)+'">'+I('heart')+'</button><button type="button" class="qvbtn" data-qv="'+p.id+'" aria-label="نظرة سريعة">'+I('eye')+'</button><a class="photo" href="'+href+'">'+img(p.image,p.name,' loading="lazy" decoding="async"')+chip+'</a><div class="card-info"><span class="brand">'+e(p.brand)+'</span>'+(tl?'<small class="ttag">'+tl+'</small>':'')+'<a href="'+href+'"><h3>'+e(p.name)+'</h3></a><div class="price">'+CL.money(p.price)+'</div>'+(p.oldPrice?'<div class="old-row"><del class="old">'+CL.money(p.oldPrice)+'</del>'+(disc?'<span class="dpct"><bdi dir="ltr">-'+disc+'%</bdi></span>':'')+'</div>':'')+(p.state==='in'?'':'<span class="stock '+e(p.state)+'">'+(CL.state[p.state]||'')+'</span>')+(out?'<a class="btn" href="'+href+'">شوفي التفاصيل</a>':'<button type="button" class="btn" data-add="'+p.id+'">أضيفي للسلة</button>')+(CL.try.has(p)?'<a class="trylink" href="'+CL.try.url(p)+'">'+I('eye')+' جرّبيها على عينك</a>':'')+(p.state==='pre'?'<small>'+(S.leadDays?'تُجهّز خلال '+e(S.leadDays)+' أيام':'تُجهّز بالطلب')+'</small>':'')+'</div></article>';
 },
 sheet:function(p,full){
  LAST=document.activeElement;
  var both=p.powerType==='both',pw=CL.powerList(p,S),po=CL.planoOk(p),o='<option value="">اختاري القوة</option>'+(po?'<option value="0.00">بدون قوة (0.00)</option>':'')+pw.map(function(x){return '<option value="'+e(x)+'">'+e(x)+'</option>'}).join('');
  var out=p.state==='out',disc=p.oldPrice&&p.price&&p.oldPrice>p.price?Math.round((1-p.price/p.oldPrice)*100):0;
  var top='';
  if(full){
   var imgs=(p.images&&p.images.length?p.images:[p.image]).slice(0,6),sib=p.pid!=null?PRODUCTS.filter(function(x){return x.pid===p.pid}):[],tl=p.category==='lenses'?CL.typeLabel(p):'';
   GAL={n:imgs.length,i:0,imgs:imgs};
   top='<div class="qv-gal"><div class="qv-main"><img id="qv-img" src="'+A(imgs[0])+'" alt="'+e(p.name)+'">'+(disc?'<span class="tag discount"><bdi dir="ltr">-'+disc+'%</bdi></span>':'')+(imgs.length>1?'<button type="button" class="qv-ar l" data-qa="1" aria-label="الصورة التالية"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="qv-ar r" data-qa="-1" aria-label="الصورة السابقة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><span class="qv-cnt" data-cnt>1 / '+imgs.length+'</span>':'')+'</div></div>'
    +'<span class="brand">'+e(p.brand)+(p.fullName&&p.fullName!==p.brand&&p.fullName!==p.name?' · '+e(p.fullName):'')+'</span>'+(tl?'<small class="ttag">'+tl+'</small>':'')+'<h3 id="sh-t">'+e(p.name)+'</h3>'
    +'<div class="pricebox"><span class="price">'+CL.money(p.price)+'</span>'+(p.oldPrice?'<del class="old">'+CL.money(p.oldPrice)+'</del>':'')+'<span class="stock '+(p.state==='in'?'':e(p.state))+'">'+(CL.state[p.state]||'')+'</span></div>'
    +(p.description?'<p class="note">'+e(String(p.description).slice(0,150))+(String(p.description).length>150?'…':'')+'</p>':'');
  }else top='<span class="brand">'+e(p.brand)+'</span><h3 id="sh-t">'+e(p.name)+'</h3>';
  var h='<div class="sheet" data-sheet><div class="sheet-box'+(full?' qv':'')+'" role="dialog" aria-modal="true" aria-labelledby="sh-t"><button type="button" class="x" data-close aria-label="إغلاق">×</button>'+top;
  if(!full||both)h+='<div class="seg" role="radiogroup" aria-label="نوع العدسة"><label><input type="radio" name="pt" value="plano"'+(po?' checked':' disabled')+'> <span>بدون قوة (Plano)</span></label><label><input type="radio" name="pt" value="power"'+(po?'':' checked')+'> <span>بقوة نظر</span></label></div>'
   +'<div class="powers"'+(po?' hidden':'')+'><div class="two"><label>العين اليمنى<select name="r">'+o+'</select></label><label>العين اليسرى<select name="l">'+o+'</select></label></div><label class="same"><input type="checkbox" name="same"> <span>نفس القوة للعين التانية</span></label><p class="note">تأكدي من الروشتة قبل اختيار القوة.</p>'+CL.powerHelp(p,S)+'</div>'
   +'<p class="note sheetprice" data-sp></p>';
  if(!(full&&out))h+='<div class="qty"><span>الكمية</span><div dir="ltr"><button type="button" data-q="-1" aria-label="أقل">−</button><output>1</output><button type="button" data-q="1" aria-label="أكتر">+</button></div></div>';
  h+=(p.state==='pre'?'<p class="note">'+(S.leadDays?'تُجهّز خلال '+e(S.leadDays)+' أيام':'تُجهّز بالطلب')+'</p>':'')
   +'<p class="err" role="alert" hidden></p>'
   +((full&&out)?'<button type="button" class="btn" disabled>غير متاح حاليًا</button>':'<button type="button" class="btn" data-confirm="'+p.id+'">أضيفي للسلة</button>'+(full?'<button type="button" class="btn alt" data-buy="'+p.id+'">اشتري الآن</button>':''))
   +(full?'<a class="textlink qv-more" href="'+U.product(p)+'">شوفي التفاصيل الكاملة</a>':'')+'</div></div>';
  var d=document.createElement('div');d.innerHTML=h;document.body.appendChild(d.firstChild);document.documentElement.classList.add('lock');
  var sh=document.querySelector('[data-sheet]'),f=sh.querySelector('input:not([disabled]),.sw.on')||sh.querySelector('[data-close]');if(f)f.focus();self2.sheetPrice(sh,p);SHP=p;
 },
 sheetPrice:function(sh,p){var el=sh.querySelector('[data-sp]');if(!el)return;var pc=sh.querySelector('input[name=pt]:checked'),pt=pc?pc.value:'plano',r=(sh.querySelector('[name=r]')||{}).value,l=(sh.querySelector('[name=l]')||{}).value,same=!!(sh.querySelector('[name=same]')||{}).checked;if(same)l=r;
  var it=pt==='power'?{plano:false,r:r,l:l}:{plano:true};var u=CL.unitPrice(p,it),pp=p.powerPrice!=null?p.powerPrice:p.price;
  el.textContent=pt==='power'&&pp!==p.price?'سعر الزوج حسب اختيارك: '+CL.money(u)+(r&&l&&CL.eyePw(r)!==CL.eyePw(l)?' (متوسط سعر البلانو والباور)':''):'السعر: '+CL.money(u)},
 qvGo:function(sh,d){if(!GAL||GAL.n<2)return;GAL.i=(GAL.i+d+GAL.n)%GAL.n;var m=sh.querySelector('#qv-img'),c=sh.querySelector('[data-cnt]');if(m)m.src=A(GAL.imgs[GAL.i]);if(c)c.textContent=(GAL.i+1)+' / '+GAL.n},
 closeSheet:function(){var s=document.querySelector('[data-sheet]');if(!s)return;s.remove();document.documentElement.classList.remove('lock');if(LAST&&LAST.focus)LAST.focus()},
 bind:function(){
  var dr=document.querySelector('.drawer'),self=this;
  (function(){
   if(window.__rv||!('IntersectionObserver' in window)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;window.__rv=1;
   var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var c=x.target;c.style.transitionDelay=(c.__i%4*70)+'ms';c.classList.add('in');io.unobserve(c)}})},{threshold:.08,rootMargin:'0px 0px -4% 0px'});
   function scan(){var n=0;[].forEach.call(document.querySelectorAll('.card:not(.rv)'),function(c){c.classList.add('rv');c.__i=n++;io.observe(c)})}
   scan();var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(scan,30)}).observe(document.body,{childList:true,subtree:true});
  })();
  function byId(id){return PRODUCTS.filter(function(x){return x.id===+id})[0]}
  document.addEventListener('click',function(ev){
   var t=ev.target,m=t.closest('[data-menu]');if(m&&dr){dr.hidden=!dr.hidden;var dn=dr.querySelector('nav');if(dn)dn.classList.remove('sub');return}
   var sb=t.closest('[data-sub]');if(sb&&dr){dr.querySelector('nav').classList.toggle('sub',sb.dataset.sub==='1');return}
   if(dr&&!dr.hidden&&t===dr){dr.hidden=true;return}
   var w=t.closest('[data-wish]');if(w){var on=CL.wish.toggle(+w.dataset.wish);w.classList.remove('pop');void w.offsetWidth;w.classList.add('pop');w.classList.toggle('selected',on);w.setAttribute('aria-pressed',on);CL.toast(on?'اتضافت للمفضلة':'اتشالت من المفضلة');return}
   var a=t.closest('[data-add]');if(a){var p=byId(a.dataset.add);if(!p)return;if(p.powerType==='both'){self.sheet(p)}else{CL.cart.add({id:p.id,slug:p.slug,plano:true,q:1});CL.toast('اتضافت للسلة',{cart:true})}return}
   var as=t.closest('[data-asst]');if(as){var go=function(){CL.assistant.open()};if(CL.assistant)go();else{var sc=document.createElement('script');sc.src=CL.config.base+'js/assistant.js?v=26';sc.onload=go;document.head.appendChild(sc)}return}
   var qv=t.closest('[data-qv]');if(qv){if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.button)return;var qp=byId(qv.dataset.qv);if(qp){ev.preventDefault();self.sheet(qp,true)}return}
   var sh=t.closest('[data-sheet]');if(!sh)return;
   var sw=t.closest('[data-sw]');if(sw){var np=byId(sw.dataset.sw);if(np){var k=LAST;sh.remove();self.sheet(np,true);LAST=k}return}
   var qa=t.closest('[data-qa]');if(qa){self.qvGo(sh,+qa.dataset.qa);return}
   if(t.closest('[data-close]')||t===sh){self.closeSheet();return}
   var q=t.closest('[data-q]');if(q){var o=sh.querySelector('output'),n=Math.max(1,Math.min(10,(+o.textContent)+(+q.dataset.q)));o.textContent=n;return}
   var c=t.closest('[data-confirm],[data-buy]');if(c){
    var go=c.hasAttribute('data-buy'),p=byId(c.dataset.confirm||c.dataset.buy),pc=sh.querySelector('input[name=pt]:checked'),pt=pc?pc.value:'plano',r=(sh.querySelector('[name=r]')||{}).value,l=(sh.querySelector('[name=l]')||{}).value,same=!!(sh.querySelector('[name=same]')||{}).checked,er=sh.querySelector('.err'),qty=+sh.querySelector('output').textContent;
    if(pt==='power'){if(same)l=r;if(!r||!l){er.textContent='اختاري قوة العين اليمنى والعين اليسرى.';er.hidden=false;return}if(!CL.planoOk(p)&&(r==='0.00'||l==='0.00')){er.textContent='البلانو مش متاح حاليًا في اللون ده، اختاري قوة للعينين.';er.hidden=false;return}CL.cart.add(r==='0.00'&&l==='0.00'?{id:p.id,slug:p.slug,plano:true,q:qty}:{id:p.id,slug:p.slug,plano:false,r:r,l:l,q:qty})}
    else CL.cart.add({id:p.id,slug:p.slug,plano:true,q:qty});
    if(go){location.href=U.cart;return}
    self.closeSheet();CL.toast('اتضافت للسلة',{cart:true});
   }
  });
  var tx0=null;
  document.addEventListener('touchstart',function(ev){var m=ev.target.closest&&ev.target.closest('.qv-main');tx0=m&&ev.touches.length===1?ev.touches[0].clientX:null},{passive:true});
  document.addEventListener('touchend',function(ev){if(tx0==null)return;var dx=ev.changedTouches[0].clientX-tx0,sh=document.querySelector('[data-sheet]');tx0=null;if(sh&&Math.abs(dx)>40)self.qvGo(sh,dx<0?1:-1)},{passive:true});
  document.addEventListener('change',function(ev){
   var sh=ev.target.closest('[data-sheet]');if(!sh)return;
   if(ev.target.name==='pt'&&sh.querySelector('.powers'))sh.querySelector('.powers').hidden=ev.target.value!=='power';
   if(ev.target.name==='same'||ev.target.name==='r'){var s=sh.querySelector('[name=same]').checked,L=sh.querySelector('[name=l]');L.disabled=s;if(s)L.value=sh.querySelector('[name=r]').value}
   if(SHP)CL.ui.sheetPrice(sh,SHP);
  });
  document.addEventListener('keydown',function(ev){
   if(ev.key==='Escape'){if(dr)dr.hidden=true;self.closeSheet();return}
   if(ev.key==='Tab'){var sh=document.querySelector('[data-sheet] .sheet-box');if(!sh)return;var f=[].slice.call(sh.querySelectorAll('button,input,select,a[href]')).filter(function(x){return !x.disabled&&x.offsetParent!==null});if(!f.length)return;var first=f[0],last=f[f.length-1];if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus()}else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus()}}
  });
 }
};
self2=CL.ui;CL.ui.data=function(){return {S:S,P:PRODUCTS}};
})();
