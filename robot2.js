(function(){
var css='.top{transition:padding .25s}.top .tagl,.top #sub,.top .logo svg,.top .srch,.top .cats button,.top .cats .cpic,.top .cats .cpic img{transition:all .25s ease}'+
'.top.cmp{padding-top:calc(6px + env(safe-area-inset-top))!important;padding-bottom:6px!important}'+
'.top.cmp .tagl,.top.cmp #sub{display:none!important}.top.cmp .logo svg{width:24px;height:24px}.top.cmp .logo b{font-size:1em}'+
'.top.cmp .icon{width:34px;height:34px;min-width:34px}'+
'.top.cmp .srch{padding-top:4px!important;padding-bottom:4px!important;margin-top:6px!important;min-height:0}.top.cmp .srch input{font-size:.9em;padding-top:4px;padding-bottom:4px}'+
'.top.cmp .cwrap{margin-top:6px!important}.top.cmp .cats button{padding:4px 10px!important;font-size:.78em!important;min-height:0!important}'+
'.top.cmp .cats .cpic{width:20px!important;height:20px!important}.top.cmp .cats .cpic img{width:20px!important;height:20px!important}'+
'.top.cmp .srch{height:38px!important;min-height:38px!important;padding:0 14px!important;display:flex!important;align-items:center!important;gap:6px;margin-top:6px!important;border-radius:12px!important}.top.cmp .srch input{height:36px!important;padding:0 0 0 10px!important;font-size:.9em!important}'+'.top.cmp .cwrap{margin-top:6px!important}.top.cmp .cats{padding-top:2px!important;padding-bottom:4px!important;gap:6px!important}.top.cmp .cats button{height:32px!important;min-height:32px!important;padding:0 11px!important;font-size:.78em!important}'+'.top.cmp .cats .cpic,.top.cmp .cats .cpic img,.top.cmp .cats button img{width:20px!important;height:20px!important}.top.cmp .cnav{width:26px!important;height:26px!important}'+'.perks{display:flex;flex-wrap:wrap;gap:5px;margin:10px 0 2px}.perks i{font-style:normal;font-size:.72em;font-weight:700;padding:4px 9px;border-radius:999px;background:#ffffff14;color:#f3ead9;border:1px solid #e8c27a55;white-space:nowrap}'+
'.perks i.on{background:linear-gradient(135deg,#e8c27a,#b8894a);color:#1c1a18;border-color:transparent}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* компактная шапка при прокрутке */
var top=document.querySelector('header.top');
function sy(){return Math.max(window.scrollY||0,document.documentElement.scrollTop||0,document.body.scrollTop||0)}
function onS(){}
window.addEventListener('scroll',onS,{passive:true});document.addEventListener('scroll',onS,{passive:true,capture:true});onS();
/* подсказки: первая — про все плюсы, на каждой — полоска плюсов */
var PERKS=['⚖️ Сравниваю цены','🔁 Нахожу аналоги дешевле','📈 История цены','🔔 Звоночек о скидке','🎁 Бонусы и карты','🚚 Всё одной доставкой'];
var HL=[[0,1,2,3,4,5],[0],[2],[3],[1],[4],[5],[0],[0]];
var T1B='Полдня на сравнение цен? Мне хватит секунды. Найду дешевле — и даже равноценную замену подешевле. А заказ из всех магазинов — в один клик.',
T1P='Сравниваю Ленту, Магнит, Перекрёсток и Пятёрочку, предлагаю аналоги того же качества, проверяю по истории, настоящая ли скидка, сообщу 🔔, когда товар подешевеет, и учту Ваши бонусы. Привезут всё одновременно.';
function deco(){var box=document.getElementById('slides');if(!box)return;var sl=box.querySelectorAll('.sl');
sl.forEach(function(s,i){var c=s.firstElementChild;if(!c)return;
if(i===0){var b=c.querySelector('b'),p=c.querySelector('p');if(b&&b.textContent!==T1B)b.textContent=T1B;if(p&&p.textContent!==T1P)p.textContent=T1P}
if(!c.querySelector('.perks')){var h=HL[i]||[];var d=document.createElement('div');d.className='perks';
d.innerHTML=PERKS.map(function(t,j){return '<i class="'+(h.indexOf(j)>=0&&i>0?'on':'')+'">'+t+'</i>'}).join('');
var cta=c.querySelector('.cta');c.insertBefore(d,cta||null)}})}
deco();var sb=document.getElementById("slides");
var mo=new MutationObserver(function(){mo.disconnect();deco();mo.observe(sb,{childList:true,subtree:true})});if(sb)mo.observe(sb,{childList:true,subtree:true});
/* иконки в стиле робота */
function d(x){return '<defs><linearGradient id="'+x+'p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#efe7da"/><stop offset="1" stop-color="#c9bba4"/></linearGradient>'+
'<linearGradient id="'+x+'v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f44"/><stop offset="1" stop-color="#040506"/></linearGradient>'+
'<linearGradient id="'+x+'o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc27a"/><stop offset="1" stop-color="#ff5418"/></linearGradient>'+
'<filter id="'+x+'g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'}
function eyes(x,cx,cy,gap,w){w=w||4.6;return '<g filter="url(#'+x+'g)"><rect x="'+(cx-gap-w/2)+'" y="'+(cy-1.4)+'" width="'+w+'" height="2.8" rx="1.4" fill="#69ffc4"/><rect x="'+(cx+gap-w/2)+'" y="'+(cy-1.4)+'" width="'+w+'" height="2.8" rx="1.4" fill="#69ffc4"/></g>'}
var SH='<ellipse cx="24" cy="44.5" rx="14" ry="2" fill="#0006"/>';
function shine(x1,y1,x2,y2){return '<path d="M'+x1+' '+y1+'Q'+((x1+x2)/2)+' '+(y1-2)+' '+x2+' '+y2+'" stroke="#fff" stroke-opacity=".8" stroke-width="1.6" fill="none" stroke-linecap="round"/>'}
var I={};
I.vHome=function(x){return '<svg viewBox="0 0 48 48">'+d(x)+SH+'<path d="M5.5 22.5 24 7.5l18.5 15" stroke="url(#'+x+'v)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+
'<rect x="32" y="8" width="5" height="8" rx="1.6" fill="url(#'+x+'o)" filter="url(#'+x+'g)"/>'+
'<path d="M10 22 24 11l14 11v16a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="url(#'+x+'p)"/>'+
'<rect x="14.5" y="25" width="19" height="9" rx="4.5" fill="url(#'+x+'v)"/>'+eyes(x,24,29.5,4.2)+shine(15,24,22,17)+'</svg>'};
I.vCat=function(x){return '<svg viewBox="0 0 48 48">'+d(x)+SH+'<rect x="5" y="5" width="17" height="17" rx="5.5" fill="url(#'+x+'p)"/><rect x="26" y="5" width="17" height="17" rx="5.5" fill="url(#'+x+'v)"/>'+
'<rect x="5" y="26" width="17" height="17" rx="5.5" fill="url(#'+x+'p)"/><rect x="26" y="26" width="17" height="17" rx="5.5" fill="url(#'+x+'p)"/>'+eyes(x,34.5,13.5,3.6,4)+
'<circle cx="13.5" cy="34.5" r="3" fill="url(#'+x+'o)" filter="url(#'+x+'g)"/>'+shine(8,9,15,8)+shine(29,30,36,29)+'</svg>'};
I.vPromo=function(x){return '<svg viewBox="0 0 48 48">'+d(x)+SH+'<path d="M8 8h15.5a4 4 0 0 1 2.8 1.2l14.5 14.5a4 4 0 0 1 0 5.6L29.3 40.8a4 4 0 0 1-5.6 0L9.2 26.3A4 4 0 0 1 8 23.5z" fill="url(#'+x+'p)"/>'+
'<circle cx="15" cy="15" r="3" fill="url(#'+x+'o)" filter="url(#'+x+'g)"/><circle cx="26" cy="26.5" r="8.5" fill="url(#'+x+'v)"/>'+
'<g stroke="#69ffc4" stroke-width="2" stroke-linecap="round" fill="none" filter="url(#'+x+'g)"><path d="M29 22.5 23 30.5"/><circle cx="23.2" cy="23.5" r="1.6"/><circle cx="28.8" cy="29.5" r="1.6"/></g>'+shine(11,11,20,9.5)+'</svg>'};
I.vSets=function(x){return '<svg viewBox="0 0 48 48">'+d(x)+SH+'<path d="M30 30 40.5 40.5" stroke="url(#'+x+'v)" stroke-width="6.5" stroke-linecap="round"/><path d="M36.5 36.5 40.5 40.5" stroke="url(#'+x+'o)" stroke-width="6.5" stroke-linecap="round"/>'+
'<circle cx="20" cy="20" r="15" fill="url(#'+x+'p)"/><circle cx="20" cy="20" r="10.5" fill="url(#'+x+'v)"/>'+
'<path d="M20 13.2l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z" fill="#69ffc4" filter="url(#'+x+'g)"/><circle cx="20" cy="20" r="1.3" fill="#fff"/>'+shine(9,15,15,8)+'</svg>'};
I.vCart=function(x){return '<svg viewBox="0 0 48 48">'+d(x)+SH+'<path d="M3.5 8h5.5l3.5 5" stroke="url(#'+x+'v)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+
'<path d="M10 13h32.5l-3.6 17a4 4 0 0 1-3.9 3.2H17.6a4 4 0 0 1-3.9-3.2z" fill="url(#'+x+'p)"/><rect x="16" y="17.5" width="21" height="10" rx="5" fill="url(#'+x+'v)"/>'+eyes(x,26.5,22.5,4.4)+
'<circle cx="18" cy="39.5" r="3.4" fill="url(#'+x+'v)"/><circle cx="34" cy="39.5" r="3.4" fill="url(#'+x+'v)"/><circle cx="18" cy="39.5" r="1.3" fill="url(#'+x+'o)"/><circle cx="34" cy="39.5" r="1.3" fill="url(#'+x+'o)"/>'+shine(13,15.5,24,15)+'</svg>'};
I.vProfile=function(x){return '<svg viewBox="0 0 48 48">'+d(x)+SH+'<rect x="20" y="3.5" width="8" height="5" rx="2" fill="url(#'+x+'o)" filter="url(#'+x+'g)"/>'+
'<path d="M7 25c0-10 7.5-17 17-17s17 7 17 17c0 9-7 15-17 15S7 34 7 25z" fill="url(#'+x+'p)"/><rect x="11.5" y="17" width="25" height="14" rx="7" fill="url(#'+x+'v)"/>'+eyes(x,24,23,5,5.4)+
'<path d="M20.5 27.5q3.5 1.8 7 0" stroke="#69ffc4" stroke-opacity=".75" stroke-width="1.4" fill="none" stroke-linecap="round"/><rect x="3.5" y="20.5" width="4" height="9" rx="2" fill="url(#'+x+'o)"/><rect x="40.5" y="20.5" width="4" height="9" rx="2" fill="url(#'+x+'o)"/>'+shine(13,14.5,22,10.5)+'</svg>'};
Object.keys(I).forEach(function(v,n){var t=document.querySelector('.tabbar button[data-v="'+v+'"] .ti');if(t)t.innerHTML=I[v]('rb'+n)});
/* каталог: третий вид — только названия */
var c3='.catgrid.txt{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))!important;gap:6px!important}'+
'.catgrid.txt .tile{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:space-between!important;gap:6px;padding:10px 12px!important;min-height:0!important;height:auto!important;border-radius:12px!important;text-align:left!important}'+
'.catgrid.txt .tile .tp{display:none!important}.catgrid.txt .tile b{font-size:.9em!important;margin:0!important;line-height:1.2}.catgrid.txt .tile small{font-size:.72em!important;opacity:.6;white-space:nowrap;margin:0!important}';
var s3=document.createElement('style');s3.textContent=c3;document.head.appendChild(s3);
var vt=document.querySelector('#vCat .vt'),cg=document.getElementById('catGrid');
if(vt&&cg&&!vt.querySelector('[data-cv="text"]')){var tb=document.createElement('button');tb.setAttribute('data-cv3','text');tb.setAttribute('aria-label','Только названия');
tb.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>';vt.appendChild(tb);
var isT=function(){try{return localStorage.getItem('cv3')=='1'}catch(_){return false}};
var setT=function(v){try{localStorage.setItem('cv3',v?'1':'0')}catch(_){}apply()};
var apply=function(){var t=isT();cg.classList.toggle('txt',t);if(t)cg.classList.remove('list');tb.classList.toggle('on',t);
vt.querySelectorAll('[data-cv]').forEach(function(b){if(t)b.classList.remove('on')})};
tb.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();setT(true)},true);
vt.querySelectorAll('[data-cv]').forEach(function(b){b.addEventListener('click',function(){try{localStorage.setItem('cv3','0')}catch(_){}setTimeout(apply,0)})});
new MutationObserver(function(){if(isT()&&!cg.classList.contains('txt'))apply()}).observe(cg,{attributes:true,attributeFilter:['class'],childList:true});apply()}
var c4='nav.tabbar button .ti,.tabbar button .ti{background:radial-gradient(circle at 50% 38%,#fffdf9 0%,#ece3d4 50%,#c9b89c 85%,#a8957a 100%)!important;border:none!important;'+
'box-shadow:0 10px 18px -8px #0006,0 2px 4px #0002,inset 0 2px 3px #fff,inset 0 -4px 8px #b9a88c66!important;filter:none!important;opacity:1!important;border-radius:16px!important;overflow:visible!important}'+
'.tabbar button .ti svg{filter:drop-shadow(0 3px 3px #0007) drop-shadow(0 0 1.5px #0006)!important}'+
'.tabbar button.on .ti{box-shadow:0 0 0 2px #e8c27a,0 0 16px 2px #ffb46a99,0 12px 20px -8px #0007,inset 0 2px 3px #fff,inset 0 -4px 8px #b9a88c66!important;transform:translateY(-3px) scale(1.06)}';
var s4=document.createElement('style');s4.textContent=c4;document.head.appendChild(s4);
})();
/* === люкс-иконки: 3 стиля + перки с золотыми иконками + листание подсказок === */
(function(){
var NS='http://www.w3.org/2000/svg';
var defs='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
'<linearGradient id="lxGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbedc4"/><stop offset=".45" stop-color="#d9b466"/><stop offset="1" stop-color="#8c6727"/></linearGradient>'+
'<linearGradient id="lxSil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#cfcfd3"/><stop offset="1" stop-color="#8e8e94"/></linearGradient></defs></svg>';
document.body.insertAdjacentHTML('beforeend',defs);
var G={
vHome:'<path class="m" d="M3.5 11.2 12 4.2l8.5 7"/><path class="m" d="M5.8 9.6V19a1 1 0 0 0 1 1h10.4a1 1 0 0 0 1-1V9.6"/><path class="a" d="M10 20v-4.3a2 2 0 0 1 4 0V20"/>',
vCat:'<rect class="m" x="4" y="4" width="6.6" height="6.6" rx="2"/><rect class="m" x="13.4" y="4" width="6.6" height="6.6" rx="2"/><rect class="m" x="4" y="13.4" width="6.6" height="6.6" rx="2"/><rect class="a" x="13.4" y="13.4" width="6.6" height="6.6" rx="2"/>',
vPromo:'<path class="m" d="M3.5 12.4V5A1.5 1.5 0 0 1 5 3.5h7.4a1.5 1.5 0 0 1 1.06.44l7.1 7.1a1.5 1.5 0 0 1 0 2.12l-7.5 7.5a1.5 1.5 0 0 1-2.12 0l-7-7a1.5 1.5 0 0 1-.44-1.06z"/><circle class="af" cx="8.2" cy="8.2" r="1.5"/><path class="a" d="M10.6 15.6l4.6-4.6"/>',
vSets:'<rect class="m" x="4.5" y="8" width="15" height="11.5" rx="5"/><path class="m" d="M12 8V5.6"/><circle class="af" cx="12" cy="4.3" r="1.3"/><circle class="af" cx="9.4" cy="13.6" r="1.35"/><circle class="af" cx="14.6" cy="13.6" r="1.35"/><path class="a" d="M20.2 3.2l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"/>',
vCart:'<path class="m" d="M5.2 8h13.6l-.9 11.2a1.5 1.5 0 0 1-1.5 1.3H7.6a1.5 1.5 0 0 1-1.5-1.3z"/><path class="a" d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/>',
vProfile:'<circle class="m" cx="12" cy="8.2" r="3.8"/><path class="m" d="M4.8 20.2c.9-3.7 3.7-5.7 7.2-5.7s6.3 2 7.2 5.7"/><path class="a" d="M9.6 20.2h4.8"/>'};
Object.keys(G).forEach(function(v){var t=document.querySelector('.tabbar button[data-v="'+v+'"] .ti');if(t)t.innerHTML='<svg class="lx" viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+G[v]+'</svg>'});
var T='body.ic%S .tabbar button .ti';
var css=''+
'.tabbar button .ti svg.lx{width:26px!important;height:26px!important;filter:none!important;overflow:visible}.tabbar .ti svg.lx .m,.tabbar .ti svg.lx .a{fill:none}.tabbar .ti svg.lx .af{stroke:none}'+
'.tabbar button .ti::before,.tabbar button .ti::after{display:none!important}'+
/* A — оникс и золото */
'body.icA .tabbar button .ti{width:46px!important;height:46px!important;border-radius:15px!important;background:radial-gradient(120% 90% at 50% 0%,#3b3b3e 0%,#18181a 55%,#0b0b0c 100%)!important;box-shadow:inset 0 0 0 1px #d9b46677,inset 0 1px 0 #ffffff2a,0 10px 18px -10px #000c!important;opacity:1!important;filter:none!important;transform:none}'+
'body.icA .tabbar .ti svg.lx .m,body.icA .tabbar .ti svg.lx .a{stroke:url(#lxGold)}body.icA .tabbar .ti svg.lx .af{fill:url(#lxGold)}'+
'body.icA .tabbar button.on .ti{background:linear-gradient(145deg,#fbedc4 0%,#d9b466 45%,#9a7330 100%)!important;box-shadow:inset 0 1px 0 #fff9,0 0 0 1px #8c672766,0 10px 22px -6px #c99a4caa!important;transform:translateY(-4px)!important}'+
'body.icA .tabbar button.on .ti svg.lx .m,body.icA .tabbar button.on .ti svg.lx .a{stroke:#141414}body.icA .tabbar button.on .ti svg.lx .af{fill:#141414}'+
/* B — графитовый металл */
'body.icB .tabbar button .ti{width:46px!important;height:46px!important;border-radius:50%!important;background:linear-gradient(160deg,#77777b 0%,#3a3a3d 38%,#1e1e20 70%,#2c2c2f 100%)!important;box-shadow:inset 0 1px 0 #ffffff66,inset 0 -2px 3px #0008,0 0 0 1.5px #1a1a1a,0 0 0 2.5px #d9b46688,0 10px 18px -8px #000b!important;opacity:1!important;filter:none!important;transform:none}'+
'body.icB .tabbar .ti svg.lx .m{stroke:url(#lxSil)}body.icB .tabbar .ti svg.lx .a{stroke:url(#lxGold)}body.icB .tabbar .ti svg.lx .af{fill:url(#lxGold)}'+
'body.icB .tabbar button.on .ti{box-shadow:inset 0 1px 0 #ffffff66,inset 0 -2px 3px #0008,0 0 0 1.5px #1a1a1a,0 0 0 3.5px #e7c579,0 0 18px 2px #d9b46677,0 12px 20px -8px #000b!important;transform:translateY(-4px)!important}'+
'body.icB .tabbar button.on .ti svg.lx .m{stroke:url(#lxGold)}'+
/* C — слоновая кость, минимализм */
'body.icC .tabbar button .ti{width:52px!important;height:38px!important;border-radius:14px!important;background:transparent!important;box-shadow:none!important;opacity:1!important;filter:none!important;transform:none}'+
'body.icC .tabbar .ti svg.lx .m{stroke:#2a2a2c}body.icC .tabbar .ti svg.lx .a{stroke:url(#lxGold)}body.icC .tabbar .ti svg.lx .af{fill:url(#lxGold)}'+
'body.icC .tabbar button.on .ti{background:linear-gradient(180deg,#2a2a2d,#0e0e0f)!important;box-shadow:inset 0 0 0 1px #d9b46699,0 8px 16px -8px #000a!important;transform:translateY(-2px)!important}'+
'body.icC .tabbar button.on .ti svg.lx .m{stroke:#f3e3bb}'+
/* подписи */
'body.icA .tabbar button.on,body.icB .tabbar button.on,body.icC .tabbar button.on{color:#8c6727!important}'+
'.tabbar button.on::before,.tabbar button.on::after{background:#c9a24f!important}'+
/* переключатель стилей (только для прототипа) */
'.icsw{position:static!important;margin:0;background:var(--stone,#efe9df)!important;color:var(--ink)!important;border:0!important;box-shadow:none!important;flex-direction:row!important;flex-wrap:wrap;font-size:13px!important;padding:10px 12px!important;gap:6px!important;border-radius:14px!important}'+'.icsw button{color:var(--ink)!important;background:var(--card,#fff)!important;padding:8px 14px!important;width:auto!important;height:auto!important;min-width:0!important;flex:none!important;white-space:nowrap!important;border-radius:999px!important;display:inline-block!important;font-size:13px!important}.icsw b{flex-basis:100%;margin-bottom:4px}.icsw button.on{background:linear-gradient(145deg,#fbedc4,#c9a24f)!important;color:#141414!important}'+'.icsw-old{position:fixed;left:12px;top:12px;flex-direction:column;align-items:stretch;border-radius:16px!important;padding:8px!important;z-index:30;display:flex;gap:4px;align-items:center;background:#141414e6;color:#e9d7a8;border:1px solid #d9b46666;border-radius:999px;padding:4px 6px 4px 12px;font-size:11px;font-weight:700;backdrop-filter:blur(8px);box-shadow:0 8px 20px -8px #000a}'+
'.icsw button{border:0;background:transparent;color:#e9d7a8;font:inherit;padding:4px 10px;border-radius:999px;cursor:pointer}.icsw button.on{background:linear-gradient(145deg,#fbedc4,#c9a24f);color:#141414}'+
/* перки */
'.perks i{display:inline-flex!important;align-items:center;gap:6px;background:linear-gradient(180deg,#2b2b2e,#161617)!important;border:1px solid #d9b46655!important;color:#eee3cc!important;letter-spacing:.01em}'+
'.perks i svg{width:14px;height:14px;flex:none}.perks i.on{background:linear-gradient(145deg,#fbedc4,#d9b466 50%,#a37b35)!important;color:#141414!important;border-color:transparent!important}.perks i.on svg *{stroke:#141414!important}'+
/* стрелки сверху у подсказки */
'.ebn{display:inline-flex;gap:6px;margin-left:10px;vertical-align:middle}#slides .eb .ebn button{all:unset;box-sizing:border-box;width:24px;height:24px;border-radius:50%;border:1px solid #d9b46688;background:#ffffff10;color:#e9d7a8;font-size:14px;line-height:1;display:grid;place-items:center;cursor:pointer;padding:0;text-align:center}#slides .eb .ebn button:hover{background:#d9b46633}'+
'#slides{cursor:grab}#slides.drag{cursor:grabbing;scroll-snap-type:none!important;scroll-behavior:auto!important}#slides.drag *{user-select:none}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var ICS=['A','B','C'],NM={A:'Оникс',B:'Графит',C:'Слоновая кость'};
function setIc(k){ICS.forEach(function(x){document.body.classList.toggle('ic'+x,x===k)});try{localStorage.setItem('icset',k)}catch(_){}
document.querySelectorAll('.icsw button').forEach(function(b){b.classList.toggle('on',b.dataset.ic===k)})}
var cur='A';try{cur=localStorage.getItem('icset')||'A'}catch(_){}
var sw=document.createElement('div');sw.className='icsw';sw.innerHTML='<b>Стиль иконок</b>'+ICS.map(function(k){return '<button data-ic="'+k+'">'+NM[k]+'</button>'}).join('');
sw.addEventListener('click',function(e){var b=e.target.closest('button');if(b){e.stopPropagation();setIc(b.dataset.ic)}});
(function place(){var host=null;document.querySelectorAll('#vProfile .pf').forEach(function(p){var h=p.querySelector('h3');if(h&&/Удобство/.test(h.textContent))host=p});
 if(host){var row=document.createElement('div');row.className='lc';row.style.cssText='border:0;display:block;margin-top:8px';row.appendChild(sw);host.appendChild(row)}else document.body.appendChild(sw)})();setIc(cur);
/* перки: золотые линейные иконки */
var PI=['<path d="M12 4v16M7.5 20h9M5 7h14M5 7l-2.6 5.5a2.6 2.6 0 0 0 5.2 0zM19 7l-2.6 5.5a2.6 2.6 0 0 0 5.2 0z"/>',
'<path d="M4 8.5h14l-3.2-3.2M20 15.5H6l3.2 3.2"/>',
'<path d="M4 4.5v15h16M7.5 15l3.8-4.2 3 2.8 4.7-5.6"/>',
'<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.6 1.8H4.9zM10.2 20.3a1.9 1.9 0 0 0 3.6 0"/>',
'<path d="M4.5 9h15v3.8h-15zM5.8 12.8V20h12.4v-7.2M12 9v11M12 9C10.8 6 7.2 5.6 7.6 7.6 8 9 12 9 12 9s4 0 4.4-1.4C16.8 5.6 13.2 6 12 9z"/>',
'<path d="M2.8 7h11v9.5h-11zM13.8 10.2h3.8l3.2 3.2v3.1h-7"/><circle cx="6.8" cy="17.6" r="1.7"/><circle cx="17" cy="17.6" r="1.7"/>'];
function lux(){document.querySelectorAll('.perks').forEach(function(p){if(p.dataset.lx)return;p.dataset.lx=1;
p.querySelectorAll('i').forEach(function(i,j){var t=i.textContent.replace(/^[^\wА-Яа-яЁё]+/,'').trim();i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="url(#lxGold)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(PI[j]||'')+'</svg>'+t})});
document.querySelectorAll('#slides .sl .eb').forEach(function(e){if(e.querySelector('.ebn'))return;var s=document.createElement('span');s.className='ebn';s.innerHTML='<button data-tn2="-1" aria-label="Назад">‹</button><button data-tn2="1" aria-label="Дальше">›</button>';e.appendChild(s)})}
lux();var sb=document.getElementById('slides');
if(sb){new MutationObserver(function(){lux()}).observe(sb,{childList:true,subtree:true});
var go=function(d){var b=document.querySelector('.tnav [data-tn="'+d+'"]');if(b)b.click();else sb.scrollBy({left:d*sb.clientWidth,behavior:'smooth'})};
sb.addEventListener('click',function(e){var b=e.target.closest('[data-tn2]');if(b){e.preventDefault();e.stopPropagation();go(+b.dataset.tn2)}},true);
/* колесо/тачпад: горизонтальный жест или Shift+колесо — одна подсказка за жест */
var lock=0;sb.addEventListener('wheel',function(e){var dx=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:(e.shiftKey?e.deltaY:0);if(!dx)return;e.preventDefault();var n=Date.now();if(n-lock<500)return;if(Math.abs(dx)<4)return;lock=n;go(dx>0?1:-1)},{passive:false});
/* перетаскивание мышью */
var x0=null,moved=0;sb.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('button,a,input'))return;x0=e.clientX;moved=0;sb.classList.add('drag')});
window.addEventListener('pointermove',function(e){if(x0===null)return;moved=e.clientX-x0});
window.addEventListener('pointerup',function(){if(x0===null)return;sb.classList.remove('drag');if(Math.abs(moved)>40)go(moved<0?1:-1);x0=null});
sb.addEventListener('click',function(e){if(Math.abs(moved)>40){e.preventDefault();e.stopPropagation();moved=0}},true)}
})();
;/* === строка разделов: при прокрутке уезжает вниз, над нижним меню === */
(function(){
var cw=document.querySelector('header.top .cwrap'),hd=document.querySelector('header.top');if(!cw||!hd)return;
var ph=document.createComment('cwrap'),out=false;cw.parentNode.insertBefore(ph,cw);
var st=document.createElement('style');st.textContent=
'.cwrap.fl{position:fixed!important;left:50%;transform:translateX(-50%);z-index:26;width:min(620px,calc(100% - 20px));margin:0!important;padding:5px 8px!important;border-radius:18px;'+
'background:linear-gradient(180deg,#232325ee,#111112ee);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px #d9b46655,0 12px 26px -10px #000c;animation:cwin .28s ease}'+
'@keyframes cwin{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}'+
'.cwrap.fl .cats{padding:0!important;gap:6px!important;-webkit-mask-image:none!important;mask-image:none!important}'+
'.cwrap.fl .cats button{height:32px!important;min-height:32px!important;padding:0 12px!important;font-size:.78em!important;background:#ffffff10!important;color:#efe4cc!important;border:1px solid #d9b46644!important;box-shadow:none!important}'+
'.cwrap.fl .cats button.on,.cwrap.fl .cats .catall{background:linear-gradient(145deg,#fbedc4,#d9b466 55%,#a37b35)!important;color:#141414!important;border-color:transparent!important}'+
'.cwrap.fl .cats .cpic,.cwrap.fl .cats .cpic img,.cwrap.fl .cats button img{width:20px!important;height:20px!important}'+
'.cwrap.fl .cnav{display:none!important}.dock.lift{transform:translateY(-50px);transition:transform .25s}';
document.head.appendChild(st);
var tb=document.querySelector('.tabbar'),dk=document.getElementById('dock');
function place(){var b=tb?Math.max(8,innerHeight-tb.getBoundingClientRect().top+8):96;cw.style.bottom=b+'px'}
function sy(){return Math.max(window.scrollY||0,document.documentElement.scrollTop||0,document.body.scrollTop||0)}
function upd(){var want=true;if(want===out)return;out=want;
if(want){document.body.appendChild(cw);cw.classList.add('fl');place();if(dk)dk.classList.add('lift')}
else{cw.classList.remove('fl');cw.style.bottom='';ph.parentNode.insertBefore(cw,ph.nextSibling);if(dk)dk.classList.remove('lift')}}
window.addEventListener('scroll',upd,{passive:true});document.addEventListener('scroll',upd,{passive:true,capture:true});window.addEventListener('resize',function(){if(out)place()});upd();
})();
;/* === шапка: подписи у сканера и Аа, вместо логотипа — выбор стиля === */
(function(){
var css='#scanBtn,#bigBtn{position:relative;overflow:visible!important}'+
'#scanBtn::after,#bigBtn::after,.stbtn::after{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:4px;font-size:9.5px;line-height:1.15;font-weight:700;color:#8c6727;text-align:center;white-space:pre;pointer-events:none;letter-spacing:.01em}'+
'#scanBtn::after{content:"Скан → цены\\Aво всех сетях"}#bigBtn::after{content:"Крупный\\Aшрифт"}.stbtn::after{content:"Стиль"}'+
'.top.cmp #scanBtn::after,.top.cmp #bigBtn::after,.top.cmp .stbtn::after{display:none}'+
'#bigBtn{margin-left:14px!important}.top.cmp #bigBtn{margin-left:6px!important}.top .bar1{padding-bottom:18px;transition:padding .25s}.top.cmp .bar1{padding-bottom:0}'+
'.logo>svg{display:none!important}'+
'.stbtn{position:relative;flex:none;width:38px;height:38px;border-radius:50%;border:0;padding:0;cursor:pointer;background:conic-gradient(from 200deg,#111 0 33%,#4a4a4e 0 66%,#efe6d6 0);box-shadow:0 0 0 2px #fff,0 0 0 3.5px #d9b466,0 6px 14px -6px #0008;overflow:visible}'+
'.stbtn i{position:absolute;inset:11px;border-radius:50%;background:linear-gradient(145deg,#fbedc4,#c9a24f);box-shadow:inset 0 1px 0 #fff8}'+
'.top.cmp .stbtn{width:28px;height:28px}.top.cmp .stbtn i{inset:8px}'+
'.stpop{position:absolute;z-index:40;top:calc(100% + 26px);left:0;width:250px;padding:10px;border-radius:18px;background:linear-gradient(180deg,#232325,#111112);box-shadow:inset 0 0 0 1px #d9b46666,0 18px 40px -12px #000d;color:#efe4cc}'+
'.logo .stpop b{display:block;font-size:11px!important;font-weight:800;line-height:1.2;letter-spacing:.06em;text-transform:uppercase;color:#d9b466;margin:2px 4px 8px}'+
'.stpop button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;padding:8px;border-radius:12px;cursor:pointer;font-size:13px;font-weight:700}'+
'.stpop button:hover{background:#ffffff10}.stpop button.on{background:linear-gradient(145deg,#fbedc433,#d9b46622);box-shadow:inset 0 0 0 1px #d9b46699}'+
'.stpop .sw{width:30px;height:30px;border-radius:9px;flex:none;display:grid;place-items:center}.stpop .sw svg{width:18px;height:18px}'+
'.stpop small{display:block;font-weight:500;font-size:11px;opacity:.65}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var logo=document.querySelector('.logo');if(!logo)return;logo.style.position='relative';
var b=document.createElement('button');b.className='stbtn';b.type='button';b.setAttribute('aria-label','Стиль оформления');b.title='Выбрать стиль оформления';b.innerHTML='<i></i>';
logo.insertBefore(b,logo.firstChild);
var house='<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11.2 12 4.2l8.5 7M5.8 9.6V20h12.4V9.6" stroke="url(#lxGold)"/></svg>';
var O=[['A','Оникс','чёрный глянец и золото','background:radial-gradient(120% 90% at 50% 0%,#3b3b3e,#0b0b0c);box-shadow:inset 0 0 0 1px #d9b46699'],
['B','Графит','металл, серебро и золото','border-radius:50%;background:linear-gradient(160deg,#77777b,#1e1e20 70%);box-shadow:inset 0 1px 0 #fff6,0 0 0 1.5px #d9b46699'],
['C','Слоновая кость','минимализм, светлый','background:#efe6d6;box-shadow:inset 0 0 0 1px #d9b46699']];
var pop=null;
function cur(){try{return localStorage.getItem('icset')||'A'}catch(_){return 'A'}}
function pick(k){var sb=document.querySelector('.icsw button[data-ic="'+k+'"]');if(sb)sb.click();else{['A','B','C'].forEach(function(x){document.body.classList.toggle('ic'+x,x===k)});try{localStorage.setItem('icset',k)}catch(_){}}}
function close(){if(pop){pop.remove();pop=null}}
b.addEventListener('click',function(e){e.stopPropagation();if(pop)return close();pop=document.createElement('div');pop.className='stpop';
var c=cur();pop.innerHTML='<b>Стиль оформления</b>'+O.map(function(o){return '<button data-k="'+o[0]+'" class="'+(o[0]===c?'on':'')+'"><span class="sw" style="'+o[3]+'">'+house+'</span><span>'+o[1]+'<small>'+o[2]+'</small></span></button>'}).join('');
pop.addEventListener('click',function(ev){var x=ev.target.closest('button[data-k]');if(x){ev.stopPropagation();pick(x.dataset.k);close()}});logo.appendChild(pop)});
document.addEventListener('click',function(e){if(pop&&!pop.contains(e.target)&&e.target!==b)close()});
})();
;/* === подарок на первый заказ на первой подсказке + свайп строки разделов на телефоне === */
(function(){
var css='.gift1{position:absolute;top:-22px;right:-14px;z-index:3;display:flex;align-items:center;gap:7px;padding:6px 11px 6px 7px;border-radius:14px;transform:rotate(4deg);'+
'background:linear-gradient(160deg,#1d1d1f,#0b0b0c);color:#f6e7c1;box-shadow:inset 0 0 0 1px #d9b466aa,0 10px 22px -8px #000c;font-size:11px;font-weight:800;line-height:1.1;white-space:nowrap;animation:gwig 3.2s ease-in-out infinite}'+
'.gift1 svg{width:26px;height:26px;flex:none;filter:drop-shadow(0 2px 3px #0008)}.gift1 small{display:block;font-size:9.5px;font-weight:600;color:#d9b466;letter-spacing:.02em}'+
'.gift1 em{font-style:normal;font-size:13px;background:linear-gradient(145deg,#fbedc4,#d9b466 55%,#a37b35);-webkit-background-clip:text;background-clip:text;color:transparent}'+
'@keyframes gwig{0%,88%,100%{transform:rotate(4deg)}92%{transform:rotate(-3deg) scale(1.05)}96%{transform:rotate(6deg) scale(1.05)}}'+
'.cwrap.fl .cats{overflow-x:auto!important;-webkit-overflow-scrolling:touch;touch-action:pan-x;overscroll-behavior-x:contain;scroll-snap-type:x proximity}'+
'.cwrap.fl .cats button{scroll-snap-align:start}'+
'.cwrap.fl::after{content:"";position:absolute;right:0;top:0;bottom:0;width:38px;border-radius:0 18px 18px 0;pointer-events:none;background:linear-gradient(90deg,transparent,#111112 85%)}'+
'.cwrap.fl::before{content:"›";position:absolute;right:9px;top:50%;transform:translateY(-50%);z-index:2;color:#d9b466;font-size:20px;font-weight:700;pointer-events:none;animation:swh 1.6s ease-in-out 3}'+
'@keyframes swh{50%{transform:translate(4px,-50%)}}.cwrap.fl.endx::after,.cwrap.fl.endx::before{display:none}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var BOX='<svg class="gbx" viewBox="0 0 40 40"><defs><linearGradient id="gfG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4d2"/><stop offset=".45" stop-color="#e0bb6a"/><stop offset="1" stop-color="#8c6727"/></linearGradient><linearGradient id="gfB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3e"/><stop offset="1" stop-color="#0c0c0d"/></linearGradient><linearGradient id="gfL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a4f"/><stop offset="1" stop-color="#1a1a1c"/></linearGradient></defs>'+
'<ellipse cx="20" cy="37.5" rx="13" ry="1.8" fill="#0007"/>'+
'<rect x="7" y="17" width="26" height="19" rx="3" fill="url(#gfB)" stroke="url(#gfG)" stroke-width="1.3"/>'+
'<path d="M9 19.5h22" stroke="#fff" stroke-opacity=".18" stroke-width="1.4" stroke-linecap="round"/>'+
'<g class="glid"><rect x="5" y="11.5" width="30" height="7" rx="2.2" fill="url(#gfL)" stroke="url(#gfG)" stroke-width="1.3"/><path d="M7.5 13.5h25" stroke="#fff" stroke-opacity=".3" stroke-width="1.2" stroke-linecap="round"/>'+
'<rect x="17.6" y="11.5" width="4.8" height="7" fill="url(#gfG)"/>'+
'<path d="M20 11.5c-2.6-5.8-9.8-7-9.2-3 .5 2.9 9.2 3 9.2 3s8.7-.1 9.2-3c.6-4-6.6-2.8-9.2 3z" fill="url(#gfG)" stroke="#8c6727" stroke-width=".6" stroke-linejoin="round"/><circle cx="20" cy="11.4" r="1.9" fill="url(#gfG)" stroke="#8c6727" stroke-width=".5"/></g>'+
'<rect x="17.6" y="18.5" width="4.8" height="17.5" fill="url(#gfG)"/>'+
'<path class="gsp" d="M34.5 5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="#fff4d2"/><path class="gsp2" d="M4.5 8l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" fill="#e0bb6a"/></svg>';
function put(){var s=document.querySelector('#slides .sl');if(!s)return;var m=s.querySelector('.mini');if(!m||m.querySelector('.gift1'))return;
if(getComputedStyle(m).position==='static')m.style.position='relative';m.style.overflow='visible';var g=document.createElement('div');g.className='gift1';
g.innerHTML=BOX+'<span><em>−300 ₽</em><small>подарок на первый заказ</small></span>';m.appendChild(g)}
put();var sb=document.getElementById('slides');if(sb)new MutationObserver(put).observe(sb,{childList:true,subtree:true});
var cw=document.querySelector('.cwrap'),cats=document.getElementById('cats');
if(cw&&cats){var chk=function(){cw.classList.toggle('endx',cats.scrollLeft+cats.clientWidth>=cats.scrollWidth-4)};cats.addEventListener('scroll',chk,{passive:true});setTimeout(chk,500)}
})();
;/* === робот всегда на виду: при прокрутке садится внутрь карточки; шапка прячется при листании вниз и возвращается при листании вверх === */
(function(){
var css='.intro .botwrap{transition:top .3s ease,right .3s ease,transform .3s ease}'+
'body.scd .intro .botwrap{top:10px!important;right:14px!important;bottom:auto!important;left:auto!important;transform:scale(.6)!important;transform-origin:top right;z-index:4}'+
'body.scd .intro .botwrap .botbadge{opacity:0}'+
'header.top{transition:transform .32s ease,padding .25s}body.hdhide header.top{transform:translateY(-105%)}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var last=0,acc=0;
function sy(){return Math.max(window.scrollY||0,document.documentElement.scrollTop||0,document.body.scrollTop||0)}
function upd(){var y=sy(),d=y-last;last=y;var B=document.body;
if(y<8){B.classList.remove('hdhide');acc=0}else if(d){acc=(d>0)===(acc>0)?acc+d:d;if(acc>6)B.classList.add('hdhide');else if(acc<-30)B.classList.remove('hdhide')}
var it=document.querySelector('.intro'),hd=document.querySelector('header.top');if(it&&hd){var hb=B.classList.contains('hdhide')?0:hd.getBoundingClientRect().bottom;B.classList.toggle('scd',it.getBoundingClientRect().top-110<hb)}}
window.addEventListener('scroll',upd,{passive:true});document.addEventListener('scroll',upd,{passive:true,capture:true});upd();
document.addEventListener('focusin',function(e){if(e.target&&e.target.id==='q')document.body.classList.remove('hdhide')});
})();
;(function(){var s=document.createElement('style');s.textContent='body:has(.sheet.on) .cwrap.fl,body:has(.sheet.on) .dock{opacity:0!important;pointer-events:none!important;visibility:hidden!important}';document.head.appendChild(s)})();

;/* === подарок: объёмнее, чаще дрыгается; первая подсказка показывается дольше === */
(function(){
var css='.gift1{top:-30px!important;right:-16px!important;padding:7px 13px 7px 8px!important;gap:8px!important;border-radius:16px!important;'+
'background:linear-gradient(160deg,#2c2c2f 0%,#121213 60%,#0a0a0b 100%)!important;'+
'box-shadow:0 0 0 1.5px #b8893d,0 0 0 3px #1a1a1a,0 0 0 4px #e9c67a,inset 0 1px 0 #ffffff33,inset 0 -3px 6px #0009,0 14px 26px -8px #000d,0 0 22px -4px #d9b46699!important;'+
'animation:gwig2 1.8s ease-in-out infinite!important}'+
'.gift1 svg.gbx{width:36px!important;height:36px!important;overflow:visible;animation:gbox 1.8s ease-in-out infinite;transform-origin:50% 90%}'+
'.gift1 .glid{animation:glid 1.8s ease-in-out infinite;transform-origin:50% 100%;transform-box:fill-box}'+
'.gift1 .gsp{animation:gsp 1.8s ease-in-out infinite;transform-origin:center;transform-box:fill-box}.gift1 .gsp2{animation:gsp 1.8s ease-in-out .9s infinite;transform-origin:center;transform-box:fill-box}'+
'.gift1 em{font-size:15px!important;letter-spacing:.01em}.gift1 small{font-size:9.5px!important;white-space:normal!important;max-width:78px;line-height:1.15}.gift1{white-space:normal!important}'+
'@keyframes gwig2{0%,60%,100%{transform:rotate(4deg) scale(1)}68%{transform:rotate(-4deg) scale(1.07)}76%{transform:rotate(6deg) scale(1.07)}84%{transform:rotate(-2deg) scale(1.03)}92%{transform:rotate(4deg) scale(1)}}'+
'@keyframes gbox{0%,55%,100%{transform:rotate(0) translateY(0)}63%{transform:rotate(-10deg) translateY(-2px)}71%{transform:rotate(10deg) translateY(-3px)}79%{transform:rotate(-6deg)}87%{transform:rotate(3deg)}}'+
'@keyframes glid{0%,58%,100%{transform:translateY(0) rotate(0)}68%{transform:translateY(-3px) rotate(-6deg)}78%{transform:translateY(-1px) rotate(4deg)}}'+
'@keyframes gsp{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1.2)}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* первая подсказка ~25 c вместо 12 c */
setInterval(function(){try{var el=document.getElementById('slides');if(!el)return;var k=Math.round(el.scrollLeft/(el.clientWidth||1));if(k===0&&self._te>0)self._te=Math.max(0,self._te-52)}catch(_){}},100);
})();
;/* === подарок снизу сбоку; строка разделов в цвет выбранного стиля === */
(function(){var s=document.createElement('style');s.textContent=
'.gift1{top:auto!important;bottom:-30px!important;right:-18px!important}'+
'body.icB .cwrap.fl{background:linear-gradient(180deg,#5c5c60f0,#2a2a2cf0 55%,#1d1d1ff0)!important;box-shadow:inset 0 1px 0 #ffffff55,inset 0 0 0 1px #d9b46677,0 12px 26px -10px #000c!important}'+
'body.icB .cwrap.fl .cats button{background:linear-gradient(180deg,#6a6a6e,#2c2c2e)!important;color:#f2f2f4!important;border:1px solid #bdbdc266!important;box-shadow:inset 0 1px 0 #ffffff44!important}'+
'body.icB .cwrap.fl .cats button.on,body.icB .cwrap.fl .cats .catall{background:linear-gradient(145deg,#fbedc4,#d9b466 55%,#a37b35)!important;color:#141414!important}'+
'body.icC .cwrap.fl{background:linear-gradient(180deg,#fbf8f2f2,#efe7d9f2)!important;box-shadow:inset 0 0 0 1px #d9b46699,0 12px 26px -12px #0006!important}'+
'body.icC .cwrap.fl .cats button{background:#ffffff!important;color:#2a2a2c!important;border:1px solid #e3d6bd!important}'+
'body.icC .cwrap.fl .cats button.on,body.icC .cwrap.fl .cats .catall{background:linear-gradient(180deg,#2a2a2d,#0e0e0f)!important;color:#f3e3bb!important;border-color:#d9b46699!important}'+
'body.icC .cwrap.fl::after{background:linear-gradient(90deg,transparent,#efe7d9 85%)!important}body.icC .cwrap.fl::before{color:#8c6727!important}'+
'body.icB .cwrap.fl::after{background:linear-gradient(90deg,transparent,#1d1d1f 85%)!important}';
document.head.appendChild(s)})();
;/* === подарок: красный с переливом, ниже — чтобы была видна экономия === */
(function(){var s=document.createElement('style');s.textContent=
'.gift1{bottom:-58px!important;right:-20px!important;background:linear-gradient(115deg,#7a0f14 0%,#c8161e 35%,#ff3b30 48%,#c8161e 60%,#6e0c11 100%)!important;background-size:260% 100%!important;'+
'box-shadow:0 0 0 1.5px #b8893d,0 0 0 3px #3a0507,0 0 0 4px #e9c67a,inset 0 1px 0 #ffffff55,inset 0 -3px 6px #0007,0 14px 26px -8px #000d,0 0 26px -2px #ff3b3099!important;'+
'animation:gwig2 1.8s ease-in-out infinite,gshine 3.2s linear infinite!important}'+
'.gift1 small{color:#ffe7c2!important}.gift1 em{background:linear-gradient(145deg,#fff8e6,#ffe08a 55%,#f0b84a)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}'+
'@keyframes gshine{0%{background-position:120% 0}100%{background-position:-120% 0}}';
document.head.appendChild(s)})();
