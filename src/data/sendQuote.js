import { site, whatsappLink } from './site.js'

/** The request as plain text, for the email fallback and the copy button. */
export const quoteText = (q) =>
  [
    `Project: ${q.type}`,
    ...(q.features ? [`Features: ${q.features}`] : []),
    `Name: ${q.name}`,
    ...(q.company ? [`Company: ${q.company}`] : []),
    ...(q.email ? [`Email: ${q.email}`] : []),
    ...(q.phone ? [`Phone: ${q.phone}`] : []),
    '',
    q.details,
  ].join('\n')

/**
 * Returns 'whatsapp' or 'email' (that app was opened with the request typed in)
 * or 'sent'. Throws if the server refuses.
 */
export async function sendQuote(quote, by) {
  if (by === 'whatsapp') {
    window.open(whatsappLink(`Hi 1000X, I’d like a quote.\n\n${quoteText(quote)}`), '_blank', 'noopener')
    return 'whatsapp'
  }
  if (!site.quoteEndpoint) {
    const subject = encodeURIComponent(`Quote request from ${quote.name}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(quoteText(quote))}`
    return 'email'
  }
  const res = await fetch(site.quoteEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(quote),
  })
  if (!res.ok) throw new Error(`Quote request failed: ${res.status}`)
  return 'sent'
}
