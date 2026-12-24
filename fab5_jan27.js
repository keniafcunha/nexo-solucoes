(function(){
try{
 if(window._fab5)return;window._fab5=1;
 var HIDE={'importacoes':1,'categorias':1,'orcamentos':1,'config':1};
 function cur(){return (location.hash||'').replace('#/','').split('?')[0]||'dashboard';}
 function order(){
  try{
   var nv=document.getElementById('nav');if(!nv)return;
   var a=nv.querySelector('a[href="#/lancamentos"]');if(!a)return;
   var c=nv.querySelector('a[href="#/contas"]');
   if(c&&c.nextSibling!==a){if(c.nextSibling)nv.insertBefore(a,c.nextSibling);else nv.appendChild(a);}
  }catch(e){}
 }
 function fab(){
  try{
   var sts=document.querySelectorAll('style');
   for(var i=sts.length-1;i>=0;i--){var t=sts[i].textContent||'';if(t.indexOf('#fab{display:none!important}')>=0&&sts[i].parentNode)sts[i].parentNode.removeChild(sts[i]);}
   var f=document.getElementById('fab');if(!f)return;
   var d=HIDE[cur()]?'none':'';
   if(f.style.display!==d)f.style.display=d;
  }catch(e){}
 }
 function all(){order();fab();}
 if(typeof renderNav==='function'){var _rn=renderNav;renderNav=function(c){_rn(c);order();};}
 all();setTimeout(all,250);setTimeout(all,600);
 window.addEventListener('hashchange',function(){setTimeout(all,60);setTimeout(all,300);});
}catch(e){}
})();
