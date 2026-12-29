import { source } from '../lib/track.js'
import { site, whatsappLink } from './site.js'

/** The enquiry as plain text, for WhatsApp, email and the copy button. */
export const quoteText = (q) =>
  [
    ['Project', q.type],
    ['Features', q.features],
    ['Budget', q.budget],
    ['Start', q.timeline],
    ['Name', q.name],
    ['Business', q.company],
    ['Phone', q.phone],
    ['Email', q.email],
    ['About', q.details],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n')

/** Posts JSON to the address in site.js. Throws if it isn't accepted. */
export async function post(subject, fields) {
  const res = await fetch(site.quoteEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...(site.quoteKey && { access_key: site.quoteKey }), subject, from_name: '1000X website', ...fields, came_from: source() }),
  })
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
}

/**
 * Returns 'whatsapp' or 'email' (that app was opened with the enquiry typed in)
 * or 'sent'. Throws if the server refuses.
 */
export async function sendQuote(quote, by) {
  if (by === 'whatsapp') {
    window.open(whatsappLink(`Hi 1000X, I’d like to discuss a project.\n\n${quoteText(quote)}`), '_blank', 'noopener')
    return 'whatsapp'
  }
  const subject = `Project enquiry from ${quote.company || quote.name}`
  if (!site.quoteEndpoint) {
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(quoteText(quote))}`
    return 'email'
  }
  await post(subject, quote)
  return 'sent'
}
