import React, { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Copy, Download, FileDown, MessageCircle, Share2 } from 'lucide-react'
import { buildShareInvitationUrl, buildWhatsAppUrl, slugify } from '../utils/helpers'
import { LotusDivider } from './RoyalOrnaments'

export function ShareSection({ client, coupleTitle, displayDate, onToast }) {
  const [qrDataUrl, setQrDataUrl] = useState('')
  const shareUrl = buildShareInvitationUrl(client)

  useEffect(() => {
    let active = true
    QRCode.toDataURL(shareUrl || window.location.href, {
      width: 320,
      margin: 2,
      color: {
        dark: client.theme?.colors?.primaryDeep || '#2D0710',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url)
      })
      .catch(() => {
        if (active) setQrDataUrl('')
      })
    return () => {
      active = false
    }
  }, [shareUrl, client.theme?.colors?.primaryDeep])

  const shareText = `You are warmly invited to the wedding celebration of ${coupleTitle}${
    displayDate ? ` on ${displayDate}` : ''
  }${client.venue?.name ? ` at ${client.venue.name}` : ''}. Open our royal wedding invitation:\n${shareUrl}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      onToast('Invitation link copied to clipboard.')
    } catch {
      onToast('Unable to copy automatically — please copy from the address bar.')
    }
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${coupleTitle} — Wedding Invitation`,
          text: shareText,
          url: shareUrl,
        })
      } catch {
        // user cancelled share sheet
      }
    } else {
      handleCopyLink()
    }
  }

  const handleDownloadQr = () => {
    if (!qrDataUrl) return
    const a = document.createElement('a')
    a.href = qrDataUrl
    a.download = `${slugify(client.slug || coupleTitle)}-qr.png`
    document.body.appendChild(a)
    a.click()
    a.remove()
    onToast('QR code downloaded as PNG.')
  }

  const handleDownloadPdf = () => {
    if (client.seo?.pdfNotice && client.seo.pdfNotice.trim().startsWith('http')) {
      window.open(client.seo.pdfNotice.trim(), '_blank', 'noopener,noreferrer')
      return
    }
    onToast('Opening print dialog — choose "Save as PDF" to download the invitation card.')
    setTimeout(() => window.print(), 250)
  }

  return (
    <section id="share" className="inv-section bg-royal-ivory share-section">
      <div className="inv-container">
        <p className="inv-eyebrow">Spread The Joy</p>
        <h2 className="inv-heading">Share Invitation</h2>
        <LotusDivider />
        <p className="inv-subheading">
          Share this invitation effortlessly with family, relatives, and friends via WhatsApp, link, or QR code.
        </p>

        <div className="share-panel">
          <div className="qr-frame">
            {qrDataUrl ? (
              <img src={qrDataUrl} alt={`QR code for ${coupleTitle} wedding invitation`} />
            ) : (
              <div style={{ padding: '3rem 0', fontSize: '0.85rem' }}>Generating QR…</div>
            )}
            <p className="qr-caption">Scan To Open Invite</p>
          </div>

          <div>
            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.74rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--royal-gold)',
                margin: '0 0 0.45rem',
                fontWeight: 700,
              }}
            >
              Invite Family &amp; Friends
            </p>
            <p style={{ margin: '0 0 0.9rem', fontSize: '1.12rem' }}>
              Tap below to send this royal digital invitation on WhatsApp, save the QR code for printed cards, or download a printable PDF copy.
            </p>

            <div className="share-actions-grid">
              <a
                href={buildWhatsAppUrl('', shareText)}
                target="_blank"
                rel="noopener noreferrer"
                className="royal-btn"
                id="btn-share-whatsapp"
              >
                <MessageCircle size={17} /> WhatsApp Share
              </a>
              <button
                type="button"
                className="royal-btn royal-btn--maroon"
                onClick={handleCopyLink}
                id="btn-copy-link"
              >
                <Copy size={16} /> Copy Link
              </button>
              <button
                type="button"
                className="royal-btn royal-btn--outline-dark"
                onClick={handleDownloadQr}
                id="btn-download-qr"
              >
                <Download size={16} /> Save QR Code
              </button>
              <button
                type="button"
                className="royal-btn royal-btn--outline-dark"
                onClick={handleNativeShare}
                id="btn-native-share"
              >
                <Share2 size={16} /> Share
              </button>
              <button
                type="button"
                className="royal-btn royal-btn--outline-dark"
                onClick={handleDownloadPdf}
                id="btn-download-pdf"
              >
                <FileDown size={16} /> Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
