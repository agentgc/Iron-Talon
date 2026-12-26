/* Iron Talon v3 asset interceptor: serves embedded base64 assets from memory. */
(function(){
function A(){return window.__IT_ASSETS__||{};}
function bytes(b64){var s=atob(b64),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;}
var origFetch=window.fetch.bind(window);
window.fetch=function(input,init){
  var url=typeof input==='string'?input:(input&&input.url)||'';
  var m=url.match(/assets\/([A-Za-z0-9_]+\.bin)$/);
  if(m&&A()[m[1]])return Promise.resolve(new Response(bytes(A()[m[1]]).buffer,{status:200,headers:{'Content-Type':'application/octet-stream'}}));
  return origFetch(input,init);
};
var desc=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
if(desc&&desc.set){
  Object.defineProperty(HTMLImageElement.prototype,'src',{
    get:desc.get,
    set:function(v){
      var m=typeof v==='string'&&v.match(/assets\/([A-Za-z0-9_]+\.jpg)$/);
      desc.set.call(this,(m&&A()[m[1]])?'data:image/jpeg;base64,'+A()[m[1]]:v);
    },
    configurable:true,enumerable:desc.enumerable
  });
}
})();
