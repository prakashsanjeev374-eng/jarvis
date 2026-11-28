/* JARVIS service worker v40 - network-first for pages, cache-first for icons */
var C='jarvis-v40';
var CORE=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','favicon-32.png'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(C).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){if(k!==C)return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
 try{
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){
   e.respondWith(fetch(e.request).then(function(r){
    var cp=r.clone();caches.open(C).then(function(c){c.put('index.html',cp)});
    return r;
   }).catch(function(){return caches.match('index.html')}));
   return;
  }
  if(/\.(png|webmanifest)$/.test(u.pathname)){
   e.respondWith(caches.match(e.request).then(function(m){
    return m||fetch(e.request).then(function(r){
     var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp)});
     return r;
    });
   }));
  }
 }catch(_){}
});
