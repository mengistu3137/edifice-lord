// src/pwa/registerPwa.js
import { registerSW } from 'virtual:pwa-register'
import { initPwaPrompts } from './pwaPrompts'

const LOGIN_PATH = '/login'
const UPDATE_CHECK_INTERVAL = 1000 * 60 * 30 // every 30 minutes
const FRESH_LOAD_WINDOW = 10 * 1000 // "just opened" = first 10 seconds

const loadedAt = Date.now()

export function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.navigator.standalone === true // iOS Safari
  )
}

/**
 * Fallback for devices that ignore manifest start_url (older iOS, or apps
 * installed before start_url changed): when the installed app is launched
 * at "/", send it to the login page once per session.
 * Call this BEFORE rendering React.
 */
export function redirectToLoginOnLaunch() {
  if (!isStandalone()) return

  const launched = sessionStorage.getItem('pwa-launched')
  const atRoot = window.location.pathname === '/'

  if (!launched && atRoot) {
    sessionStorage.setItem('pwa-launched', '1')
    window.location.replace(`${LOGIN_PATH}?source=pwa`)
    return
  }
  sessionStorage.setItem('pwa-launched', '1')
}

/**
 * Browser tab (not installed): update automatically, no button.
 *  - If the update is found right after opening, apply it immediately.
 *  - Otherwise wait until the tab is hidden / user switches away,
 *    so we never reload in the middle of something (e.g. a half-filled form).
 */
function autoApplyUpdate(applyUpdate) {
  if (Date.now() - loadedAt < FRESH_LOAD_WINDOW) {
    applyUpdate()
    return
  }

  const onHidden = () => {
    if (document.visibilityState === 'hidden') {
      document.removeEventListener('visibilitychange', onHidden)
      applyUpdate()
    }
  }
  document.addEventListener('visibilitychange', onHidden)
}

/**
 * Registers the service worker and wires up install banner + updates.
 *  - Installed app  -> shows the "Update Ready" toast with an Update button
 *  - Browser tab    -> updates automatically
 */
export function setupPwa() {
  initPwaPrompts.listenForInstallPrompt()

  const updateSW = registerSW({
    immediate: true,

    onNeedRefresh() {
      const applyUpdate = () => updateSW(true)

      if (isStandalone()) {
        initPwaPrompts.showUpdateToast(applyUpdate)
      } else {
        autoApplyUpdate(applyUpdate)
      }
    },

    onOfflineReady() {
      console.log('[PWA] App ready to work offline')
    },

    onRegisteredSW(_swUrl, registration) {
      if (!registration) return

      const check = async () => {
        if (!navigator.onLine) return
        try {
          await registration.update()
        } catch (err) {
          console.warn('[PWA] Update check failed', err)
        }
      }

      setInterval(check, UPDATE_CHECK_INTERVAL)

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check()
      })
      window.addEventListener('online', check)
    },

    onRegisterError(error) {
      console.error('[PWA] Service worker registration failed', error)
    },
  })
}
