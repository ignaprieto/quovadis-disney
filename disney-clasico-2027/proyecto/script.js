const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// theme switch
(function(){const bs=$$('.theme-switch');if(!bs.length)return;const r=document.documentElement;
const cur=()=>{try{if(localStorage.getItem('qv-theme')==='dark')return 'dark'}catch(e){}return 'light'};
const sync=()=>{const d=cur()==='dark',lbl=d?'Cambiar a modo claro':'Cambiar a modo oscuro';bs.forEach(b=>{b.setAttribute('aria-checked',String(d));b.setAttribute('aria-label',lbl)})};
bs.forEach(b=>{b.onclick=()=>{const n=cur()==='dark'?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('qv-theme',n)}catch(e){}sync()}});
sync()})();
// carousel
const slides=$$('.slide'),dots=$('.dots');let cur=0,timer;
const HERO_MOBILE=['img/image1-hero-mobile.webp','img/image2-hero-mobile.webp','',''];
const HERO_IMGS=['img/image1-hero.webp','img/image2-hero.webp','','']; // pegá acá una foto por diapositiva (URL propia o data URI)
slides.forEach((s,i)=>{if(HERO_IMGS[i]){const p=document.createElement('div');p.className='photo';p.style.setProperty('--img','url("'+HERO_IMGS[i]+'")');if(HERO_MOBILE[i]){p.style.setProperty('--imgm','url("'+HERO_MOBILE[i]+'")');p.classList.add('hasm')}s.prepend(p);s.classList.add('hasimg')}});
const FX=[['fw','st'],['bl','st'],['fw','sh'],['bl','st']],COL=['#e41e2b','#fff','#2d3592','#ffd24d'];
slides.forEach((s,i)=>{const f=document.createElement('div');f.className='fx';FX[i].forEach(t=>{const n={fw:3,bl:5,st:6,sh:2}[t];for(let k=0;k<n;k++){const e=document.createElement('i');e.className=t;e.style.cssText='left:'+Math.random()*90+'%;'+(t==='bl'?'':'top:'+Math.random()*50+'%;')+'animation-delay:'+Math.random()*6+'s;--c:'+COL[k%4];f.append(e)}});s.insertBefore(f,s.querySelector('.copy'))});
slides.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Diapositiva '+(i+1));b.onclick=()=>go(i,true);dots.append(b)});
function go(i,manual){cur=(i+slides.length)%slides.length;slides.forEach((s,j)=>s.classList.toggle('on',j===cur));$$('button',dots).forEach((b,j)=>{b.classList.remove('on');if(j===cur){void b.offsetWidth;b.classList.add('on')}});clearInterval(timer);timer=setInterval(()=>go(cur+1),6000)}
go(0);
let sx=null,sy=null;const hero=$('#hero');
hero.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
hero.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)go(cur+(dx<0?1:-1));sx=sy=null});
(function(){let lw=innerWidth;const lock=()=>{if(innerWidth<=760)hero.style.height=Math.max(560,innerHeight)+'px';else hero.style.height=''};lock();addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;lock()}});$$('a[href="#hero"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();lock();if(typeof setMenu==='function')setMenu(false);scrollTo({top:0,behavior:'smooth'})}))})();
// parks
const parks={
  'Magic Kingdom':{day:'Día 20 de julio',d:'El parque más emblemático de Disney, con el Castillo de Cenicienta.',tags:['Castillo de Cenicienta','Desfiles y show nocturno','Fantasyland y Tomorrowland'],mob:'img/parques/magic-kingdom-mobile.webp'},
  'Animal Kingdom':{day:'Día 15 de julio',d:'Naturaleza, animales y aventuras en áreas temáticas, más paseo por Disney Springs.',tags:['Pandora · Avatar','Kilimanjaro Safaris','Disney Springs']},
  'EPCOT':{day:'Día 21 de julio',d:'Culturas, tecnología e innovación, con show de cierre.',tags:['World Showcase','Guardians of the Galaxy','Show nocturno de cierre'],pc:'img/parques/epcot.webp',mob:'img/parques/epcot-mobile.webp'},
  'Hollywood Studios':{day:'Día 18 de julio',d:'El mundo del cine y las grandes producciones, con show de cierre.',tags:['Star Wars: Galaxy\'s Edge','Toy Story Land','Show de cierre'],pc:'img/parques/hollywood.webp',mob:'img/parques/hollywood-mobile.webp'},
  'Islands of Adventure':{day:'Día 17 de julio',d:'Mundos temáticos inspirados en películas y personajes, junto a Volcano Bay.',tags:['Mundo de Harry Potter','Jurassic World VelociCoaster','Volcano Bay'],pc:'img/parques/adventure.webp',mob:'img/parques/adventure-mobile.webp'},
  'Epic Universe':{day:'Día 19 de julio',d:'El parque nuevo de Universal, con mundos inmersivos.',tags:['Super Nintendo World','Celestial Park','Mundos inmersivos'],pc:'img/parques/epic.webp',mob:'img/parques/epic-mobile.webp'},
  'Universal Studios':{day:'Día 16 de julio',d:'Atracciones y experiencias de cine, con fiesta en The Wharf at Sunset Walk.',tags:['Diagon Alley','Simuladores de cine','Fiesta en Sunset Walk'],pc:'img/parques/universal.webp',mob:'img/parques/universal-mobile.webp'},
  'SeaWorld':{day:'Día 23 de julio',d:'Vida marina, espectáculos y atracciones.',tags:['Montañas rusas','Espectáculos marinos','Vida oceánica'],pc:'img/parques/seaworld.webp',mob:'img/parques/seaworld-mobile.webp'},
  'Busch Gardens':{day:'Día 22 de julio',d:'Montañas rusas y vida animal en Tampa, a hora y media de Orlando.',tags:['Montañas rusas extremas','Safari y fauna','Excursión a Tampa'],pc:'img/parques/busch.webp',mob:'img/parques/busch-mobile.webp'}
};
const pb=$('#parks'),pi=$('#parkinfo');
Object.keys(parks).forEach((k,i)=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>{$$('button',pb).forEach(x=>x.classList.remove('on'));b.classList.add('on');const p=parks[k],pic=p.pc||p.mob?`<div class="park-media${!p.pc?' is-portrait':''}"><picture>${p.mob?`<source media="(max-width: 759px)" srcset="${p.mob}">`:''}<img src="${p.pc||p.mob}" alt="${k}" decoding="async"></picture></div>`:'',tags=p.tags?`<div class="park-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>`:'';pi.innerHTML=`<div class="park-card anim${pic?' has-pic':''}">${pic}<div class="park-copy"><span class="park-day">${p.day}</span><h3>${k}</h3><p>${p.d}</p>${tags}</div></div>`};pb.append(b);if(!i)b.click()});
(function(){const sec=$('#parques');if(!sec)return;const warm=()=>{const mob=innerWidth<=759;Object.values(parks).forEach(p=>{const u=mob?(p.mob||p.pc):(p.pc||p.mob);if(u){const im=new Image();im.decoding='async';im.src=u}})};if('IntersectionObserver' in window){const po=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){po.disconnect();warm()}},{rootMargin:'450px 0px'});po.observe(sec)}else warm()})();
// itinerary
const days=[[13,'Mar','Corrientes','¡Comienza la aventura!','Encuentro en el Shopping Centenario de Corrientes y salida en bus a Asunción, donde empieza el viaje internacional.','','viaje','Salida'],
[14,'Mié','Asunción · Panamá · Orlando','Bienvenidos a Orlando','Conexión en Panamá y llegada a Orlando. Paramos en Walmart para compras y vamos al hotel.','Cena: Golden Corral','viaje','Llegada'],
[15,'Jue','Orlando','Animal Kingdom y Disney Springs','Día en Disney\'s Animal Kingdom y, más tarde, tiendas y ambiente en Disney Springs.','Cena: Golden Corral','disney','Disney'],
[16,'Vie','Orlando','Universal Studios y noche de fiesta','Atracciones en Universal Studios y fiesta en The Wharf at Sunset Walk.','','universal','Universal'],
[17,'Sáb','Orlando','Volcano Bay e Islands of Adventure','Una jornada completa en los parques de Universal.','Cena: Hard Rock Cafe','universal','Universal'],
[18,'Dom','Orlando','Hollywood Studios y show de cierre','Un día de cine en Disney\'s Hollywood Studios, con show de cierre por la noche.','','disney','Disney'],
[19,'Lun','Orlando','Epic Universe','Un nuevo mundo de aventuras con sus espacios temáticos y atracciones.','Cena: Golden Corral','universal','Universal'],
[20,'Mar','Orlando','Magic Kingdom','Toda la magia de Disney en uno de los parques más emblemáticos del mundo.','','disney','Disney'],
[21,'Mié','Orlando','EPCOT y show de cierre','Cultura, tecnología y entretenimiento, y el show de cierre del parque.','','disney','Disney'],
[22,'Jue','Orlando','Busch Gardens','Un día de emociones y aventura en Tampa.','Cena: Golden Corral','otros','Tampa'],
[23,'Vie','Orlando','SeaWorld','Atracciones y experiencias del mundo marino.','Cena: Golden Corral','otros','SeaWorld'],
[24,'Sáb','Orlando','Día de compras','Jornada en Orlando International Premium Outlets.','Cena: Golden Corral','miami','Compras'],
[25,'Dom','Orlando · Miami','¡Nos vamos a Miami!','Viajamos a Miami con parada para almorzar en Fort Pierce. Llegamos, nos instalamos y descansamos.','Almuerzo en Fort Pierce','miami','Miami'],
[26,'Lun','Miami','Playa y Sawgrass Mills','Mañana libre de playa y tarde en Sawgrass Mills.','','miami','Miami'],
[27,'Mar','Miami','Brickell, Bayside y fiesta de despedida','Mañana de playa, paseo por Brickell Center y Bayside Marketplace, y fiesta de despedida a bordo de un barco.','Cena: Black Market','miami','Miami'],
[28,'Mié','Miami · Panamá','Regreso a casa','Desayuno, tiempo libre y traslado al aeropuerto. Conexión en Panamá.','','viaje','Regreso'],
[29,'Jue','Asunción · Corrientes','Hasta la próxima aventura','Llegada a Asunción y traslado en bus a Corrientes. Fin del viaje en el Shopping Centenario.','','viaje','Regreso']];
const tl=$('#tl'),tlf=$('#tl-filters');
days.forEach(d=>{const e=document.createElement('div');e.className='day';e.dataset.cat=d[6];
e.innerHTML=`<button aria-expanded="false"><span class="d">${d[0]}<small>${d[1]}</small></span><span class="t">${d[3]}<span class="day-tag">${d[7]}</span><small>${d[2]}</small></span><span class="chev">▾</span></button><div class="body"><div><p>${d[4]}</p>${d[5]?'<em>'+d[5]+'</em>':''}</div></div>`;
const b=$('button',e);b.onclick=()=>{const o=e.classList.toggle('open');b.setAttribute('aria-expanded',o)};tl.append(e)});
if(tlf){
  [['all','Todos'],['disney','Disney'],['universal','Universal'],['otros','Otros parques'],['miami','Miami y compras']].forEach(([k,lbl],idx)=>{
    const b=document.createElement('button');b.type='button';b.textContent=lbl;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(!idx));if(!idx)b.classList.add('on');
    b.onclick=()=>{$$('button',tlf).forEach(x=>{x.classList.remove('on');x.setAttribute('aria-selected','false')});b.classList.add('on');b.setAttribute('aria-selected','true');$$('.day',tl).forEach(el=>el.classList.toggle('hide',k!=='all'&&el.dataset.cat!==k));if(typeof tick==='function')tick()};
    tlf.append(b);
  });
}
// packing (persistent)
const items=['2 pares de zapatillas','Ojotas o Crocs','Pijama','9 pares de medias','6 bermudas o shorts','12 remeras','2 trajes de baño','Toalla de microfibra','2 jeans','Poncho de lluvia','Anteojos de sol','Gorra','Protector solar FPS 30+','Shampoo y enjuague','Jabón y artículos de higiene'];
const PACK_KEY='qv-pack-2027';
const loadPack=()=>{try{const s=JSON.parse(localStorage.getItem(PACK_KEY)||'[]');return Array.isArray(s)?s:[]}catch(e){return []}};
const savePack=arr=>{try{localStorage.setItem(PACK_KEY,JSON.stringify(arr))}catch(e){}};
const packEl=$('#pack'),packCnt=$('#pack-count'),packFill=$('#pack-fill'),packReset=$('#pack-reset');
const saved=new Set(loadPack());
packEl.innerHTML=items.map((t,i)=>`<label><input type="checkbox" data-i="${i}"${saved.has(i)?' checked':''}><span>${t}</span></label>`).join('');
const syncPack=()=>{const checked=$$('input:checked',packEl).map(x=>+x.dataset.i);savePack(checked);if(packCnt)packCnt.textContent=checked.length+' / '+items.length+' listos';if(packFill)packFill.style.width=Math.round((checked.length/items.length)*100)+'%';if(packReset)packReset.hidden=!checked.length};
packEl.addEventListener('change',syncPack);
if(packReset)packReset.onclick=()=>{$$('input',packEl).forEach(x=>x.checked=false);syncPack()};
syncPack();
// nav
const nav=$('#nav'),bg=$('.burger'),ls=$$('.links a');
function setMenu(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')}
ls.forEach((a,i)=>{a.style.setProperty('--i',i);a.addEventListener('click',()=>setMenu(false))});
bg.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('pointerdown',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const secs=ls.map(a=>document.getElementById(a.hash.slice(1)));
addEventListener('scroll',()=>{let k=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=i});ls.forEach((a,i)=>a.classList.toggle('act',i===k))},{passive:true});
$('#yr').textContent=new Date().getFullYear();
// reels + contacto
const vio=new IntersectionObserver(es=>es.forEach(x=>{const v=x.target;if(x.isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.4});
const reels=$$('.reel');
const setSound=(target,on)=>reels.forEach(r=>{const v=$('video',r),b=$('.sound-btn',r),l=$('.sound-label',b),act=on&&r===target;v.muted=!act;if(act)v.play().catch(()=>{});b.setAttribute('aria-pressed',String(act));b.setAttribute('aria-label',act?'Silenciar sonido':'Activar sonido');l.textContent=act?'Sonido activo':'Activar sonido'});
reels.forEach(r=>{const v=$('video',r);v.muted=true;vio.observe(v);const b=document.createElement('button');b.type='button';b.className='sound-btn';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','Activar sonido');b.innerHTML='<svg class="sp-off" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><svg class="sp-on" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span class="sound-label">Activar sonido</span>';b.onclick=()=>setSound(r,v.muted);r.append(b)});
const sel=$('#cform select[name="consulta"]');
let setConsulta=()=>{};
if(sel){
  sel.hidden=true;
  const w=document.createElement('div');w.className='cselect';
  const btn=document.createElement('button');btn.type='button';btn.className='cs-btn';btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
  const lbl=document.createElement('span');lbl.textContent=sel.value;
  const ch=document.createElement('span');ch.className='cs-chev';ch.setAttribute('aria-hidden','true');ch.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  btn.append(lbl,ch);
  const ul=document.createElement('ul');ul.className='cs-menu';ul.setAttribute('role','listbox');
  const setOpen=o=>{w.classList.toggle('open',o);btn.setAttribute('aria-expanded',String(o))};
  setConsulta=val=>{const idx=[...sel.options].findIndex(o=>o.textContent===val||o.value===val);if(idx<0)return;sel.selectedIndex=idx;lbl.textContent=sel.options[idx].textContent;$$('.cs-opt',ul).forEach((x,j)=>x.setAttribute('aria-selected',String(j===idx)))};
  [...sel.options].forEach((o,idx)=>{
    const li=document.createElement('li');li.className='cs-opt';li.setAttribute('role','option');li.textContent=o.textContent;li.setAttribute('aria-selected',String(idx===sel.selectedIndex));
    li.onclick=()=>{setConsulta(o.textContent);setOpen(false)};
    ul.append(li);
  });
  btn.onclick=e=>{e.stopPropagation();setOpen(!w.classList.contains('open'))};
  document.addEventListener('pointerdown',e=>{if(!w.contains(e.target))setOpen(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
  w.append(btn,ul);sel.after(w);
}
const priceCta=$('#price-cta'),contactoSec=$('#contacto');
if(priceCta&&contactoSec){
  priceCta.addEventListener('click',e=>{e.preventDefault();setConsulta('Consultar el plan de pagos');contactoSec.scrollIntoView({behavior:'smooth'});const n=$('#cform input[name="nombre"]');if(n)setTimeout(()=>n.focus({preventScroll:true}),450)});
}
const shareBtn=$('#share-btn');
if(shareBtn){
  shareBtn.onclick=()=>{
    const txt='Mirá este viaje grupal a Disney y Miami (13 al 29 de julio de 2027) con Quo Vadis · 17 días, 9 parques, USD 5.650: '+location.href.split('#')[0];
    if(navigator.share){navigator.share({title:'Disney 2027 · Quo Vadis',text:'Mirá este viaje grupal a Disney y Miami (13 al 29 de julio de 2027) con Quo Vadis · USD 5.650',url:location.href.split('#')[0]}).catch(()=>{})}
    else{open('https://wa.me/?text='+encodeURIComponent(txt),'_blank','noopener')}
  };
}
const WA='5493794777722'; // número con código de país, ej. 5493794000000. Vacío = WhatsApp deja elegir el contacto
$('#cform').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),g=k=>(f.get(k)||'').toString().trim();
const L=['Hola Quo Vadis! Quiero información sobre Disney Clásico 2027 (13 al 29 de julio).','','Nombre y apellido: '+g('nombre')+' '+g('apellido'),'Teléfono: '+g('telefono')];
if(g('localidad'))L.push('Localidad: '+g('localidad'));L.push('Consulta: '+g('consulta'));if(g('mensaje'))L.push('Mensaje: '+g('mensaje'));
const a=document.createElement('a');a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n'));a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()});
// count-up + confetti
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
function confetti(el){const r=el.getBoundingClientRect();for(let i=0;i<30;i++){const c=document.createElement('i');c.className='cf';c.style.cssText='left:'+(r.left+r.width/2)+'px;top:'+(r.top+Math.min(r.height/2,220))+'px;background:'+COL[i%4]+';--x:'+(Math.random()-.5)*600+'px;--y:'+(-120-Math.random()*260)+'px;--r:'+Math.random()*720+'deg';document.body.append(c);setTimeout(()=>c.remove(),1700)}}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function count(el,delay){const t=el.textContent,v=+t.replace(/\D/g,''),pre=t.replace(/[\d.]+$/,'');if(still)return;el.textContent=pre+'0';setTimeout(()=>{const t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/650),e=1-Math.pow(1-p,3);el.textContent=pre+fmt(Math.round(v*e));if(p<1)requestAnimationFrame(f)})(t0)},delay)}
const nums=[...$$('.facts b'),...$$('.price b')];
nums.forEach(b=>{const t=b.textContent;if(!still)b.textContent=t.replace(/[\d.]+$/,'')+'0';b.dataset.t=t});
const io2=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;io2.unobserve(x.target);const g=x.target;if(g.classList.contains('price')){setTimeout(()=>{const r=g.getBoundingClientRect();if(r.top<innerHeight*.6&&r.bottom>innerHeight*.25)confetti(g)},450)}$$('b',g).forEach((b,i)=>{b.textContent=b.dataset.t;count(b,i*60)})}),{threshold:.15});
$$('.facts,.price').forEach(g=>io2.observe(g));
// scroll motion + route map (desktop horizontal & mobile vertical)
const dv=$$('.div'),bar=$('.bar'),rider=$('.rider'),rmWrap=$('#route-map');
const rmItems=rmWrap?$$('svg',rmWrap).map(svg=>{const p=$('.rm-prog',svg),plane=$('.rm-plane',svg),len=p&&p.getTotalLength?p.getTotalLength():0;if(p&&len){p.style.strokeDasharray=len;p.style.strokeDashoffset=len}return{svg,p,plane,len,stops:$$('.rm-stop',svg)}}):[];
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.reveal').forEach(r=>io.observe(r));
function tick(){const vh=innerHeight;
dv.forEach(d=>{const r=d.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const p=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height)));const s=$('svg',d);s.style.transform=`translateX(${p*(d.clientWidth-s.clientWidth)}px)`+(d.classList.contains('road')?'':` translateY(${Math.sin(p*6.3)*-10}px) rotate(${Math.cos(p*6.3)*-5}deg)`)});
if(rmWrap&&rmItems.length){const rr=rmWrap.getBoundingClientRect(),span=Math.max(rr.height*.92,vh*.45),rp=Math.min(1,Math.max(0,(vh*.76-rr.top)/span));rmItems.forEach(({p,plane,len,stops})=>{if(p&&len){p.style.strokeDashoffset=(len*(1-rp)).toFixed(1);if(plane&&p.getPointAtLength){const d=len*rp,pt=p.getPointAtLength(d),pt2=p.getPointAtLength(d<len-2?d+2:Math.max(0,d-2)),ang=Math.atan2(d<len-2?pt2.y-pt.y:pt.y-pt2.y,d<len-2?pt2.x-pt.x:pt.x-pt2.x)*180/Math.PI;plane.setAttribute('transform',`translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)}) rotate(${ang.toFixed(1)})`)}}stops.forEach(st=>st.classList.toggle('on',rp>=+(st.dataset.at||0)))})}
const r=tl.getBoundingClientRect(),h=Math.min(r.height,Math.max(0,vh*.55-r.top));bar.style.height=h+'px';rider.style.top=Math.max(0,h-22)+'px'}
let raf=0;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;tick()})},{passive:true});addEventListener('resize',tick);tick();

// intro ventanillas
const CASTLE_IMG=''; // foto propia del castillo (URL o data URI). Vacío = ilustración
(function(){const it=document.getElementById('intro');if(!it)return;const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function done(){if(it.dataset.done)return;it.dataset.done=1;if(!root.classList.contains('hero-go')){root.classList.add('hero-go');go(0)}it.classList.add('end');setTimeout(()=>{root.classList.remove('intro-on');it.remove()},550)}
if(reduce){it.remove();root.classList.remove('intro-on');return}
if(CASTLE_IMG)$$('.cimg',it).forEach(e=>e.style.backgroundImage='url("'+CASTLE_IMG+'")');
const cab=$('#cabin'),T=[],at=(ms,f)=>T.push(setTimeout(f,ms));
const move=e=>{if(it.classList.contains('zoom'))return;cab.style.setProperty('--tx',((e.clientX/innerWidth-.5)*-12)+'px');cab.style.setProperty('--ty',((e.clientY/innerHeight-.5)*-8)+'px')};
addEventListener('pointermove',move);
const first=(innerWidth<=700&&HERO_MOBILE[0])||HERO_IMGS[0];
const pre=Promise.race([new Promise(r=>{if(!first)return r();const im=new Image();im.src=first;(im.decode?im.decode():Promise.reject()).then(r,r)}),new Promise(r=>setTimeout(r,2500))]);
pre.then(()=>{
at(150,()=>it.classList.add('open'));
at(950,()=>{cab.style.setProperty('--tx','0px');cab.style.setProperty('--ty','0px');cab.style.setProperty('--s',innerWidth<700?2.6:3.2);it.classList.add('zoom','reveal')});
at(1750,()=>it.classList.add('title'));at(2150,()=>{root.classList.add('hero-go');go(0)});
at(3100,()=>{removeEventListener('pointermove',move);done()});});
$('.iskip',it).onclick=()=>{T.forEach(clearTimeout);done()};
})();
// pasaje + cuenta regresiva
(function(){const n=$('#cdn');if(!n)return;const a=$('#cd1'),b=$('#cd2'),m=$('#cdmsg'),T=new Date(2027,6,13);let last=null;
const days=()=>{const t=new Date();return Math.round((T-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5)};
function render(anim){const d=days();if(d===last)return;last=d;
if(d>0){a.textContent=d===1?'FALTA':'FALTAN';b.textContent=d===1?'DÍA PARA DESPEGAR':'DÍAS PARA DESPEGAR';n.hidden=false;m.setAttribute('aria-label',a.textContent+' '+d+' '+b.textContent);
if(anim&&!still){const t0=performance.now();(function f(x){const p=Math.min(1,(x-t0)/1600);n.textContent=Math.round(d*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}else n.textContent=d}
else{a.textContent='';n.hidden=true;b.textContent=d===0?'¡HOY COMIENZA LA AVENTURA!':'¡LA AVENTURA YA COMENZÓ!';m.removeAttribute('aria-label')}}
render(false);
const o=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){o.disconnect();if(days()>0){last=null;render(true)}}}),{threshold:.4});o.observe($('#bp'));
setInterval(()=>render(false),60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)render(false)});
})();

/* Mickey & Minnie al pasar por cada seccion */
(function(){
const face='<circle cx="24" cy="26" r="22" fill="#111"/><circle cx="96" cy="26" r="22" fill="#111"/><circle cx="60" cy="72" r="42" fill="#111"/><path d="M60 50c-8-10-30-6-30 14 0 22 18 40 30 40s30-18 30-40c0-20-22-24-30-14z" fill="#f6c9a0"/><ellipse cx="48" cy="62" rx="8" ry="12" fill="#fff"/><ellipse cx="72" cy="62" rx="8" ry="12" fill="#fff"/><circle class="pup" cx="50" cy="64" r="4" fill="#111"/><circle class="pup" cx="70" cy="64" r="4" fill="#111"/><ellipse cx="60" cy="80" rx="8" ry="6" fill="#111"/><path d="M42 90q18 16 36 0" stroke="#111" stroke-width="3" fill="#7a1010" stroke-linecap="round"/>';
const bow='<g class="bow"><path d="M60 22L36 8v28z M60 22l24-14v28z" fill="#e41e2b"/><circle cx="60" cy="22" r="7" fill="#c41420"/><circle cx="46" cy="22" r="2" fill="#fff"/><circle cx="74" cy="22" r="2" fill="#fff"/></g>';
const hand='<svg class="hand" viewBox="0 0 40 40"><circle cx="20" cy="22" r="14" fill="#fff" stroke="#111" stroke-width="3"/></svg>';
const PERSONAJES=['mickey','minnie','donald','daisy','goofy','pluto','stitch'];const EXT='webp';const DIRS=['img/personajes/','img/'];
const mkImg=(name,side)=>new Promise(ok=>{const im=new Image();im.alt='';im.decoding='async';let k=0;im.src=DIRS[0]+name+'.'+EXT;im.onload=()=>{const d=document.createElement('div');d.className='toon pic '+side+' a'+(PERSONAJES.indexOf(name)%3);d.setAttribute('aria-hidden','true');d.appendChild(im);ok(d)};im.onerror=()=>{if(++k<DIRS.length)im.src=DIRS[k]+name+'.'+EXT;else ok(null)}});
const mk=(minnie,side)=>{const d=document.createElement('div');d.className='toon '+side;d.setAttribute('aria-hidden','true');d.innerHTML='<svg viewBox="0 0 120 120"><g class="mm">'+face+(minnie?bow:'')+'</g></svg>'+hand;return d};
const tio=new IntersectionObserver(es=>es.forEach(x=>{const t=x.target.querySelector(':scope>.toon');if(t)t.classList.toggle('show',x.isIntersecting)}),{threshold:.05});
let n=0;
const hosts=[];
document.querySelectorAll('section').forEach(s=>{
 if(s.id==='pasaje')return;
 const host=s.classList.contains('band')?s.querySelector(':scope>.in'):s;if(host)hosts.push(host);
});
hosts.forEach((host,i)=>{
 const side=i%2?'l':'r',name=PERSONAJES[i%PERSONAJES.length];
 mkImg(name,side).then(el=>{
  if(!el){if(name==='mickey'||name==='minnie')el=mk(name==='minnie',side);else return}
  host.classList.add('hasToon');host.insertBefore(el,host.firstChild);tio.observe(host);
 });
});
})();

/* rendimiento: pausar el carrusel del hero cuando no se ve */
(function(){const h=document.getElementById('hero');if(!h||!('IntersectionObserver' in window))return;
new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){clearInterval(timer);timer=setInterval(()=>go(cur+1),6000)}else clearInterval(timer)}),{threshold:0}).observe(h)})();
/* parallax suave en las fotos del hero (solo PC, sin "reducir movimiento") */
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches||innerWidth<=700)return;
const h=document.getElementById('hero');if(!h)return;let raf=0,vis=true;
new IntersectionObserver(es=>es.forEach(x=>vis=x.isIntersecting)).observe(h);
addEventListener('scroll',()=>{if(raf||!vis)return;raf=requestAnimationFrame(()=>{raf=0;const y=Math.min(scrollY,innerHeight);h.style.setProperty('--py',(y*.18).toFixed(1)+'px')})},{passive:true});
})();
/* pase de abordar 3D: tilt en desktop + flip frente/dorso */
(function(){const bp=$('#bp'),front=$('.t3d-front',bp),back=$('.t3d-back',bp);if(!bp||!front||!back)return;
$$('.tflip',bp).forEach(b=>b.onclick=()=>{const fl=bp.classList.toggle('flipped');front.setAttribute('aria-hidden',String(fl));back.setAttribute('aria-hidden',String(!fl))});
if(!matchMedia('(hover:hover) and (pointer:fine)').matches||still)return;
bp.addEventListener('pointermove',e=>{if(bp.classList.contains('flipped'))return;const r=bp.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;bp.style.setProperty('--rx',((.5-py)*8).toFixed(2)+'deg');bp.style.setProperty('--ry',((px-.5)*10).toFixed(2)+'deg');bp.style.setProperty('--mx',(px*100).toFixed(1)+'%');bp.style.setProperty('--my',(py*100).toFixed(1)+'%')});
bp.addEventListener('pointerleave',()=>{bp.style.removeProperty('--rx');bp.style.removeProperty('--ry')});
})();
/* FAQ acordeon */
(function(){const list=$('#faq-list');if(!list)return;
const faqs=[
  ['¿Quiénes acompañan al grupo y cómo se cuidan los documentos?','El viaje cuenta con tour conductors de Quo Vadis durante todo el recorrido. Los documentos personales quedan bajo su custodia para mayor seguridad.'],
  ['¿Qué comidas están incluidas en el paquete?','El programa incluye pensión completa: desayuno, almuerzo y cena todos los días, además de cenas temáticas previstas en el itinerario.'],
  ['¿Qué cobertura médica tiene el viaje?','Cada pasajero cuenta con seguro de asistencia Premium con cobertura de hasta USD 500.000.'],
  ['¿Qué equipaje se puede llevar?','Una valija despachada mediana con ruedas (70 × 54 × 31 cm, hasta 23 kg) con candado, más una mochila de mano para llevar en cabina sin objetos de valor en la bodega.'],
  ['¿Cuánto dinero en efectivo se sugiere llevar?','La agencia sugiere un mínimo de USD 1.000 por pasajero en efectivo, preferentemente en una riñonera segura.'],
  ['¿Cómo funciona la reserva y el plan de pagos?','Se reserva con USD 600 y se completa en etapas (30% en agosto 2026, 50% en enero y 100% en mayo 2027). Una vez señado el viaje, los servicios nuevos que se agreguen no tienen costo extra; la reserva y pagos no son reintegrables en caso de cancelación.']
];
faqs.forEach(([q,a])=>{const it=document.createElement('div');it.className='faq-item';it.innerHTML=`<button type="button" class="faq-q" aria-expanded="false"><span>${q}</span><span class="faq-chev" aria-hidden="true">▾</span></button><div class="faq-a"><div><p>${a}</p></div></div>`;const btn=$('.faq-q',it);btn.onclick=()=>{const o=it.classList.toggle('open');btn.setAttribute('aria-expanded',String(o))};list.append(it)});
})();
/* shopping brands marquee */
(function(){const tr=$('#shop-track');if(!tr)return;
const brands=[
  ['Walmart','Orlando','<svg viewBox="0 0 130 28"><text x="0" y="21" font-family="DM Sans,sans-serif" font-weight="800" font-size="18" fill="currentColor">Walmart</text><g transform="translate(88,14)" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round"><line x1="0" y1="-9" x2="0" y2="-4"/><line x1="0" y1="4" x2="0" y2="9"/><line x1="-8" y1="-4.5" x2="-3.5" y2="-2"/><line x1="3.5" y1="2" x2="8" y2="4.5"/><line x1="8" y1="-4.5" x2="3.5" y2="-2"/><line x1="-3.5" y1="2" x2="-8" y2="4.5"/></g></svg>'],
  ['Disney Springs','Paseo & Tiendas','<svg viewBox="0 0 148 28"><text x="74" y="20" text-anchor="middle" font-family="Fraunces,serif" font-weight="800" font-size="16" fill="var(--shop-accent)">Disney Springs</text></svg>'],
  ['Premium Outlets','Orlando','<svg viewBox="0 0 156 28"><text x="78" y="20" text-anchor="middle" font-family="DM Sans,sans-serif" font-weight="800" font-size="14" letter-spacing="1.2" fill="currentColor">PREMIUM OUTLETS</text></svg>'],
  ['Sawgrass Mills','Miami','<svg viewBox="0 0 145 28"><text x="72" y="20" text-anchor="middle" font-family="Fraunces,serif" font-weight="800" font-size="16" fill="var(--red)">Sawgrass Mills</text></svg>'],
  ['Brickell City Centre','Miami','<svg viewBox="0 0 148 28"><text x="74" y="20" text-anchor="middle" font-family="DM Sans,sans-serif" font-weight="700" font-size="14" letter-spacing="1.4" fill="currentColor">BRICKELL</text></svg>'],
  ['Nike','Deportes','<svg viewBox="0 0 90 28"><path d="M16 19c14 5 38-3 58-12-17 11-40 20-56 17-7-1-10-8-4-15-2 5 0 9 2 10z" fill="currentColor"/></svg>'],
  ['Apple','Tecnología','<svg viewBox="0 0 90 28"><path d="M48 8c1.3-1.6 2.2-3.7 1.9-5.8-1.9.1-4.1 1.3-5.4 2.8-1.2 1.4-2.2 3.5-1.9 5.6 2.1.2 4.2-1 5.4-2.6zm4.5 5.4c-2.5.1-4.6 1.4-5.8 1.4-1.2 0-3.1-1.3-5.1-1.3-2.6 0-5 1.5-6.4 3.9-2.7 4.7-.7 11.7 1.9 15.5 1.3 1.9 2.8 4 4.9 3.9 2-.1 2.7-1.3 5.1-1.3 2.4 0 3 1.3 5.1 1.2 2.1 0 3.5-1.9 4.8-3.8 1.5-2.2 2.1-4.3 2.1-4.4-.1 0-4.1-1.6-4.1-6.2 0-3.9 3.2-5.8 3.3-5.9-1.8-2.7-4.6-3-5.8-3z" transform="translate(0,2) scale(.72)" fill="currentColor"/></svg>'],
  ['Sephora','Beauty','<svg viewBox="0 0 120 28"><text x="60" y="20" text-anchor="middle" font-family="DM Sans,sans-serif" font-weight="700" font-size="16" letter-spacing="3" fill="currentColor">SEPHORA</text></svg>'],
  ['Adidas','Deportes','<svg viewBox="0 0 90 28"><g fill="currentColor"><polygon points="24,22 29,22 24,14 19,16"/><polygon points="34,22 39,22 31,9 26,11"/><polygon points="44,22 49,22 38,4 33,6"/><text x="54" y="22" font-family="DM Sans,sans-serif" font-weight="800" font-size="13">adidas</text></g></svg>'],
  ['Zara','Moda','<svg viewBox="0 0 96 28"><text x="48" y="21" text-anchor="middle" font-family="Fraunces,serif" font-weight="800" font-size="20" letter-spacing="2" fill="currentColor">ZARA</text></svg>'],
  ['LEGO','Disney Springs','<svg viewBox="0 0 96 28"><rect x="16" y="3" width="64" height="22" rx="4" fill="#e41e2b"/><text x="48" y="19" text-anchor="middle" font-family="DM Sans,sans-serif" font-weight="800" font-size="15" fill="#fff">LEGO</text></svg>']
];
const mk=(clone)=>brands.map(([name,sub,svg])=>`<div class="shop-card"${clone?' aria-hidden="true"':''}><div class="shop-logo" aria-label="${name}">${svg}</div><span class="shop-sub">${sub}</span></div>`).join('');
tr.innerHTML=mk(false)+mk(true);
})();
/* boton flotante de consulta */
(function(){const wa=$('#wa-float'),h=$('#hero'),c=$('#contacto'),f=$('#footer-contacto');if(!wa||!h||!('IntersectionObserver' in window))return;
let heroOn=true,endOn=false;
const sync=()=>wa.classList.toggle('show',!heroOn&&!endOn);
new IntersectionObserver(es=>{heroOn=es[0].isIntersecting;sync()},{threshold:.15}).observe(h);
const eo=new IntersectionObserver(es=>{endOn=es.some(x=>x.isIntersecting);sync()},{threshold:.05});
if(c)eo.observe(c);if(f)eo.observe(f);
})();
