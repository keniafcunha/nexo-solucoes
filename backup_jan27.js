(function(){
try{
if(window._bk27)return;window._bk27=1;
function isDemo(){try{return (state.tx||[]).some(function(t){return String(t.d||'')<'2027-01';});}catch(e){return false;}}
function dl(){
var data=JSON.stringify(state||{});
var b=new Blob([data],{type:'application/json'});
var a=document.createElement('a');
a.href=URL.createObjectURL(b);
var dt=new Date();var nm='nexo-backup-'+dt.getFullYear()+String(dt.getMonth()+1).padStart(2,'0')+String(dt.getDate()).padStart(2,'0')+'.json';
a.download=nm;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.parentNode.removeChild(a);},500);
if(typeof toast==='function')toast('Backup baixado ✓');
}
function pick(){
var f=document.getElementById('bkFile');
if(!f){f=document.createElement('input');f.type='file';f.id='bkFile';f.accept='application/json,.json';f.style.display='none';document.body.appendChild(f);
f.onchange=function(){var file=f.files&&f.files[0];if(!file)return;var rd=new FileReader();rd.onload=function(){try{var o=JSON.parse(String(rd.result));if(!o||!o.tx){if(typeof toast==='function')toast('Arquivo de backup inválido');return;}localStorage.setItem(KEY,JSON.stringify(o));if(typeof toast==='function')toast('Backup restaurado ✓');setTimeout(function(){location.reload();},400);}catch(e){if(typeof toast==='function')toast('Arquivo de backup inválido');}};rd.readAsText(file);f.value='';};
}
f.click();
}
document.addEventListener('click',function(e){
if(e.target.closest('[data-bk-dl]')){dl();return;}
if(e.target.closest('[data-bk-up]')){pick();return;}
});
var CARD='<div class="card" style="padding:16px 18px;margin-bottom:12px"><h3 style="font-size:15px;font-weight:800">Backup dos dados</h3><p class="muted small" style="margin:6px 0 0">O app instalado na tela inicial guarda os dados separados do navegador. Baixe aqui o backup para levar seus lançamentos para o app.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px"><button type="button" class="btn btn-primary" data-bk-dl>Baixar backup</button><button type="button" class="btn btn-soft" data-bk-up>Restaurar backup</button></div></div>';
var BANNER='<div class="card" style="padding:14px 16px;margin-bottom:12px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div><b>Dados de exemplo</b><div class="muted small">Este app instalado tem um armazenamento separado do navegador. Restaure um backup para ver seus lançamentos.</div></div><button type="button" class="btn btn-soft" data-bk-up>Restaurar backup</button></div>';
if(V&&typeof V.config==='function'){var _c=V.config;V.config=function(){var o=_c();return CARD+o;};}
if(V&&typeof V.dashboard==='function'){var _d=V.dashboard;V.dashboard=function(){var o=_d();if(isDemo())o=BANNER+o;return o;};}
if(typeof render==='function')render();
}catch(e){}
})();