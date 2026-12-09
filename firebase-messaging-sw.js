// إشعارات الموبايل لاستوديو المحتوى (Firebase Cloud Messaging)
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({ apiKey: 'AIzaSyAaeIPPorFgWsJOwf_k_79ZqwNg1h63f0o', authDomain: 'ajdad-studio.firebaseapp.com', projectId: 'ajdad-studio', storageBucket: 'ajdad-studio.firebasestorage.app', messagingSenderId: '732816416159', appId: '1:732816416159:web:aa6a33dc401ab8bc2e31aa' });
const messaging = firebase.messaging();
messaging.onBackgroundMessage(function (p) {
  const d = (p && p.data) || {};
  return self.registration.showNotification(d.title || 'استوديو المحتوى', {
    body: d.body || '', icon: '/ajdad-content/icon-192.png', badge: '/ajdad-content/icon-192.png',
    tag: d.room || undefined, renotify: true, dir: 'rtl', lang: 'ar', data: { link: d.link || '/ajdad-content/' }
  });
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.link) || '/ajdad-content/';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (const c of list) { if (c.url.indexOf('/ajdad-content/') >= 0 && 'focus' in c) { if ('navigate' in c) c.navigate(url); return c.focus(); } }
    return clients.openWindow(url);
  }));
});
