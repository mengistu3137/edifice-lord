// public/sw-notifications.js
// Loaded by Workbox via `importScripts: ["/sw-notifications.js"]` in vite.config.js.

const VIBRATION = [200, 100, 200, 100, 400]

const IS_APPLE = /iPad|iPhone|iPod|Macintosh/.test(self.navigator.userAgent)

self.addEventListener('push', (event) => {
  let data = { title: 'New notification', message: '' }

  if (event.data) {
    try {
      data = event.data.json()
    } catch {
      data = { title: 'New notification', message: event.data.text() || '' }
    }
  }

  const title = data.title || 'New notification'
  const urgent = data.priority === 'HIGH' || data.priority === 'CRITICAL'

  const options = {
    body: data.message || '',
    icon: '/icons/android-chrome-192x192.png',
    badge: '/icons/icon-64x64.png',
    tag: data.tag || `notif-${data.id || Date.now()}`,
    renotify: true,
    requireInteraction: urgent,
    vibrate: VIBRATION,
    silent: false,
    timestamp: data.createdAt ? new Date(data.createdAt).getTime() : Date.now(),
    data: {
      actionUrl: data.actionUrl || '/',
      id: data.id,
      entityId: data.entityId,
    },
  }

  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({
        type: 'window',
        includeUncontrolled: true,
      })

      const appIsVisible = windows.some((c) => c.visibilityState === 'visible')
      if (appIsVisible && !IS_APPLE) return

      await self.registration.showNotification(title, options)
    })(),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()

  const target = new URL(event.notification.data?.actionUrl || '/', self.location.origin)
  const path = `${target.pathname}${target.search}${target.hash}`

  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({
        type: 'window',
        includeUncontrolled: true,
      })

      const existing = windows.find((c) => new URL(c.url).origin === self.location.origin)

      if (existing) {
        await existing.focus()
        existing.postMessage({ type: 'NOTIFICATION_CLICK', url: path })
        return
      }

      await self.clients.openWindow(path)
    })(),
  )
})

self.addEventListener('pushsubscriptionchange', (event) => {
  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((windows) =>
        windows.forEach((c) => c.postMessage({ type: 'PUSH_SUBSCRIPTION_CHANGED' })),
      ),
  )
})