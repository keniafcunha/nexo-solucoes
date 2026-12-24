(function(){
try{
if(window._headfix27)return;window._headfix27=1;
if(typeof head!=='function')return;
var _h=head;
head=function(t,s){
var out=_h(t,s);
try{
var tt=String(t||'');
if(tt.indexOf('Lançamentos')!==0){out=String(out).replace(/\s*<button[^>]*data-add[^>]*>[\s\S]*?<\/button>/,'');}
}catch(e){}
return out;
};
}catch(e){}
})();