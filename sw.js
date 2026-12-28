// الاستوديو القديم اتنقل للمنصة: الـ service worker بيلغي نفسه، فالصفحة تيجي دايمًا من الشبكة (تحويل).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()));
