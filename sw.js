self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {}
  const title = data.title || 'New submission';
  const options = {
    body: data.body || 'You have a new submission',
    vibrate: [200, 100, 200],
    requireInteraction: true,
    tag: 'new-submission'
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow('./'));
});
