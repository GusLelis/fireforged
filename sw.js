/* Fire Forged offline cache. Serves the saved copy first, refreshes it in the background.
   Fonts and the text reader ship with the app and are cached here: nothing loads from another server. */
var CACHE='fire-forged-v3.1.0';
var CORE=["./", "index.html", "moves.js", "meal-seed.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/big-shoulders-display-latin-700-normal.woff2", "fonts/big-shoulders-display-latin-800-normal.woff2", "fonts/big-shoulders-display-latin-ext-700-normal.woff2", "fonts/big-shoulders-display-latin-ext-800-normal.woff2", "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-600-normal.woff2", "fonts/inter-latin-700-normal.woff2"];
var OPTIONAL=["ocr/tesseract.min.js", "ocr/worker.min.js", "ocr/core/tesseract-core-simd-lstm.wasm.js", "ocr/core/tesseract-core-lstm.wasm.js", "ocr/lang/por.traineddata.gz", "icon-maskable-512.png"];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return c.addAll(CORE).then(function(){return Promise.all(OPTIONAL.map(function(u){return c.add(u).catch(function(){});}));});
  }).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(r,{ignoreSearch:true}).then(function(hit){
      var net=fetch(r).then(function(res){if(res&&res.ok)c.put(r,res.clone());return res;}).catch(function(){return hit;});
      return hit||net;
    });
  }));
});
