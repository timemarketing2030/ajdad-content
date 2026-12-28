// إشعارات الاستوديو القديم وقفت، والإشعارات بقت من المنصة: الـ service worker بيلغي نفسه.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()));
