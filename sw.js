/* Service worker do Radar NBA: permite exibir notificações no celular */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const aberta = list.find(c => 'focus' in c);
    return aberta ? aberta.focus() : self.clients.openWindow('./');
  }));
});
