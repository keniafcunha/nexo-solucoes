(function(){
try{
if(typeof state==='undefined'||!state||!state.tx)return;
var p=String(state.period||'');
var need=!/^\d{4}-\d{2}$/.test(p)||p<'2027-01';
if(!need)return;
var ms={};
state.tx.forEach(function(t){var m=String(t.d||'').slice(0,7);if(m>='2027-01')ms[m]=1;});
var ks=Object.keys(ms).sort();
var np=ks.length?ks[0]:'2027-01';
state.period=np;
if(typeof save==='function')save();
var m=document.getElementById('selMonth'),y=document.getElementById('selYear');
if(m)m.value=String(+np.slice(5,7));if(y)y.value=np.slice(0,4);
if(typeof render==='function')render();
}catch(e){}
})();