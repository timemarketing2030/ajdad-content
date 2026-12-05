// خدمة بسيطة عشان التطبيق يتثبت على الموبايل والكمبيوتر — من غير تخزين (البيانات دايمًا من السيرفر)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<meta charset="utf-8"><p dir="rtl" style="font-family:sans-serif;text-align:center;padding-top:80px">مفيش إنترنت — جرّب تاني</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
