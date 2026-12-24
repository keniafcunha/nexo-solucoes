(function(){
try{
if(window._bk2_27)return;window._bk2_27=1;
function T(m){try{if(typeof toast==='function'){toast(m);return;}}catch(e){}try{var t=document.getElementById('toast');if(t){t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},2600);}}catch(e){}}
function isDemo(){try{return (state.tx||[]).some(function(t){return String(t.d||'')<'2027-01';});}catch(e){return false;}}
function counts(){return (state.tx||[]).length+' lançamentos, '+(state.accounts||[]).length+' contas e '+(state.cards||[]).length+' cartões';}
function pad(n){return String(n<10?'0'+n:''+n);}
function stamp(){var d=new Date();return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'-'+pad(d.getHours())+pad(d.getMinutes());}
function lastBk(){try{var v=localStorage.getItem('nexo_last_backup');if(!v)return '';var d=new Date(v);return d.toLocaleDateString('pt-BR')+' às '+d.toLocaleTimeString('pt-BR').slice(0,5);}catch(e){return '';}}
function dl(){
 try{
  var payload={app:'nexo-solucoes',schema:2,exportedAt:new Date().toISOString(),period:state.period,counts:{tx:(state.tx||[]).length,accounts:(state.accounts||[]).length,cards:(state.cards||[]).length,third:(state.third||[]).length,goals:(state.goals||[]).length},state:state};
  var b=new Blob([JSON.stringify(payload)],{type:'application/json;charset=utf-8'});
  var url=URL.createObjectURL(b);
  var a=document.createElement('a');
  a.href=url;a.download='nexo-backup-'+stamp()+'.json';a.rel='noopener';
  document.body.appendChild(a);a.click();
  setTimeout(function(){try{document.body.removeChild(a);URL.revokeObjectURL(url);}catch(e){}},1500);
  try{localStorage.setItem('nexo_last_backup',new Date().toISOString());}catch(e){}
  T('Backup baixado ✓ '+counts());
 }catch(e){T('Não consegui gerar o backup aqui');}
}
function norm(o){
 var s=o;
 if(o&&typeof o==='object'&&o.state&&typeof o.state==='object'&&Array.isArray(o.state.tx))s=o.state;
 if(!s||typeof s!=='object'||!Array.isArray(s.tx))return null;
 var keep=state;
 try{state=s;if(typeof window.__nexoRepair==='function')window.__nexoRepair();s=state;}catch(e){}
 state=keep;
 return s;
}
function pick(){
 var f=document.getElementById('bkpick27');
 if(!f){
  f=document.createElement('input');
  f.type='file';f.id='bkpick27';f.accept='.json,application/json,text/plain';
  f.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0';
  document.body.appendChild(f);
  f.onchange=function(){
   var file=f.files&&f.files[0];
   if(!file)return;
   var rd=new FileReader();
   rd.onerror=function(){T('Não consegui abrir o arquivo');f.value='';};
   rd.onload=function(){
    var s=null;
    try{s=norm(JSON.parse(String(rd.result)));}catch(e){s=null;}
    f.value='';
    if(!s){T('Arquivo de backup inválido');return;}
    var n=(s.tx||[]).length;
    if(!isDemo()&&(state.tx||[]).length>0){
     var ok=true;try{ok=window.confirm('Restaurar '+n+' lançamentos? Os dados atuais deste app serão substituídos.');}catch(e){ok=true;}
     if(!ok)return;
    }
    try{
     state=s;
     if(typeof save==='function')save();else localStorage.setItem(KEY,JSON.stringify(s));
     T('Backup restaurado ✓ '+n+' lançamentos');
     setTimeout(function(){try{location.reload();}catch(e){}},700);
    }catch(e){T('Não foi possível salvar neste navegador');}
   };
   rd.readAsText(file);
  };
 }
 try{f.value='';}catch(e){}
 f.click();
}
document.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 if(t.closest('[data-bk2-dl]')){dl();return;}
 if(t.closest('[data-bk2-up]')){pick();return;}
});
function card(){
 var lb=lastBk();
 return '<div class="card" id="bk2card" style="padding:16px 18px;margin-bottom:12px">'
 +'<h3 style="font-size:15px;font-weight:800">Backup dos dados</h3>'
 +'<p class="muted small" style="margin:6px 0 0">'+counts()+'. O app da tela inicial guarda os dados separados do navegador — use o backup para levar tudo de um para o outro.</p>'
 +(lb?'<p class="muted small" style="margin:6px 0 0">Último backup: '+lb+'</p>':'')
 +'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">'
 +'<button type="button" class="btn btn-primary" data-bk2-dl>Baixar backup</button>'
 +'<button type="button" class="btn btn-soft" data-bk2-up>Restaurar backup</button>'
 +'</div></div>';
}
function banner(){
 if(!isDemo())return '';
 return '<div class="card" style="padding:14px 16px;margin-bottom:12px">'
 +'<b>Dados de exemplo</b>'
 +'<div class="muted small" style="margin-top:4px">Este app ainda está com os dados de exemplo. Se você já baixou seu backup, restaure aqui para ver seus lançamentos.</div>'
 +'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn btn-soft" data-bk2-up>Restaurar backup</button><button type="button" class="btn btn-ghost" data-bk2-dl>Baixar backup</button></div></div>';
}
try{if(V&&typeof V.config==='function'){var _c=V.config;V.config=function(){var o=_c.apply(this,arguments);return card()+String(o==null?'':o);};}}catch(e){}
try{if(V&&typeof V.dashboard==='function'){var _d=V.dashboard;V.dashboard=function(){var o=_d.apply(this,arguments);return banner()+String(o==null?'':o);};}}catch(e){}
function redraw(){try{if(typeof window.render==='function')window.render();}catch(e){}}
redraw();
setTimeout(redraw,300);
}catch(e){}
})();
