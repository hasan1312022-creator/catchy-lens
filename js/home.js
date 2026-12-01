(function(){
var CL=window.CL,U=CL.url,I=CL.icon,A=CL.asset,e=CL.esc,img=CL.ui.img;
Promise.all([CL.data.catalog(),CL.data.settings(),CL.data.content()]).then(function(r){
 var P=r[0],S=r[1],C=merge(r[2],S_home(r[1]));
 CL.ui.init(S,P);
 document.getElementById('app').innerHTML=CL.ui.header()+'<main id="main">'+home(P,C,S)+'</main>'+CL.ui.footer();
 CL.ui.bind();slider();filmPlay();liveBind();
});

function S_home(S){return S&&S.home||null}
function br(t){return e(t).replace(/\n/g,'<br>')}
function merge(C,H){
 C=Object.assign({},C);C.show={};
 if(!H)return C;
 if(H.slides&&H.slides.length){var sl=H.slides.filter(function(x){return x.on!==false&&x.desktop});if(sl.length)C.heroSlides=sl.map(function(x){return {desktop:x.desktop,mobile:x.mobile||'',alt:x.title||'',title:br(x.title||''),sub:x.sub||'',cta:x.cta||'اكتشفي',href:x.href||'catalog'}})}
 ['quiz','offers','arrivals'].forEach(function(k){var b=H[k];if(!b)return;if(b.on===false){C[k]=null;return}var o=Object.assign({},C[k]||{});if(b.title)o.title=b.title;if(b.cta)o.cta=b.cta;if(b.href)o.href=b.href;if(b.desktop){o.desktop=b.desktop;o.image=b.desktop;o.mobile=b.mobile||''}C[k]=o});
 if(H.film){C.film=Object.assign({},C.film,{cover:H.film.cover||(C.film||{}).cover,url:H.film.url||null,video:H.film.video||null})}
 if(H.moments&&H.moments.length)C.moments=H.moments.filter(function(m){return m.image});
 C.show=H.show||{};
 return C;
}
function hero(slides){
 var tr=slides.map(function(s,i){return '<div class="slide'+(i?'':' on')+'" role="group" aria-roledescription="slide" aria-label="'+(i+1)+' من '+slides.length+'">'+pic(s.desktop,s.mobile,s.alt,i?' loading="lazy" decoding="async"':' fetchpriority="high"')+'<div class="hero-copy">'+(i?'<p class="slide-title" dir="auto">'+s.title+'</p>':'<h1 dir="auto">'+s.title+'</h1>')+'<p>'+e(s.sub)+'</p><a href="'+link(s.href)+'" class="btn">'+e(s.cta)+'</a></div></div>'}).join('');
 var dots=slides.map(function(s,i){return '<button type="button" class="dot'+(i?'':' on')+'" data-slide="'+i+'" aria-label="الشريحة '+(i+1)+'"'+(i?'':' aria-current="true"')+'></button>'}).join('');
 return '<section class="hero" role="region" aria-roledescription="carousel" aria-label="عروض Catchy Lens"><div class="hero-track">'+tr+'</div>'+(slides.length>1?'<div class="hero-ctrl"><button type="button" class="pp" data-pp aria-label="إيقاف مؤقت للعرض">'+I('pause')+'</button>'+dots+'</div>':'')+'</section>';
}
function slider(){
 var root=document.querySelector('.hero');if(!root)return;
 var sl=[].slice.call(root.querySelectorAll('.slide')),dots=[].slice.call(root.querySelectorAll('.dot')),pp=root.querySelector('[data-pp]');
 if(sl.length<2)return;
 var i=0,timer=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,x0=null;
 sl.forEach(function(s,k){s.inert=k!==0});
 function go(n){i=(n+sl.length)%sl.length;sl.forEach(function(s,k){s.classList.toggle('on',k===i);s.inert=k!==i});dots.forEach(function(d,k){d.classList.toggle('on',k===i);if(k===i)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')})}
 function stop(){clearInterval(timer);timer=null}
 function play(){stop();if(!paused&&!document.hidden)timer=setInterval(function(){go(i+1)},6500)}
 function label(){pp.innerHTML=paused?I('play'):I('pause');pp.setAttribute('aria-label',paused?'تشغيل العرض':'إيقاف مؤقت للعرض')}
 pp.addEventListener('click',function(){paused=!paused;label();play()});
 dots.forEach(function(d){d.addEventListener('click',function(){go(+d.dataset.slide);play()})});
 root.addEventListener('pointerenter',stop);root.addEventListener('pointerleave',play);root.addEventListener('focusin',stop);root.addEventListener('focusout',play);
 root.addEventListener('touchstart',function(ev){x0=ev.touches[0].clientX},{passive:true});
 root.addEventListener('touchend',function(ev){if(x0==null)return;var dx=ev.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40){go(i+(dx<0?1:-1));play()}});
 document.addEventListener('visibilitychange',play);
 label();play();
}
function brandsRow(list){
 return '<div class="brands" role="region" aria-label="الماركات" tabindex="0">'+list.map(function(b){return '<a class="brand-item" href="'+U.catalog+'?brand='+encodeURIComponent(b.name)+'"><span>'+e(b.name)+'</span>'+(b.image?img(b.image,b.name,' loading="lazy" decoding="async"'):'')+'</a>'}).join('')+'</div>';
}
function link(k){return U[k]||k||'#'}
function title(t,k){return '<div class="section-title"><h2>'+t+'</h2>'+(k?'<a class="textlink" href="'+link(k)+'">عرض الكل</a>':'')+'</div>'}
function grid(list){
 if(!list.length)return '<div class="section-empty">'+I('lens')+'<h3>الاختيارات هتظهر هنا قريب</h3><p>لسه مفيش منتجات متاحة في المجموعة دي.</p><a class="textlink" href="'+U.catalog+'">شوفي كل المنتجات</a></div>';
 return '<div class="products">'+list.map(CL.ui.card).join('')+'</div>';
}
function empty(icon,h,p){return '<div class="section-empty compact">'+I(icon)+'<p>'+h+'</p>'+(p?'<small>'+p+'</small>':'')+'</div>'}
function pic(d,m,alt,extra){
 var dd=CL.dims[d]||[];
 return '<picture>'+(m?'<source media="(max-width:800px)" srcset="'+A(m)+'">':'')+'<img src="'+A(d)+'" alt="'+e(alt||'')+'"'+(dd[0]?' width="'+dd[0]+'" height="'+dd[1]+'"':'')+(extra||'')+'></picture>';
}
function banner(b,cls){
 if(!b)return '';
 return '<section class="section"><div class="editorial">'+(b.mobile?pic(b.desktop,b.mobile,'',' loading="lazy" decoding="async"'):img(b.image,'',' loading="lazy" decoding="async"'))+'<div class="caption"><h2>'+e(b.title)+'</h2><a href="'+link(b.href)+'" class="btn'+(cls?' '+cls:'')+'">'+e(b.cta)+'</a></div></div></section>';
}
function filmPlay(){
 var v=document.querySelector('.film-v');if(!v)return;
 v.muted=true;v.setAttribute('muted','');
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 function go(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
 if(!('IntersectionObserver' in window)){go();return}
 new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting)go();else v.pause()})},{threshold:.35}).observe(v);
}
function home(P,C,S){
 var BL=CL.brandList(P,S),BTOP=BL.slice(0,6);
 var f=C.film||{};
 var cats=[['lenses','العدسات','lenses'],['care','محاليل وتعقيم','care'],['accessories','الإكسسوارات','accessories']];
 return '<div class="wrap">'+CL.ui.trust()
 +hero(C.heroSlides)
+liveSec()
 +'<section class="section">'+(BTOP.length?CL.brandTiles(BTOP)+(BL.length>6?'<p class="bt-more"><a class="btn alt" href="'+U.brands+'">مشاهدة المزيد من الماركات</a></p>':''):'')+'<div class="categories">'+cats.map(function(c){return '<a class="category" href="'+link(c[2])+'">'+img('img/category-'+c[0]+'.svg','')+c[1]+'</a>'}).join('')+'</div></section>'
 +(C.show.colors===false?'':'<section class="section">'+title('كل لون... حكاية')+'<div class="colors">'+C.colors.map(function(c){return '<a href="'+U.catalog+'?color='+e(c.id)+'">'+img(c.image,c.label,' loading="lazy" decoding="async"')+e(c.label)+'</a>'}).join('')+'</div></section>')
 +'<section class="section">'+title('الأكثر طلبًا','catalog')+grid(P.slice(0,4))+'</section>'
 +(C.show.film===false||!(C.film&&C.film.video)?'':'<section class="section film-sec"><div class="film"><video class="film-v" src="'+e(f.video)+'" poster="'+e(f.cover||'')+'" muted loop playsinline preload="metadata" disablepictureinpicture aria-label="عالم Catchy Lens"></video></div></section>')
 +banner(C.quiz)+banner(C.offers,'alt')
 +'<section class="section">'+title('وصل حديثًا','catalog')+grid(P.slice(4,8))+'</section>'
 +banner(C.arrivals)
 +(C.show.moments===false||!(C.moments&&C.moments.some(function(m){return m.url}))?'':'<section class="section">'+title('Catchy Moments')+(C.moments&&C.moments.length?'<div class="moments">'+C.moments.map(function(m,i){return '<a href="'+e(m.url||'#')+'" aria-label="لحظة من كاتشي '+(i+1)+'">'+img(m.image,'لحظة من كاتشي '+(i+1),' loading="lazy" decoding="async"')+'</a>'}).join('')+'</div>':'')+'</section>')
 +'</div>';
}

/* ===== live try-on on the model photo ===== */
var LV={w:1080,h:540,photo:'img/tryon/live-eyes.jpg',
 eyes:[{x:186,y:257,r:56,poly:[[45,255],[100,228],[180,220],[250,238],[300,280],[250,288],[180,296],[110,290]]},
       {x:690,y:257,r:56,poly:[[580,276],[640,235],[700,222],[770,235],[815,255],[760,280],[700,294],[630,290]]}],sel:0,brand:null,list:[],im:{},ready:false};
function liveSec(){
 var l=CL.try.list();LV.list=l;if(!l.length)return '';
 var br=[];l.forEach(function(x){if(br.indexOf(x.brand)<0)br.push(x.brand)});LV.brand=l[0].brand;
 return '<section class="section live" id="live"><div class="section-title"><h2>جرّبي اللون قدامك</h2></div><p class="live-sub">دوسي على أي لون وشوفيه على عين الموديل، من غير ما تفتحي أي صفحة.</p>'
 +'<div class="lv-card"><div class="lv-cvw"><canvas id="lv-cv" width="'+LV.w+'" height="'+LV.h+'" role="img" aria-label="عين موديل عليها العدسة"></canvas></div>'
 +(br.length>1?'<div class="lv-brands" id="lv-brands"></div>':'')+'<div class="lv-chips" id="lv-chips"></div><div class="lv-info" id="lv-info"></div><div class="lv-cta" id="lv-cta"></div></div></section>';
}
function liveBind(){
 var cv=document.getElementById('lv-cv');if(!cv)return;
 var ctx=cv.getContext('2d'),base=new Image(),l=LV.list;
 var bb=document.getElementById('lv-brands'),ch=document.getElementById('lv-chips'),inf=document.getElementById('lv-info'),cta=document.getElementById('lv-cta');
 base.onload=function(){LV.ready=true;draw()};base.src=A(LV.photo);
 l.forEach(function(it){var i=new Image();i.crossOrigin='anonymous';i.onload=function(){if(LV.ready&&l[LV.sel]===it)draw()};i.src=A(it.img);LV.im[it.img]=i});
 var bc=document.createElement('canvas');bc.width=LV.w;bc.height=LV.h;var bctx=bc.getContext('2d',{willReadFrequently:true});
 function paint(){
  if(bb)bb.innerHTML=[].filter.call(l.map(function(x){return x.brand}),function(b,i,a){return a.indexOf(b)===i}).map(function(b){return '<button type="button" class="'+(b===LV.brand?'on':'')+'" data-b="'+e(b)+'">'+e(b)+'</button>'}).join('');
  ch.innerHTML='<button type="button" class="ch none'+(LV.sel<0?' on':'')+'" data-k="-1"><span class="nn">بدون<br>عدسة</span><span>الأصلي</span></button>'+l.map(function(o,k){return o.brand===LV.brand?'<button type="button" class="ch'+(k===LV.sel?' on':'')+'" data-k="'+k+'"><img src="'+e(A(o.img))+'" alt="" loading="lazy"><span>'+e(o.name)+'</span></button>':''}).join('');
  var it=l[LV.sel];
  if(it){var p=it.p;inf.innerHTML='<span class="brand">'+e(it.brand)+'</span><b>'+e(it.name)+'</b><span class="price">'+CL.money(p.price)+'</span>';
   cta.innerHTML='<a class="btn" href="'+CL.try.url(p)+'">جرّبيها على وشك أنتِ</a><a class="btn alt" href="'+U.product(p)+'">اشتري العدسة</a>'}
  else{inf.innerHTML='<b>العين الطبيعية</b>';cta.innerHTML='<a class="btn" href="'+U.tryon+'">جرّبي على وشك أنتِ</a>'}
 }
 function lens(it,o){
  var im=LV.im[it.img];if(!im||!im.complete||!im.naturalWidth)return;
  var r=o.r*1.02;
  ctx.save();ctx.beginPath();o.poly.forEach(function(q,i){i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});ctx.closePath();ctx.clip();
  try{ctx.filter='blur(.5px)'}catch(z){}
  ctx.globalAlpha=.94;ctx.drawImage(im,o.x-r,o.y-r,2*r,2*r);ctx.filter='none';ctx.globalAlpha=1;
  ctx.beginPath();ctx.arc(o.x,o.y,r,0,7);ctx.clip();
  var g=ctx.createLinearGradient(0,o.y-r,0,o.y+r*.3);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(o.x-r,o.y-r,2*r,2*r);
  ctx.restore();
  var s=Math.ceil(r*1.1),x0=Math.round(o.x-s),y0=Math.round(o.y-s),w=2*s,h=2*s;
  try{var d=bctx.getImageData(x0,y0,w,h),q=ctx.getImageData(x0,y0,w,h);
   for(var i=0;i<d.data.length;i+=4){if((d.data[i]+d.data[i+1]+d.data[i+2])/3>205){q.data[i]=d.data[i];q.data[i+1]=d.data[i+1];q.data[i+2]=d.data[i+2]}}
   ctx.putImageData(q,x0,y0)}catch(z){}
 }
 function draw(){
  if(!LV.ready)return;
  ctx.drawImage(base,0,0,LV.w,LV.h);bctx.drawImage(base,0,0,LV.w,LV.h);
  var it=l[LV.sel];if(it)LV.eyes.forEach(function(o){lens(it,o)});
 }
 ch.onclick=function(ev){var b=ev.target.closest('[data-k]');if(!b)return;LV.sel=+b.dataset.k;paint();draw()};
 if(bb)bb.onclick=function(ev){var b=ev.target.closest('[data-b]');if(!b||b.dataset.b===LV.brand)return;LV.brand=b.dataset.b;for(var k=0;k<l.length;k++){if(l[k].brand===LV.brand){LV.sel=k;break}}paint();draw()};
 paint();
 window.__LV={draw:draw,LV:LV};
}
})();
