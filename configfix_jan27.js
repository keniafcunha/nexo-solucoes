(function(){
try{
 if(window._cfgfix)return;window._cfgfix=1;
 if(typeof head==='function'){
  var _h=head;
  head=function(t,s){
   var out=_h(t,s);
   try{ if(String(t||'').indexOf('Configura')===0) out=String(out).replace(/\s*<button[^>]*data-add[^>]*>[\s\S]*?<\/button>/,''); }catch(e){}
   return out;
  };
 }
 if(typeof render==='function'){var _r=render;render=function(){_r();};}
}catch(e){}
})();
