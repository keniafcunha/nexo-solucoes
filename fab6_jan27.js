(function(){
try{
if(window._fab6)return;window._fab6=1;
var OK={contas:1,lancamentos:1,terceiros:1,metas:1};
function cur(){var h=(location.hash||'').replace(/^#\/?/,'').split('?')[0].split('&')[0];return h||'dashboard';}
var st=document.createElement('style');st.id='fab6css';st.textContent='#fab.fab6off{display:none!important}';document.head.appendChild(st);
function stripStyles(){var ss=document.querySelectorAll('style');for(var i=ss.length-1;i>=0;i--){var s=ss[i];if(s.id==='fab6css')continue;var t=s.textContent||'';if(t.indexOf('#fab{display:none!important}')>=0&&s.parentNode)s.parentNode.removeChild(s);}}
function order(){try{var nv=document.getElementById('nav');if(!nv)return;var a=nv.querySelector('a[href="#/lancamentos"]');if(!a)return;var c=nv.querySelector('a[href="#/contas"]');if(c&&c.nextSibling!==a){if(c.nextSibling)nv.insertBefore(a,c.nextSibling);else nv.appendChild(a);}}catch(e){}}
function fabVis(){try{var f=document.getElementById('fab');if(!f)return;if(OK[cur()]){f.classList.remove('fab6off');if(f.style.display==='none')f.style.display='';}else{f.classList.add('fab6off');}}catch(e){}}
function num(x){x=String(x||'').trim();if(!x)return 0;x=x.split('.').join('').replace(',','.');var r=parseFloat(x);return isFinite(r)?Math.round(r*100)/100:0;}
function q(id){return document.getElementById(id);}
function openCA(){
var d=q('caDlg');
if(!d){
d=document.createElement('dialog');d.id='caDlg';d.className='modal';
d.innerHTML='<div class="modal-head"><h3>Novo cartão ou conta</h3><button type="button" class="x" id="caX" aria-label="Fechar">×</button></div>'
+'<div class="modal-body">'
+'<div class="field"><label for="caTipo">O que cadastrar?</label><select id="caTipo"><option value="cartao">Cartão de crédito</option><option value="conta">Conta bancária</option></select></div>'
+'<div class="field"><label for="caNome">Nome</label><input id="caNome" placeholder="Ex.: Cartão Nubank, Conta Corrente"></div>'
+'<div id="caBoxCard"><div class="field"><label for="caBrand">Bandeira / final</label><input id="caBrand" placeholder="Ex.: final 1234"></div>'
+'<div class="field"><label for="caLim">Limite (R$)</label><input id="caLim" inputmode="decimal" placeholder="0,00"></div>'
+'<div class="field"><label for="caDue">Vencimento</label><input id="caDue" type="date"></div></div>'
+'<div id="caBoxAcc" style="display:none"><div class="field"><label for="caKind">Tipo de conta</label><input id="caKind" placeholder="Ex.: Conta corrente, Poupança"></div>'
+'<div class="field"><label for="caBal">Saldo (R$)</label><input id="caBal" inputmode="decimal" placeholder="0,00"></div></div>'
+'</div>'
+'<div style="display:flex;gap:10px;padding:0 18px 18px"><button type="button" id="caCancel" class="ghost" style="flex:0 0 auto">Cancelar</button><button type="button" id="caSave" class="primary" style="flex:1">Salvar</button></div>';
document.body.appendChild(d);
q('caX').onclick=function(){d.close();};
q('caCancel').onclick=function(){d.close();};
q('caTipo').onchange=function(){var card=this.value==='cartao';q('caBoxCard').style.display=card?'':'none';q('caBoxAcc').style.display=card?'none':'';};
q('caSave').onclick=saveCA;
}
q('caTipo').value='cartao';q('caBoxCard').style.display='';q('caBoxAcc').style.display='none';
q('caNome').value='';q('caBrand').value='';q('caLim').value='';q('caDue').value='2027-01-15';q('caKind').value='';q('caBal').value='';
d.showModal();
}
function saveCA(){
try{
var tipo=q('caTipo').value,nome=q('caNome').value.trim();
if(!nome){if(typeof toast==='function')toast('Informe o nome');return;}
if(tipo==='cartao'){
var lim=num(q('caLim').value);var brand=q('caBrand').value.trim()||'cartão';var due=q('caDue').value||'2027-01-15';
state.cards.push({n:nome,brand:brand,lim:lim,open:0,due:due});
}else{
state.accounts.push({id:'a'+Date.now(),n:nome,k:q('caKind').value.trim()||'Conta corrente',b:num(q('caBal').value)});
}
if(typeof save==='function')save();
var d=q('caDlg');if(d)d.close();
if(typeof toast==='function')toast(tipo==='cartao'?'Cartão adicionado ✓':'Conta adicionada ✓');
if(typeof render==='function')render();
}catch(e){}
}
function hookClick(){
try{var f=document.getElementById('fab');if(!f||f._fab6h)return;f._fab6h=1;var prev=f.onclick;
f.onclick=function(ev){if(cur()==='contas'){openCA();return false;}if(typeof prev==='function')return prev.call(this,ev);if(typeof openDlg==='function')openDlg();};
}catch(e){}
}
function all(){stripStyles();order();fabVis();hookClick();}
if(typeof renderNav==='function'){var _rn=renderNav;renderNav=function(c){_rn(c);order();fabVis();};}
if(typeof render==='function'){var _r=render;render=function(){_r();fabVis();hookClick();};}
all();setTimeout(all,150);setTimeout(all,500);setTimeout(all,1200);
window.addEventListener('hashchange',function(){setTimeout(all,40);setTimeout(all,250);});
}catch(e){}
})();