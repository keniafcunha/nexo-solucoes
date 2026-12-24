(function(){
try{
 if(window._fabfix27)return;window._fabfix27=1;
 function cur(){return (location.hash||'').replace('#/','').split('?')[0]||'dashboard';}
 function fix(){try{var f=document.getElementById('fab');if(!f)return;var want=(cur()==='lancamentos');if(want){if(f.style.display==='none')f.style.display='';}else{if(f.style.display!=='none')f.style.display='none';}}catch(e){}}
 fix();setTimeout(fix,400);setTimeout(fix,900);
 window.addEventListener('hashchange',function(){setTimeout(fix,150);setTimeout(fix,500);});
 setInterval(fix,700);
}catch(e){}
})();
