// VedicMindAI service worker: only shows push notifications.
// It does not cache pages or files, so it can never serve an old version of the site.

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { body: event.data && event.data.text() }; }
  const title = data.title || 'VedicMindAI';
  const options = {
    body: data.body || "Today's Vedic puzzle is live.",
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-64.png',
    tag: data.tag || 'daily-puzzle',
    renotify: false,
    data: { url: data.url || '/games/daily-puzzle' },
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const path = (event.notification.data && event.notification.data.url) || '/games/daily-puzzle';
  // Only open pages on this site.
  const url = new URL(path, self.location.origin);
  if (url.origin !== self.location.origin) return;
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of all) {
      if ('focus' in client) {
        await client.focus();
        if ('navigate' in client) return client.navigate(url.href);
        return undefined;
      }
    }
    return self.clients.openWindow(url.href);
  })());
});
