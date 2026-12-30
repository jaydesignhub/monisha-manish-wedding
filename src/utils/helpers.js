/**
 * Pure helper utilities for WhatsApp RSVP links, Google Maps, calendar exports,
 * date formatting, YouTube embeds, and safe slugs.
 */

export function sanitizeDigits(phone = '') {
  return String(phone).replace(/\D/g, '')
}

export function formatReadableDate(isoDate) {
  if (!isoDate) return ''
  const parts = String(isoDate).split('-').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate
  const [y, m, d] = parts
  const dt = new Date(y, m - 1, d)
  if (Number.isNaN(dt.getTime())) return isoDate
  return dt.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatShortWeekday(isoDate) {
  if (!isoDate) return ''
  const parts = String(isoDate).split('-').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) return ''
  const dt = new Date(parts[0], parts[1] - 1, parts[2])
  if (Number.isNaN(dt.getTime())) return ''
  return dt.toLocaleDateString('en-US', { weekday: 'long' })
}

export function buildVenueAddressLines(venue = {}) {
  return [venue.addressLine1, venue.addressLine2, venue.addressLine3, venue.cityStateCountry]
    .map((line) => String(line || '').trim())
    .filter(Boolean)
}

export function buildGoogleMapsUrl(venue = {}) {
  if (venue.mapsUrl && venue.mapsUrl.trim()) return venue.mapsUrl.trim()
  const query = [venue.name, ...buildVenueAddressLines(venue)].filter(Boolean).join(', ')
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function buildWhatsAppRsvpMessage({
  client,
  guestName,
  mobile,
  guests,
  attending,
  message,
}) {
  const bride = client.bride?.name || 'Bride'
  const groom = client.groom?.name || 'Groom'
  const dateLabel = client.weddingDate?.displayDate || formatReadableDate(client.weddingDate?.date)
  const prefix =
    client.rsvp?.messagePrefix ||
    `Namaste! RSVP for ${bride} & ${groom}’s wedding${dateLabel ? ` on ${dateLabel}` : ''}:`

  const lines = [
    prefix,
    '',
    `Guest Name: ${guestName.trim()}`,
    `Attending: ${attending === 'yes' ? 'Yes, joyfully attending' : 'Unable to attend — sending warm blessings'}`,
  ]
  if (attending === 'yes') {
    lines.push(`Number of Guests: ${guests}`)
  }
  if (mobile && mobile.trim()) {
    lines.push(`Contact Number: ${mobile.trim()}`)
  }
  if (message && message.trim()) {
    lines.push(`Personal Wishes: ${message.trim()}`)
  }
  return lines.join('\n')
}

export function buildWhatsAppUrl(phoneDigits, text) {
  const digits = sanitizeDigits(phoneDigits)
  const encoded = encodeURIComponent(text || '')
  return digits ? `https://wa.me/${digits}?text=${encoded}` : `https://wa.me/?text=${encoded}`
}

export function buildShareInvitationUrl(client) {
  if (typeof window === 'undefined') return ''
  const base = window.location.href.split('#')[0].split('?')[0]
  return `${base}?client=${encodeURIComponent(client.slug || client.id)}`
}

export function downloadCalendarIcs({ title, date, time, location, description }) {
  if (!date) return
  const cleanDate = date.replaceAll('-', '')
  let dtStart = `VALUE=DATE:${cleanDate}`
  let dtEnd = `VALUE=DATE:${cleanDate}`

  if (time && /^\d{2}:\d{2}/.test(time)) {
    const [hh, mm] = time.split(':')
    const startH = String(hh).padStart(2, '0')
    const startM = String(mm).padStart(2, '0')
    const endH = String((Number(hh) + 3) % 24).padStart(2, '0')
    dtStart = `:${cleanDate}T${startH}${startM}00`
    dtEnd = `:${cleanDate}T${endH}${startM}00`
  }

  const esc = (s = '') => String(s).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n')
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Wedding Studio//Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@royal-wedding-studio`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART;${dtStart}`,
    `DTEND;${dtEnd}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(location)}`,
    `DESCRIPTION:${esc(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${slugify(title) || 'wedding-event'}.ics`
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function getYouTubeEmbedUrl(url = '') {
  if (!url) return ''
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  )
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : ''
}

export function getCountdownTargetMs(weddingDate = {}) {
  if (!weddingDate.date) return null
  const [y, m, d] = String(weddingDate.date).split('-').map(Number)
  if (!y || !m || !d) return null
  let hh = 0
  let mm = 0
  if (weddingDate.time && /^\d{2}:\d{2}/.test(weddingDate.time)) {
    const parts = weddingDate.time.split(':').map(Number)
    hh = parts[0] || 0
    mm = parts[1] || 0
  }
  return new Date(y, m - 1, d, hh, mm, 0).getTime()
}

export function getCoupleHeadlineNames(client) {
  const bride = client.bride?.name || 'Bride'
  const groom = client.groom?.name || 'Groom'
  if (client.general?.coupleDisplayOrder === 'groom-first') {
    return { first: groom, second: bride }
  }
  return { first: bride, second: groom }
}
