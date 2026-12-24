(function(){
try{
if(window._grd27)return;window._grd27=1;
try{
 var MO=window.MutationObserver;
 if(MO&&!MO._grdp){
  var WP=function(cb){
   var timer=null;
   var real=new MO(function(muts,obs){if(timer)return;timer=setTimeout(function(){timer=null;try{cb(muts,obs);}catch(e){}},140);});
   return {observe:function(t,o){return real.observe(t,o);},disconnect:function(){return real.disconnect();},takeRecords:function(){return real.takeRecords();}};
  };
  WP._grdp=1;
  window.MutationObserver=WP;
 }
}catch(e){}
try{
 var css='html,body{max-width:100%;overflow-x:hidden}'
 +'body{padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right)}'
 +'.topbar{padding-top:calc(12px + env(safe-area-inset-top))!important}'
 +'.sidebar{padding-top:calc(20px + env(safe-area-inset-top));padding-bottom:calc(14px + env(safe-area-inset-bottom))}'
 +'.content{padding-bottom:calc(110px + env(safe-area-inset-bottom))}'
 +'.fab{bottom:calc(20px + env(safe-area-inset-bottom))!important}'
 +'.shell,.main{max-width:100%;overflow-x:hidden}'
 +'.grid>*,.card,.chart-card,.stat,.kpi,.list-row{min-width:0}'
 +'.card svg,.chart-card svg,.kpi svg,.card img{max-width:100%;height:auto}'
 +'.modal{max-width:calc(100vw - 20px)!important}'
 +'.toast{max-width:calc(100vw - 30px)}'
 +'@media(max-width:860px){.sidebar:not(.open){transform:translateX(-106%)!important;visibility:hidden}.sidebar.open{visibility:visible}.icon-btn{z-index:70}}'
 +'.grdErr{margin:0 0 12px;padding:12px 14px;border-radius:14px;background:#feecef;color:#8c1c33;font-size:12.5px;font-weight:700;line-height:1.35}';
 var st=document.createElement('style');st.id='grd27css';st.textContent=css;
 (document.head||document.documentElement).appendChild(st);
 var mv=document.querySelector('meta[name="viewport"]');
 if(mv)mv.setAttribute('content','width=device-width,initial-scale=1,viewport-fit=cover');
}catch(e){}
function demoLike(s){try{return !!s&&Array.isArray(s.tx)&&s.tx.length===DEMO.tx.length&&String((s.tx[0]||{}).n)==='Supermercado Pão de Açúcar';}catch(e){return false;}}
function num(v){if(typeof v==='number')return isFinite(v)?v:0;var s=String(v==null?'':v).trim();if(s.indexOf(',')>=0)s=s.replace(/\./g,'').replace(',','.');var r=parseFloat(s);return isFinite(r)?Math.round(r*100)/100:0;}
function repair(){
 var changed=false;
 try{
  if(typeof state==='undefined'||!state||typeof state!=='object')return false;
  var raw=null;try{raw=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){raw=null;}
  if(demoLike(state)&&raw&&Array.isArray(raw.tx)&&raw.tx.length&&!demoLike(raw)){state=raw;changed=true;}
  ['tx','cards','accounts','third','goals','budgets','upcoming','cats','trash'].forEach(function(k){if(!Array.isArray(state[k])){state[k]=[];changed=true;}});
  if(!state.hist||typeof state.hist!=='object'||Array.isArray(state.hist)){state.hist={};changed=true;}
  if(!state.balances||typeof state.balances!=='object'||Array.isArray(state.balances)){state.balances={};changed=true;}
  if(!state.profile||typeof state.profile!=='object'){state.profile={name:'Kenia Cunha'};changed=true;}
  state.tx=state.tx.filter(function(t){return t&&typeof t==='object';});
  state.tx.forEach(function(t){
   t.d=String(t.d||'').slice(0,10);
   if(t.d.length===7)t.d=t.d+'-01';
   t.n=String(t.n==null?'':t.n);
   if(t.c==null||t.c==='')t.c='Outros';
   if(t.a==null)t.a='';
   t.t=(t.t==='receita')?'receita':'despesa';
   t.v=num(t.v);
  });
  var built={};
  state.tx.forEach(function(t){
   var m=String(t.d||'').slice(0,7);
   if(!/^\d{4}-\d{2}$/.test(m))return;
   var e=built[m]||(built[m]={rec:0,desp:0,pend:0,cats:[]});
   if(t.t==='receita')e.rec+=t.v;
   else{e.desp+=t.v;var f=false;for(var i=0;i<e.cats.length;i++){if(e.cats[i][0]===t.c){e.cats[i][1]+=t.v;f=true;break;}}if(!f)e.cats.push([t.c,t.v]);}
  });
  Object.keys(state.hist).forEach(function(k){
   var h=state.hist[k];
   if(!h||typeof h!=='object'){state.hist[k]={rec:0,desp:0,pend:0,cats:[]};changed=true;return;}
   if(!Array.isArray(h.cats)){h.cats=[];changed=true;}
   h.rec=num(h.rec);h.desp=num(h.desp);h.pend=num(h.pend);
  });
  Object.keys(built).forEach(function(k){if(!state.hist[k]){state.hist[k]=built[k];changed=true;}});
  state.cards=state.cards.filter(function(c){return c&&typeof c==='object';});
  state.cards.forEach(function(c){c.n=String(c.n||'');c.brand=String(c.brand||'');c.lim=num(c.lim);c.open=num(c.open);c.due=String(c.due||'');});
  state.accounts=state.accounts.filter(function(a){return a&&typeof a==='object';});
  state.accounts.forEach(function(a){a.n=String(a.n||'');a.k=String(a.k||'Conta corrente');a.b=num(a.b);if(!a.id)a.id='a'+Math.random().toString(36).slice(2,8);});
  state.cats=state.cats.filter(function(c){return c&&typeof c==='object';});
  state.cats.forEach(function(c){if(!Array.isArray(c.subs))c.subs=[];if(!c.t)c.t='despesa';if(!c.ic)c.ic='pricetag';});
  var p=String(state.period||'');
  if(!/^\d{4}-\d{2}$/.test(p)){
   var ks=Object.keys(built).filter(function(k){return k>='2027-01';}).sort();
   state.period=ks.length?ks[0]:'2027-01';changed=true;
  }
  if(changed&&typeof save==='function'){try{save();}catch(e){}}
 }catch(e){}
 return changed;
}
window.__nexoRepair=repair;
repair();
function showErr(err){
 try{
  var c=document.getElementById('content');if(!c)return;
  var box=document.getElementById('grdErr');
  if(!box){box=document.createElement('div');box.id='grdErr';box.className='grdErr';c.insertBefore(box,c.firstChild);}
  box.textContent='Não consegui desenhar esta página: '+(err&&err.message?err.message:String(err));
 }catch(e){}
}
function go(){try{if(typeof window.render==='function')return window.render();}catch(err){showErr(err);}}
function ready(){
 try{
  repair();
  if(typeof window.render==='function'&&!window.render._grd){
   var _r=window.render;
   var w=function(){try{return _r.apply(this,arguments);}catch(err){showErr(err);}};
   w._grd=1;window.render=w;
  }
  document.addEventListener('click',function(e){
   var t=e.target;if(!t||!t.closest)return;
   var a=t.closest('a[href^="#/"]');
   if(!a)return;
   var href=a.getAttribute('href')||'';
   e.preventDefault();
   try{if(typeof closeSidebar==='function')closeSidebar();}catch(e2){}
   if((location.hash||'')===href){go();return;}
   location.hash=href;
   setTimeout(function(){
    try{
     var act=document.querySelector('#nav a.active');
     if(!act||act.getAttribute('href')!==href)go();
    }catch(e3){}
   },220);
  },true);
  window.addEventListener('hashchange',function(){setTimeout(function(){try{if(typeof closeSidebar==='function')closeSidebar();}catch(e){}},80);});
  var ov=document.getElementById('overlay');
  if(ov&&!ov.classList.contains('show'))ov.style.pointerEvents='none';
  setTimeout(function(){try{var c=document.getElementById('content');if(c&&!c.children.length)go();}catch(e){}},500);
 }catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
}catch(e){}
})();
