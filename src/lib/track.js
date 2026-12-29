import { site } from '../data/site.js'

/** One event, sent to Google Analytics. Does nothing until site.ga4 has an ID. */
export function track(name, details = {}) {
  if (site.ga4) window.gtag('event', name, details)
}

// Pages worth counting by name as well as by address.
const views = [
  [/^\/solutions\/([\w-]+)$/, 'service_view', 'service'],
  [/^\/work\/([\w-]+)$/, 'case_study_view', 'project'],
  [/^\/work$/, 'portfolio_view'],
]

let lastPath = null

/** Called by each page once its title is set. Counts a page once per visit to it. */
export function trackPage(title) {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === lastPath) return
  lastPath = path
  track('page_view', { page_title: title, page_location: window.location.origin + path })
  for (const [pattern, name, key] of views) {
    const found = path.match(pattern)
    if (found) track(name, key ? { [key]: found[1] } : {})
  }
}

/** One listener for every link and button, so a click is never counted twice. */
function onClick(e) {
  const link = e.target.closest?.('a')
  if (!link) return
  const { href } = link
  const details = { label: (link.getAttribute('aria-label') ?? link.textContent).trim().slice(0, 80), page: window.location.pathname }
  if (href.startsWith('https://wa.me/')) track('whatsapp_click', details)
  else if (href.startsWith('tel:')) track('phone_click', details)
  else if (href.startsWith('mailto:')) track('email_click', details)
  else if (/^\/(quote|book)(\/|$)/.test(link.pathname) && link.origin === window.location.origin) track('cta_click', details)
}

/** Loads Google Analytics if it's switched on. Page views are sent by trackPage, not by Google's script. */
export function startTracking() {
  rememberSource()
  if (!site.ga4) return
  window.dataLayer = window.dataLayer ?? []
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', site.ga4, { send_page_view: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${site.ga4}`
  document.head.append(script)
  // Heard before the page changes, so the click is counted on the page it happened on.
  document.addEventListener('click', onClick, true)
}

const KEY = 'came-from'

/** Notes the ad or website that brought this visitor, for as long as the tab is open. */
function rememberSource() {
  try {
    if (sessionStorage.getItem(KEY)) return
    const params = new URLSearchParams(window.location.search)
    const campaign = ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => params.get(k)).filter(Boolean).join(' / ')
    const from = document.referrer && new URL(document.referrer).host
    const place = campaign || (from && from !== window.location.host ? from : 'Direct')
    sessionStorage.setItem(KEY, `${place}, first page ${window.location.pathname}`.slice(0, 200))
  } catch {
    // Private windows can refuse storage. The enquiry still works without this.
  }
}

export function source() {
  try {
    return sessionStorage.getItem(KEY) ?? ''
  } catch {
    return ''
  }
}
