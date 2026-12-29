import { post } from './sendQuote.js'
import { site, whatsappLink } from './site.js'

// ---------------------------------------------------------------------------
// The booking calendar. Change these lines and the calendar follows.
// ---------------------------------------------------------------------------

/** Start times offered on a normal day, Indian time. */
const TIMES = ['10:00 am', '12:00 noon', '2:30 pm', '4:30 pm']

/** Days we don't take sessions: 0 is Sunday, 6 is Saturday. */
const CLOSED_WEEKDAYS = [0]

/** Whole days off, written as 'YYYY-MM-DD'. */
const HOLIDAYS = ['2027-01-01', '2027-01-26']

/** Slots already taken. Add one here when you confirm a booking. */
const BOOKED = {
  // '2027-01-05': ['10:00 am', '2:30 pm'],
}

/** How far ahead people can book, in days. */
const DAYS_AHEAD = 45

// ---------------------------------------------------------------------------

const DAY = 86400000
const iso = (ms) => new Date(ms).toISOString().slice(0, 10)
// Midnight of today's date in India, kept as a UTC date so no visitor's clock can shift it.
const today = Date.parse(iso(Date.now() + 330 * 60000))

export const firstDay = iso(today + DAY)
export const lastDay = iso(today + DAYS_AHEAD * DAY)

/** The free times on a day. An empty list means it can't be booked. */
export function freeTimes(date) {
  if (date < firstDay || date > lastDay || HOLIDAYS.includes(date)) return []
  if (CLOSED_WEEKDAYS.includes(new Date(date).getUTCDay())) return []
  return TIMES.filter((t) => !BOOKED[date]?.includes(t))
}

/** The next few days that still have a free time. */
export const nextOpenDays = (count) =>
  Array.from({ length: DAYS_AHEAD }, (_, i) => iso(today + (i + 1) * DAY))
    .filter((d) => freeTimes(d).length)
    .slice(0, count)

export const showDate = (date, options = { weekday: 'long', day: 'numeric', month: 'long' }) =>
  new Date(date).toLocaleDateString('en-IN', { ...options, timeZone: 'UTC' })

/** The weeks of a month ('YYYY-MM'), Monday first, with null for the blanks. Weeks already over are left out. */
export function monthDays(month) {
  const start = new Date(`${month}-01`)
  const blanks = (start.getUTCDay() + 6) % 7
  const count = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate()
  const days = [...Array(blanks).fill(null), ...Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`)]
  const next = days.indexOf(firstDay)
  return next < 0 ? days : days.slice(next - (next % 7))
}

export function addMonth(month, by) {
  const d = new Date(`${month}-01`)
  return iso(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + by, 1)).slice(0, 7)
}

export const businessTypes = [
  'Supermarket or grocery', 'Restaurant, café or bakery', 'Hotel, resort or houseboat', 'Clothing or boutique', 'Jewellery',
  'Furniture or home', 'Hospital or clinic', 'Ayurveda or wellness', 'Real estate or construction', 'Education or coaching',
  'Car care or garage', 'Events or catering', 'Professional services', 'Manufacturing or export', 'Something else',
]
export const goals = ['Get calls and WhatsApp messages', 'Sell products online', 'Take bookings', 'Show our work or menu', 'Look trustworthy to new customers']
export const pageOptions = ['Home', 'About us', 'Services or menu', 'Products', 'Gallery', 'Prices', 'Reviews', 'Blog', 'Contact and map']
export const readyItems = ['Logo', 'Photos', 'Text for the pages', 'Price list or menu', 'Domain name', 'Google Business profile']

/** The booking as plain text. Empty answers are left out. */
export const bookingText = (b) => {
  const part = (title, rows) => {
    const filled = rows.filter(([, v]) => v)
    return filled.length ? [`*${title}*`, ...filled.map(([k, v]) => `${k}: ${v}`), ''] : []
  }
  return [
    ...part('Live build session', [['Template', b.template], ['Day', showDate(b.date)], ['Time', `${b.time} (India)`]]),
    ...part('Business', [['Name', b.business], ['Type', b.type], ['Place', b.place], ['What we do', b.about], ['Website or social page now', b.current]]),
    ...part('Website', [
      ['Should help us', b.goals], ['Concept', b.concept], ['Pages', b.pages], ['Colours and style', b.style], ['Languages', b.languages],
      ['Websites we like', b.links], ['1000X work we like', b.ours], ['Ready to share', b.ready], ['Needed by', b.deadline && showDate(b.deadline)], ['Also', b.notes],
    ]),
    ...part('Contact', [['Name', b.name], ['WhatsApp', b.phone], ['Email', b.email]]),
  ].join('\n').trim()
}

/** Opens WhatsApp or the email app with the booking typed in, or posts it when the site has an endpoint. */
export async function sendBooking(b, by) {
  if (by === 'whatsapp') {
    window.open(whatsappLink(`Hi 1000X, I’d like to book a live build session.\n\n${bookingText(b)}`), '_blank', 'noopener')
    return 'whatsapp'
  }
  if (!site.quoteEndpoint) {
    const subject = encodeURIComponent(`Live build session for ${b.business}, ${showDate(b.date)}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(bookingText(b))}`
    return 'email'
  }
  await post(`Live build session for ${b.business}, ${showDate(b.date)}`, { ...b, details: bookingText(b) })
  return 'sent'
}
