// src/pwaPrompts.js
let deferredPrompt = null

const DISMISS_KEY = 'pwa-install-dismissed-at'
const DISMISS_DAYS = 7
const IOS_BANNER_DELAY = 2500 // ms to wait before showing the iOS banner

/* ------------------------------------------------------------------ */
/* Environment helpers                                                 */
/* ------------------------------------------------------------------ */

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
  )
}

function isIpad() {
  const ua = navigator.userAgent
  // iPadOS 13+ reports itself as a Mac, so also check for touch support
  return /ipad/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
}

function isIos() {
  return /iphone|ipod/i.test(navigator.userAgent) || isIpad()
}

// Chrome / Firefox / Edge on iOS identify themselves as CriOS / FxiOS / EdgiOS
function isIosNonSafari() {
  return /crios|fxios|edgios/i.test(navigator.userAgent)
}

function recentlyDismissed() {
  try {
    const t = Number(localStorage.getItem(DISMISS_KEY))
    return t && Date.now() - t < DISMISS_DAYS * 24 * 60 * 60 * 1000
  } catch {
    return false
  }
}

function rememberDismissal() {
  try {
    localStorage.setItem(DISMISS_KEY, String(Date.now()))
  } catch {
    /* storage unavailable */
  }
}

function ensureStyles() {
  if (document.getElementById('pwa-prompt-styles')) return
  const style = document.createElement('style')
  style.id = 'pwa-prompt-styles'
  style.textContent = `
    @keyframes pwaBounceDown {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(10px); }
    }
    @keyframes pwaBounceUp {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
  `
  document.head.appendChild(style)
}

/* ------------------------------------------------------------------ */
/* Entry point                                                         */
/* ------------------------------------------------------------------ */

function listenForInstallPrompt() {
  // Already installed and running as an app: nothing to show.
  if (isStandalone()) return

  // iOS never fires `beforeinstallprompt` and has NO install API.
  // We show the same banner, and its Install button opens a visual guide.
  if (isIos()) {
    if (!recentlyDismissed()) setTimeout(showIosInstallBanner, IOS_BANNER_DELAY)
    return
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt = e
    if (!recentlyDismissed()) showAndroidInstallBanner()
  })

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null
    removeBanner('pwa-install-banner')
  })
}

/* ------------------------------------------------------------------ */
/* Install banner (shared design for Android + iOS)                    */
/* ------------------------------------------------------------------ */

function createInstallBanner(onInstallClick) {
  if (document.getElementById('pwa-install-banner')) return

  const banner = document.createElement('div')
  banner.id = 'pwa-install-banner'
  banner.style.cssText = `
    position: fixed;
    bottom: calc(24px + env(safe-area-inset-bottom, 0px));
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    opacity: 0;
    width: calc(100vw - 32px);
    max-width: 440px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(219, 231, 255, 0.9);
    border-radius: 20px;
    padding: 14px 16px;
    box-shadow: 0 20px 40px -15px rgba(14, 31, 53, 0.2), 0 0 30px -10px rgba(61, 107, 255, 0.25);
    display: flex;
    align-items: center;
    gap: 14px;
    z-index: 99999;
    font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif;
    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  `

  banner.innerHTML = `
    <div style="
      flex-shrink: 0; width: 46px; height: 46px; border-radius: 12px; overflow: hidden;
      box-shadow: 0 4px 12px rgba(61, 107, 255, 0.15); border: 1px solid #dbe7ff;
      background: #ffffff; display: flex; align-items: center; justify-content: center;
    ">
      <img src="/icons/icon-128x128.png" alt="Beekan Bakery"
        style="width: 100%; height: 100%; object-fit: contain; padding: 2px;" />
    </div>

    <div style="flex: 1; min-width: 0;">
      <div style="display: flex; align-items: center; gap: 6px;">
        <span style="font-weight: 700; font-size: 14px; color: #0f172a; letter-spacing: -0.01em;">Install Beekan Bakery</span>
        <span style="background: #fff5ed; color: #ff7f11; border: 1px solid #ffd0a3; font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 999px;">FAST</span>
      </div>
      <p style="margin: 2px 0 0 0; font-size: 12px; color: #475569; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
        Run your business in one smooth flow
      </p>
    </div>

    <div style="display: flex; align-items: center; gap: 8px; flex-shrink: 0;">
      <button id="pwa-install-btn" style="
          background: linear-gradient(135deg, #3d6bff 0%, #1e5bff 100%);
          color: #ffffff; border: none; padding: 8px 16px; border-radius: 12px;
          font-size: 13px; font-weight: 600; cursor: pointer; font-family: inherit;
          box-shadow: 0 4px 14px rgba(30, 91, 255, 0.35); transition: all 0.2s ease;
          -webkit-tap-highlight-color: transparent;
        "
        onmouseover="this.style.transform='scale(1.02)'; this.style.boxShadow='0 6px 20px rgba(30, 91, 255, 0.45)';"
        onmouseout="this.style.transform='none'; this.style.boxShadow='0 4px 14px rgba(30, 91, 255, 0.35)';"
      >Install</button>

      <button id="pwa-dismiss-btn" aria-label="Dismiss" style="
          background: transparent; border: none; color: #94a3b8; cursor: pointer;
          padding: 6px; border-radius: 8px; display: flex; align-items: center;
          justify-content: center; transition: color 0.15s ease, background 0.15s ease;
          -webkit-tap-highlight-color: transparent;
        "
        onmouseover="this.style.color='#0f172a'; this.style.background='#f1f5f9';"
        onmouseout="this.style.color='#94a3b8'; this.style.background='transparent';"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
  `

  document.body.appendChild(banner)

  requestAnimationFrame(() => {
    banner.style.opacity = '1'
    banner.style.transform = 'translateX(-50%) translateY(0)'
  })

  document.getElementById('pwa-install-btn').addEventListener('click', onInstallClick)

  document.getElementById('pwa-dismiss-btn').addEventListener('click', () => {
    rememberDismissal()
    removeBanner('pwa-install-banner')
  })
}

// Android / desktop Chrome: real native install prompt
function showAndroidInstallBanner() {
  createInstallBanner(async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    console.log('Install prompt outcome:', outcome)
    deferredPrompt = null
    removeBanner('pwa-install-banner')
  })
}

// iOS: no install API exists, so the Install button opens a visual guide
function showIosInstallBanner() {
  if (isStandalone()) return
  createInstallBanner(showIosGuide)
}

/* ------------------------------------------------------------------ */
/* iOS step-by-step guide (bottom sheet)                               */
/* ------------------------------------------------------------------ */

function showIosGuide() {
  if (document.getElementById('pwa-ios-guide')) return
  ensureStyles()

  // Chrome on iPhone and iPad browsers keep Share at the TOP right;
  // Safari on iPhone keeps it in the BOTTOM toolbar.
  const arrowAtTop = isIosNonSafari() || isIpad()

  const overlay = document.createElement('div')
  overlay.id = 'pwa-ios-guide'
  overlay.setAttribute('role', 'dialog')
  overlay.setAttribute('aria-modal', 'true')
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 100001;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 16px 16px ${
      arrowAtTop
        ? 'calc(16px + env(safe-area-inset-bottom, 0px))'
        : 'calc(96px + env(safe-area-inset-bottom, 0px))'
    };
    background: rgba(15, 23, 42, 0.55);
    -webkit-backdrop-filter: blur(4px);
    backdrop-filter: blur(4px);
    opacity: 0;
    transition: opacity 0.25s ease;
    font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif;
  `

  const shareIcon = (size = 20, color = '#1e5bff') =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`

  const plusSquareIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e5bff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`

  const checkIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e5bff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`

  const arrowSvg = `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 4px 10px rgba(0,0,0,0.4));">${
    arrowAtTop
      ? '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>'
      : '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>'
  }</svg>`

  const arrowPosition = arrowAtTop
    ? `top: calc(8px + env(safe-area-inset-top, 0px)); right: 22px; animation: pwaBounceUp 1.1s ease-in-out infinite;`
    : `bottom: calc(14px + env(safe-area-inset-bottom, 0px)); left: 50%; margin-left: -17px; animation: pwaBounceDown 1.1s ease-in-out infinite;`

  const step = (num, icon, title, text) => `
    <div style="display: flex; align-items: center; gap: 12px; padding: 10px 0;">
      <div style="
        flex-shrink: 0; width: 40px; height: 40px; border-radius: 12px;
        background: #eef4ff; border: 1px solid #bdd0ff;
        display: flex; align-items: center; justify-content: center;
      ">${icon}</div>
      <div style="flex: 1; min-width: 0;">
        <div style="font-size: 14px; font-weight: 700; color: #0f172a; line-height: 1.3;">
          <span style="color: #1e5bff;">${num}.</span> ${title}
        </div>
        <div style="font-size: 12.5px; color: #475569; font-weight: 500; line-height: 1.45; margin-top: 2px;">${text}</div>
      </div>
    </div>
  `

  const where = arrowAtTop
    ? 'in the address bar at the top right'
    : 'in the bottom toolbar (or tap the &bull;&bull;&bull; menu first)'

  overlay.innerHTML = `
    <div style="position: absolute; ${arrowPosition}">${arrowSvg}</div>

    <div id="pwa-ios-sheet" style="
      background: rgba(255, 255, 255, 0.98);
      border: 1px solid rgba(219, 231, 255, 0.9);
      border-radius: 24px;
      padding: 18px 18px 16px;
      box-shadow: 0 24px 60px -15px rgba(14, 31, 53, 0.45);
      width: 100%; max-width: 440px; margin: 0 auto;
      transform: translateY(24px);
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    ">
      <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 6px;">
        <div style="
          flex-shrink: 0; width: 46px; height: 46px; border-radius: 12px; overflow: hidden;
          border: 1px solid #dbe7ff; background: #ffffff;
          display: flex; align-items: center; justify-content: center;
        ">
          <img src="/icons/icon-128x128.png" alt="Beekan Bakery"
            style="width: 100%; height: 100%; object-fit: contain; padding: 2px;" />
        </div>
        <div style="flex: 1; min-width: 0;">
          <div style="font-weight: 800; font-size: 16px; color: #0f172a; letter-spacing: -0.01em;">Install Beekan Bakery</div>
          <div style="font-size: 12.5px; color: #475569; font-weight: 500; margin-top: 1px;">Add it to your Home Screen in 3 quick steps</div>
        </div>
      </div>

      <div style="border-top: 1px solid #e8efff; margin-top: 10px; padding-top: 4px;">
        ${step(1, shareIcon(), 'Tap the Share button', `Find it ${where}.`)}
        ${step(2, plusSquareIcon, 'Choose &ldquo;Add to Home Screen&rdquo;', 'Scroll down in the menu if you do not see it.')}
        ${step(3, checkIcon, 'Tap &ldquo;Add&rdquo;', 'Beekan Bakery will appear on your Home Screen like any other app.')}
      </div>

      <button id="pwa-ios-guide-close" style="
          width: 100%; margin-top: 10px;
          background: linear-gradient(135deg, #3d6bff 0%, #1e5bff 100%);
          color: #ffffff; border: none; padding: 12px 16px; border-radius: 14px;
          font-size: 14px; font-weight: 700; cursor: pointer; font-family: inherit;
          box-shadow: 0 6px 18px rgba(30, 91, 255, 0.35);
          -webkit-tap-highlight-color: transparent;
        ">Got it</button>
    </div>
  `

  document.body.appendChild(overlay)

  requestAnimationFrame(() => {
    overlay.style.opacity = '1'
    const sheet = document.getElementById('pwa-ios-sheet')
    if (sheet) sheet.style.transform = 'translateY(0)'
  })

  const close = () => {
    overlay.style.opacity = '0'
    const sheet = document.getElementById('pwa-ios-sheet')
    if (sheet) sheet.style.transform = 'translateY(24px)'
    setTimeout(() => overlay.remove(), 300)
  }

  document.getElementById('pwa-ios-guide-close').addEventListener('click', close)
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close()
  })
}

/* ------------------------------------------------------------------ */
/* Update toast (unchanged)                                            */
/* ------------------------------------------------------------------ */

function showUpdateToast(onReload) {
  if (document.getElementById('pwa-update-toast')) return

  const toast = document.createElement('div')
  toast.id = 'pwa-update-toast'
  toast.setAttribute('role', 'status')
  toast.style.cssText = `
    position: fixed;
    top: calc(20px + env(safe-area-inset-top, 0px));
    left: 50%;
    transform: translateX(-50%) translateY(-20px);
    opacity: 0;
    width: calc(100vw - 32px);
    max-width: 380px;
    background: rgba(255, 255, 255, 0.97);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(219, 231, 255, 0.9);
    border-radius: 16px;
    padding: 12px 14px;
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 100000;
    box-shadow: 0 16px 36px -12px rgba(14, 31, 53, 0.25);
    font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif;
    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  `

  toast.innerHTML = `
    <div style="
      width: 36px; height: 36px; border-radius: 10px; background: #eef4ff;
      border: 1px solid #bdd0ff; display: flex; align-items: center;
      justify-content: center; flex-shrink: 0; color: #1e5bff;
    ">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="23 4 23 10 17 10"></polyline>
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
      </svg>
    </div>

    <div style="flex: 1; min-width: 0;">
      <h4 style="margin: 0; font-size: 13px; font-weight: 700; color: #0f172a;">Update Ready</h4>
      <p style="margin: 2px 0 0 0; font-size: 12px; color: #475569; font-weight: 500;">A new version is available.</p>
    </div>

    <button id="pwa-reload-btn" style="
        background: linear-gradient(135deg, #3d6bff 0%, #1e5bff 100%);
        color: #ffffff; border: none; padding: 7px 14px; border-radius: 10px;
        font-size: 12px; font-weight: 600; cursor: pointer; font-family: inherit;
        box-shadow: 0 4px 12px rgba(30, 91, 255, 0.3); transition: all 0.2s ease;
      "
      onmouseover="this.style.transform='scale(1.02)';"
      onmouseout="this.style.transform='none';"
    >Update</button>
  `

  document.body.appendChild(toast)

  requestAnimationFrame(() => {
    toast.style.opacity = '1'
    toast.style.transform = 'translateX(-50%) translateY(0)'
  })

  document.getElementById('pwa-reload-btn').addEventListener('click', () => {
    const btn = document.getElementById('pwa-reload-btn')
    if (btn) {
      btn.textContent = 'Updating...'
      btn.disabled = true
    }
    // Activates the waiting service worker, then the page reloads.
    onReload()
  })
}

function removeBanner(id) {
  const el = document.getElementById(id)
  if (el) {
    el.style.opacity = '0'
    el.style.transform = id.includes('toast')
      ? 'translateX(-50%) translateY(-20px)'
      : 'translateX(-50%) translateY(20px)'
    setTimeout(() => el.remove(), 350)
  }
}

export const initPwaPrompts = {
  listenForInstallPrompt,
  showUpdateToast,
}
