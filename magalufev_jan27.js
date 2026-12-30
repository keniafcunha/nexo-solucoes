(function(){try{
if(typeof state==='undefined'||!state||!state.tx)return;
if(state.magaluFev27)return;
function sub(hh,t){if(!hh)return;hh.desp=Math.round((hh.desp-t.v)*100)/100;for(var j=0;j<(hh.cats||[]).length;j++){if(hh.cats[j][0]===t.c){hh.cats[j][1]=Math.round((hh.cats[j][1]-t.v)*100)/100;break;}}}
function add(hh,t){if(!hh)return;hh.desp=Math.round((hh.desp+t.v)*100)/100;var hit=false;for(var j=0;j<(hh.cats||[]).length;j++){if(hh.cats[j][0]===t.c){hh.cats[j][1]=Math.round((hh.cats[j][1]+t.v)*100)/100;hit=true;break;}}if(!hit){(hh.cats=hh.cats||[]).push([t.c,t.v]);}}
state.hist=state.hist||{};
var moved=0,tot=0;
state.tx.forEach(function(t){if(!t)return;if(t.a==='Cartão Magalu'&&String(t.d||'').slice(0,7)==='2027-01'){sub(state.hist['2027-01'],t);add(state.hist['2027-02'],t);t.d='2027-02-15';t.obs=t.obs;moved++;tot+=t.v;}});
if(!moved)return;
tot=Math.round(tot*100)/100;
(state.cards||[]).forEach(function(c){if(c&&c.n==='Cartão Magalu'){c.open=Math.round(((c.open||0)+tot)*100)/100;c.due='2027-02-15';}});
state.magaluFev27=1;
try{if(typeof save==='function')save();else localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}
try{if(typeof render==='function')render();}catch(e){}
}catch(e){}})();
