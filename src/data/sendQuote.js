import { site } from './site.js'

/** The request as plain text, for the email fallback and the copy button. */
export const quoteText = (q) =>
  [
    `Project: ${q.type}`,
    `Name: ${q.name}`,
    ...(q.company ? [`Company: ${q.company}`] : []),
    `Email: ${q.email}`,
    ...(q.phone ? [`Phone: ${q.phone}`] : []),
    '',
    q.details,
  ].join('\n')

/** Returns 'sent' or 'email' (email app opened). Throws if the server refuses. */
export async function sendQuote(quote) {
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
