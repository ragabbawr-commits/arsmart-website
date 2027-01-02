self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(function(){return new Response('<meta charset=utf-8><body style="background:#0b0b0b;color:#e8c46a;font-family:sans-serif;text-align:center;padding:40px">مفيش إنترنت — اتصل بالإنترنت وافتح البرنامج تاني</body>',{headers:{'Content-Type':'text/html; charset=utf-8'}})}))}});
