/* Fire Forged offline copy. Everything is served from the phone; a new version replaces the whole set at once.
   Only Fire Forged's own caches are ever cleared, so other apps on the same address (Crystal Crowned) are left alone.
   Fonts and the text reader ship with the app: nothing loads from another server. */
var PREFIX='fire-forged-',CACHE=PREFIX+'v3.2.0',READER=PREFIX+'reader-1';
var CORE=["./", "index.html", "moves.js", "meal-seed.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/big-shoulders-display-latin-700-normal.woff2", "fonts/big-shoulders-display-latin-800-normal.woff2", "fonts/big-shoulders-display-latin-ext-700-normal.woff2", "fonts/big-shoulders-display-latin-ext-800-normal.woff2", "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-600-normal.woff2", "fonts/inter-latin-700-normal.woff2"];
/* The scale text reader (about 9 MB) has its own cache, so app updates don't download it again. */
var OCR=["ocr/tesseract.min.js", "ocr/worker.min.js", "ocr/core/tesseract-core-simd-lstm.wasm.js", "ocr/core/tesseract-core-lstm.wasm.js", "ocr/core/tesseract-core-relaxedsimd-lstm.wasm.js", "ocr/lang/por.traineddata.gz"];
var EXTRA=['icon-maskable-512.png'];
function fresh(u){return new Request(u,{cache:'reload'});}
function fillReader(){
  return caches.open(READER).then(function(rc){
    return Promise.all(OCR.map(function(u){
      return rc.match(u).then(function(hit){
        if(hit)return;
        /* Reuse a copy from an older Fire Forged cache before downloading it again. */
        return caches.keys().then(function(ks){
          var old=ks.filter(function(k){return k.indexOf(PREFIX+'v')===0;});
          return old.reduce(function(p,k){return p.then(function(res){return res||caches.open(k).then(function(c){return c.match(u,{ignoreSearch:true});});});},Promise.resolve(null));
        }).then(function(res){return res?rc.put(u,res):rc.add(fresh(u));});
      }).catch(function(){});
    }));
  });
}
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return c.addAll(CORE.map(fresh)).then(function(){return Promise.all(EXTRA.map(function(u){return c.add(fresh(u)).catch(function(){});}));});
  }).then(fillReader).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf(PREFIX)===0&&k!==CACHE&&k!==READER;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  /* The update check always goes to the network and is never saved. */
  if(/\/sw\.js$/.test(u.pathname)||u.searchParams.has('t'))return;
  var rd=OCR.some(function(x){return u.pathname.slice(-x.length)===x;});
  if(rd){e.respondWith(caches.open(READER).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){return hit||fetch(r).then(function(res){if(res.ok)c.put(r,res.clone());return res;});});}));return;}
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(r,{ignoreSearch:true}).then(function(hit){
      if(hit)return hit;
      if(r.mode==='navigate')return c.match('index.html').then(function(x){return x||fetch(r);});
      return fetch(r);
    });
  }));
});
