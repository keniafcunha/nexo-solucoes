(function(){
try{
 if(typeof state==='undefined'||!state)return;
 if(!state.accounts)state.accounts=[];
 var i,n=false;
 for(i=0;i<state.accounts.length;i++){if(state.accounts[i].n==='Mercado Pago')n=true;}
 if(!n){state.accounts.push({id:'a3',n:'Mercado Pago',k:'Conta digital',b:0});}
 if(typeof save==='function')save();
 if(typeof render==='function')render();
}catch(e){}
})();