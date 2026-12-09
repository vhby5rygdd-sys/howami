// Runs in the background on the phone. The Mac's weekly push lands here and puts a 1 on the icon.
// iPhone requires every push to show a notification, so it shows a quiet one; turn off Banners/Sounds
// in Settings › Notifications › How Am I Doing? to keep only the badge.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  var text = 'Time for a quick look';
  try { if (e.data) { var d = e.data.json(); if (d && d.body) text = d.body; } } catch (x) {}
  e.waitUntil(Promise.all([
    self.navigator && self.navigator.setAppBadge ? self.navigator.setAppBadge(1).catch(function () {}) : Promise.resolve(),
    self.registration.showNotification('How Am I Doing?', { body: text, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'weekly' })
  ]));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.openWindow('./'));
});
