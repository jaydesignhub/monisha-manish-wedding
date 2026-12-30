import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Calendar,
  CalendarPlus,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Heart,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Music,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { FONT_PRESETS, resolveInvitationCopy } from '../data/templates'
import { ambientEngine } from '../utils/audioEngine'
import { getMediaBlob } from '../utils/mediaStore'
import {
  buildGoogleMapsUrl,
  buildVenueAddressLines,
  buildWhatsAppRsvpMessage,
  buildWhatsAppUrl,
  downloadCalendarIcs,
  formatReadableDate,
  formatShortWeekday,
  getCountdownTargetMs,
  getCoupleHeadlineNames,
  getYouTubeEmbedUrl,
  sanitizeDigits,
} from '../utils/helpers'
import {
  CornerFiligree,
  GaneshaEmblem,
  LotusDivider,
  MandalaWatermark,
  RoyalCoupleMonogram,
} from './RoyalOrnaments'
import { FloatingPetals } from './FloatingPetals'
import { GalleryLightbox } from './GalleryLightbox'
import { ShareSection } from './ShareSection'

export function WeddingInvitation({ client, previewMode = false, onToast }) {
  const [welcomeOpen, setWelcomeOpen] = useState(!previewMode)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [galleryTab, setGalleryTab] = useState('photos')
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [uploadedAudioUrl, setUploadedAudioUrl] = useState('')
  const [videoBlobUrls, setVideoBlobUrls] = useState({})
  const audioRef = useRef(null)

  // Countdown state
  const [nowMs, setNowMs] = useState(Date.now())

  // RSVP form state
  const [guestName, setGuestName] = useState('')
  const [mobile, setMobile] = useState('')
  const [guests, setGuests] = useState('2')
  const [attending, setAttending] = useState('yes')
  const [rsvpMessage, setRsvpMessage] = useState('')
  const [preparedPreview, setPreparedPreview] = useState('')

  const copy = useMemo(() => resolveInvitationCopy(client), [client])
  const headlineNames = useMemo(() => getCoupleHeadlineNames(client), [client])
  const coupleTitle = `${headlineNames.first} & ${headlineNames.second}`
  const displayDate =
    client.weddingDate?.displayDate || formatReadableDate(client.weddingDate?.date) || ''
  const weekday = formatShortWeekday(client.weddingDate?.date)
  const addressLines = useMemo(() => buildVenueAddressLines(client.venue), [client.venue])
  const mapsUrl = useMemo(() => buildGoogleMapsUrl(client.venue), [client.venue])

  // Apply client-specific theme colors & font pairing
  const themeStyle = useMemo(() => {
    const c = client.theme?.colors || {}
    const fp =
      FONT_PRESETS.find((f) => f.id === client.theme?.fontPresetId) || FONT_PRESETS[0]
    return {
      '--royal-primary': c.primary || '#4A0E1B',
      '--royal-deep': c.primaryDeep || '#2D0710',
      '--royal-maroon': c.maroon || '#6B1426',
      '--royal-gold': c.gold || '#C9A24B',
      '--royal-champagne': c.champagne || '#E6CE8A',
      '--royal-ivory': c.ivory || '#FCF7EE',
      '--royal-ivory-soft': c.ivorySoft || '#F6EDE0',
      '--royal-blush': c.blush || '#F3DADF',
      '--royal-ink': c.ink || '#2A181B',
      '--royal-ink-muted': c.inkMuted || '#63494E',
      '--font-display': fp.displayFont,
      '--font-heading': fp.headingFont,
      '--font-script': fp.scriptFont,
      '--font-body': fp.bodyFont,
    }
  }, [client.theme])

  // Dynamic SEO updates
  useEffect(() => {
    if (previewMode) return
    document.title = client.seo?.title || `${coupleTitle} — Wedding Invitation`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc && client.seo?.description) {
      metaDesc.setAttribute('content', client.seo.description)
    }
  }, [client.seo, coupleTitle, previewMode])

  // Live countdown ticker
  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Load optional IndexedDB audio file
  useEffect(() => {
    let active = true
    let objectUrl = ''
    if (client.music?.mode === 'uploaded' && client.music?.uploadedMediaKey) {
      getMediaBlob(client.music.uploadedMediaKey)
        .then((blob) => {
          if (active && blob) {
            objectUrl = URL.createObjectURL(blob)
            setUploadedAudioUrl(objectUrl)
          }
        })
        .catch(() => {})
    } else {
      setUploadedAudioUrl('')
    }
    return () => {
      active = false
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [client.music?.mode, client.music?.uploadedMediaKey])

  // Load optional IndexedDB uploaded video blobs
  useEffect(() => {
    let active = true
    const created = []
    const localVideos = (client.gallery?.videos || []).filter((v) => v.mediaKey)
    if (localVideos.length === 0) {
      setVideoBlobUrls({})
      return
    }
    Promise.all(
      localVideos.map(async (v) => {
        try {
          const blob = await getMediaBlob(v.mediaKey)
          if (blob) {
            const url = URL.createObjectURL(blob)
            created.push(url)
            return [v.id, url]
          }
        } catch {
          return null
        }
        return null
      })
    ).then((entries) => {
      if (!active) return
      const map = {}
      entries.filter(Boolean).forEach(([id, url]) => {
        map[id] = url
      })
      setVideoBlobUrls(map)
    })
    return () => {
      active = false
      created.forEach((u) => URL.revokeObjectURL(u))
    }
  }, [client.gallery?.videos])

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      ambientEngine.stop()
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [])

  const activeAudioSrc =
    client.music?.mode === 'uploaded'
      ? uploadedAudioUrl
      : client.music?.mode === 'url'
        ? client.music?.customUrl
        : ''

  const startMusic = async () => {
    if (!client.music?.enabled) return
    const vol = Number(client.music?.volume ?? 0.35)
    if (activeAudioSrc && audioRef.current) {
      ambientEngine.stop()
      audioRef.current.volume = Math.max(0, Math.min(1, vol))
      try {
        await audioRef.current.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    } else {
      ambientEngine.start(vol)
      setIsPlaying(true)
    }
  }

  const stopMusic = () => {
    ambientEngine.stop()
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setIsPlaying(false)
  }

  const toggleMusic = () => {
    if (isPlaying) {
      stopMusic()
    } else {
      startMusic()
    }
  }

  const handleEnterInvitation = () => {
    setWelcomeOpen(false)
    if (client.music?.enabled && !isPlaying) {
      startMusic()
    }
  }

  // Countdown calculation
  const targetMs = getCountdownTargetMs(client.weddingDate)
  const diffMs = targetMs ? Math.max(0, targetMs - nowMs) : null
  const isWeddingArrived = targetMs !== null && nowMs >= targetMs
  const cdDays = diffMs !== null ? Math.floor(diffMs / 86400000) : 0
  const cdHours = diffMs !== null ? Math.floor((diffMs % 86400000) / 3600000) : 0
  const cdMins = diffMs !== null ? Math.floor((diffMs % 3600000) / 60000) : 0
  const cdSecs = diffMs !== null ? Math.floor((diffMs % 60000) / 1000) : 0

  // Confirmed functions ONLY on the published invitation
  const confirmedFunctions = (client.functions || []).filter((fn) => fn.confirmed)
  const photos = client.gallery?.photos || []
  const videos = client.gallery?.videos || []

  // Perspective-aware couple card ordering
  const isBrideHost = client.perspective === 'bride'
  const primaryFamilyCard = isBrideHost
    ? {
        label: copy.perspective.familyRoleLabel,
        names: client.families?.brideParents,
        note: client.families?.brideFamilyNote,
        photo: client.families?.brideFamilyPhoto,
      }
    : {
        label: copy.perspective.familyRoleLabel,
        names: client.families?.groomParents,
        note: client.families?.groomFamilyNote,
        photo: client.families?.groomFamilyPhoto,
      }
  const partnerFamilyCard = isBrideHost
    ? {
        label: copy.perspective.partnerFamilyLabel,
        names: client.families?.groomParents,
        note: client.families?.groomFamilyNote,
        photo: client.families?.groomFamilyPhoto,
      }
    : {
        label: copy.perspective.partnerFamilyLabel,
        names: client.families?.brideParents,
        note: client.families?.brideFamilyNote,
        photo: client.families?.brideFamilyPhoto,
      }

  const groomCard = {
    role: client.groom?.roleTitle || 'The Groom',
    name: client.groom?.name || 'Groom',
    relation:
      client.groom?.relationLine ||
      (client.families?.groomParents ? `Son of ${client.families.groomParents}` : ''),
    bio: client.groom?.bio,
    city: client.groom?.city,
    photo: client.groom?.photo,
    type: 'groom',
  }

  const brideCard = {
    role: client.bride?.roleTitle || 'The Bride',
    name: client.bride?.name || 'Bride',
    relation:
      client.bride?.relationLine ||
      (client.families?.brideParents ? `Daughter of ${client.families.brideParents}` : ''),
    bio: client.bride?.bio,
    city: client.bride?.city,
    photo: client.bride?.photo,
    type: 'bride',
  }

  const orderedProfiles = isBrideHost ? [brideCard, groomCard] : [groomCard, brideCard]

  const handleRsvpSubmit = (e) => {
    e.preventDefault()
    if (!guestName.trim()) {
      onToast('Please enter your name before confirming.')
      return
    }
    const msg = buildWhatsAppRsvpMessage({
      client,
      guestName,
      mobile,
      guests,
      attending,
      message: rsvpMessage,
    })
    setPreparedPreview(msg)
    const waDigits = sanitizeDigits(client.rsvp?.whatsappDigits || client.rsvp?.whatsappNumber)
    const url = buildWhatsAppUrl(waDigits, msg)
    window.open(url, '_blank', 'noopener,noreferrer')
    onToast('WhatsApp opened with your prepared RSVP message. Please tap Send in WhatsApp.')
  }

  const handleCopyAddress = async () => {
    const full = [client.venue?.name, client.venue?.subtitle, ...addressLines]
      .filter(Boolean)
      .join(', ')
    try {
      await navigator.clipboard.writeText(full)
      onToast('Venue address copied to clipboard.')
    } catch {
      onToast('Could not copy address automatically.')
    }
  }

  const navItems = [
    { href: '#invitation', label: 'Invitation' },
    { href: '#couple', label: 'Couple' },
    { href: '#countdown', label: 'Countdown' },
    ...(confirmedFunctions.length > 0 ? [{ href: '#events', label: 'Events' }] : []),
    { href: '#venue', label: 'Venue' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#rsvp', label: 'RSVP' },
  ]

  const goldColor = client.theme?.colors?.gold || '#C9A24B'
  const champagneColor = client.theme?.colors?.champagne || '#E6CE8A'

  return (
    <div className="wedding-shell" style={themeStyle}>
      {/* Hidden custom audio element when using MP3 URL or uploaded audio */}
      {activeAudioSrc && <audio ref={audioRef} src={activeAudioSrc} loop preload="none" />}

      {/* Subtle floating petals */}
      <FloatingPetals enabled={!previewMode && client.theme?.showPetals !== false && !welcomeOpen} count={14} />

      {/* Preview Mode Indicator (only inside Admin Preview iframe) */}
      {previewMode && (
        <div className="preview-banner">
          Live Preview — <strong>{client.projectName}</strong> ({copy.perspective.label})
        </div>
      )}

      {/* ========== SECTION 1: WELCOME SCREEN ========== */}
      {!previewMode && (
        <div
          className={`welcome-overlay ${welcomeOpen ? '' : 'welcome-overlay--closing'}`}
          aria-hidden={!welcomeOpen}
        >
          <div className="welcome-card">
            <CornerFiligree className="corner-ornament corner-ornament--bl" color={champagneColor} />
            <CornerFiligree className="corner-ornament corner-ornament--br" color={champagneColor} />

            <div className="welcome-ganesha-wrap">
              <div className="welcome-ganesha-halo" />
              <GaneshaEmblem size={156} />
            </div>

            <p className="welcome-mantra">{copy.mantra}</p>
            <p className="welcome-blessings">
              With the Divine Blessings of {client.general?.blessings || 'our Elders'}
            </p>

            <p className="welcome-couple">
              {headlineNames.first}
              <span className="welcome-couple-amp">&amp;</span>
              {headlineNames.second}
            </p>

            {displayDate && <div className="welcome-date-pill">{displayDate}</div>}

            <div>
              <button
                type="button"
                className="royal-btn"
                onClick={handleEnterInvitation}
                id="btn-enter-invitation"
              >
                <Sparkles size={16} />
                {client.general?.welcomeButtonText || 'Enter Wedding Invitation'}
              </button>
            </div>

            {client.music?.enabled && (
              <p className="welcome-music-note">
                <Music size={13} /> Includes gentle background music (mutable anytime)
              </p>
            )}
          </div>
        </div>
      )}

      {/* ========== TOP STICKY NAVIGATION ========== */}
      <header className="invite-nav no-print">
        <div className="invite-nav-inner">
          <a href="#top" className="invite-brand">
            {client.general?.logoImage ? (
              <img src={client.general.logoImage} alt="" className="invite-brand-logo" />
            ) : null}
            <span>{client.general?.logoText || `${headlineNames.first[0]} & ${headlineNames.second[0]}`}</span>
          </a>

          <nav className="invite-nav-links" aria-label="Invitation sections">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="invite-nav-actions">
            {client.music?.enabled && (
              <button
                type="button"
                className="nav-icon-btn"
                onClick={toggleMusic}
                aria-label={isPlaying ? 'Mute music' : 'Play music'}
                title={isPlaying ? 'Mute music' : 'Play music'}
              >
                {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
              </button>
            )}
            <a href="#rsvp" className="nav-icon-btn">
              RSVP
            </a>
            <button
              type="button"
              className="nav-icon-btn nav-menu-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="nav-mobile-menu" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Floating Mute/Unmute Music Pill */}
      {!previewMode && client.music?.enabled && !welcomeOpen && (
        <button
          type="button"
          className={`music-fab ${isPlaying ? 'music-fab--playing' : ''}`}
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
          id="btn-music-toggle"
        >
          <span className="music-wave-dot" />
          {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
          <span>{isPlaying ? 'Music On' : 'Music Off'}</span>
        </button>
      )}

      {/* ========== SECTION 2: HERO SECTION ========== */}
      <section id="top" className="hero-section bg-royal-dark">
        {client.venue?.image && (
          <img
            src={client.venue.image}
            alt=""
            className="hero-bg-photo"
            aria-hidden="true"
          />
        )}
        {client.theme?.showWatermark !== false && (
          <MandalaWatermark className="section-watermark" color={champagneColor} />
        )}
        <CornerFiligree className="corner-ornament corner-ornament--tl" color={champagneColor} />
        <CornerFiligree className="corner-ornament corner-ornament--tr" color={champagneColor} />

        <div className="hero-arch-card">
          <div className="hero-arch-crest">
            <GaneshaEmblem size={78} />
          </div>
          <p className="hero-mantra">{copy.mantra}</p>
          <p className="hero-blessings-line">
            With the Divine Blessings of {client.general?.blessings || 'our Elders'}
          </p>

          <LotusDivider dark />

          <h1 className="hero-couple-title">
            {headlineNames.first}
            <span className="hero-couple-amp">&amp;</span>
            {headlineNames.second}
          </h1>

          <LotusDivider dark />

          <p className="hero-save-label">{client.general?.saveTheDateLabel || 'Save The Date'}</p>
          {displayDate && <p className="hero-date-value">{displayDate}</p>}
          {client.general?.weddingCityLabel && (
            <p className="hero-city">{client.general.weddingCityLabel}</p>
          )}

          <div className="hero-cta-row no-print">
            <a href="#invitation" className="royal-btn">
              Read Invitation
            </a>
            <a href="#rsvp" className="royal-btn royal-btn--outline">
              Confirm Presence
            </a>
          </div>

          <a href="#invitation" className="hero-scroll-cue no-print" aria-label="Scroll to invitation">
            <span>Scroll</span>
            <ChevronDown size={16} />
          </a>
        </div>
      </section>

      {/* ========== SECTION 3: WEDDING INVITATION ========== */}
      <section id="invitation" className="inv-section bg-royal-ivory">
        {client.theme?.showWatermark !== false && (
          <MandalaWatermark className="section-watermark" color={goldColor} />
        )}
        <div className="inv-container inv-container--narrow">
          <div className="invitation-frame">
            <CornerFiligree className="corner-ornament corner-ornament--tl" color={goldColor} />
            <CornerFiligree className="corner-ornament corner-ornament--tr" color={goldColor} />

            <span className="invitation-badge">{copy.perspective.badge}</span>
            <p className="inv-eyebrow">{copy.headline}</p>
            <h2 className="inv-heading">{copy.salutation}</h2>
            <LotusDivider />

            <p className="invitation-body">{copy.body}</p>
            {copy.subNote && <p className="invitation-subnote">{copy.subNote}</p>}

            <div className="family-banner-grid">
              <div className="family-mini-card family-mini-card--host">
                <p className="family-mini-label">{primaryFamilyCard.label}</p>
                <p className="family-mini-names">{primaryFamilyCard.names}</p>
              </div>
              <div className="family-mini-card">
                <p className="family-mini-label">{partnerFamilyCard.label}</p>
                <p className="family-mini-names">{partnerFamilyCard.names}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SECTION 4: BRIDE & GROOM + FAMILY INTRODUCTION ========== */}
      <section id="couple" className="inv-section bg-royal-soft">
        <div className="inv-container">
          <p className="inv-eyebrow">Two Hearts, Two Families</p>
          <h2 className="inv-heading">Bride &amp; Groom</h2>
          <LotusDivider />
          <p className="inv-subheading">{copy.perspective.hostIntro}</p>

          <div className="couple-grid">
            {orderedProfiles.map((person) => (
              <article key={person.type} className="profile-card">
                <div className="profile-avatar-frame">
                  <div className="profile-avatar-inner">
                    {person.photo ? (
                      <img src={person.photo} alt={person.name} />
                    ) : (
                      <RoyalCoupleMonogram type={person.type} initials={person.name} />
                    )}
                  </div>
                </div>
                <p className="profile-role">{person.role}</p>
                <h3 className="profile-name">{person.name}</h3>
                {person.relation && <p className="profile-relation">{person.relation}</p>}
                {person.bio && <p className="profile-bio">{person.bio}</p>}
                {person.city && (
                  <p
                    style={{
                      marginTop: '0.65rem',
                      fontSize: '0.88rem',
                      color: 'var(--royal-gold)',
                      fontFamily: 'var(--font-ui)',
                    }}
                  >
                    {person.city}
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="couple-grid" style={{ marginTop: '1.6rem' }}>
            <article className="profile-card">
              {primaryFamilyCard.photo && (
                <img
                  src={primaryFamilyCard.photo}
                  alt={primaryFamilyCard.label}
                  className="profile-family-photo"
                />
              )}
              <p className="profile-role">{primaryFamilyCard.label}</p>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.25rem',
                  color: 'var(--royal-primary)',
                  margin: '0.2rem 0 0',
                  lineHeight: 1.4,
                }}
              >
                {primaryFamilyCard.names}
              </h3>
              {primaryFamilyCard.note && <p className="profile-bio">{primaryFamilyCard.note}</p>}
            </article>

            <article className="profile-card">
              {partnerFamilyCard.photo && (
                <img
                  src={partnerFamilyCard.photo}
                  alt={partnerFamilyCard.label}
                  className="profile-family-photo"
                />
              )}
              <p className="profile-role">{partnerFamilyCard.label}</p>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.25rem',
                  color: 'var(--royal-primary)',
                  margin: '0.2rem 0 0',
                  lineHeight: 1.4,
                }}
              >
                {partnerFamilyCard.names}
              </h3>
              {partnerFamilyCard.note && <p className="profile-bio">{partnerFamilyCard.note}</p>}
            </article>
          </div>
        </div>
      </section>

      {/* ========== SECTION 5: WEDDING COUNTDOWN ========== */}
      <section id="countdown" className="inv-section bg-royal-dark">
        <MandalaWatermark className="section-watermark" color={champagneColor} />
        <div className="inv-container">
          <p className="inv-eyebrow">{weekday ? `${weekday} · ` : ''}{displayDate || 'Save The Date'}</p>
          <h2 className="inv-heading">
            {client.weddingDate?.countdownHeading || 'Counting Down To Our Celebration'}
          </h2>
          <LotusDivider dark />
          {client.weddingDate?.countdownSubtext && (
            <p className="inv-subheading">{client.weddingDate.countdownSubtext}</p>
          )}

          {targetMs ? (
            isWeddingArrived ? (
              <div className="countdown-meta" style={{ fontSize: '1.35rem', marginTop: '2rem' }}>
                <Heart size={20} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} />
                The Wedding Celebration Has Arrived!
              </div>
            ) : (
              <div className="countdown-grid" aria-live="off">
                <div className="countdown-box">
                  <span className="countdown-num" id="cd-days">{cdDays}</span>
                  <span className="countdown-label">Days</span>
                </div>
                <div className="countdown-box">
                  <span className="countdown-num" id="cd-hours">{String(cdHours).padStart(2, '0')}</span>
                  <span className="countdown-label">Hours</span>
                </div>
                <div className="countdown-box">
                  <span className="countdown-num" id="cd-minutes">{String(cdMins).padStart(2, '0')}</span>
                  <span className="countdown-label">Minutes</span>
                </div>
                <div className="countdown-box">
                  <span className="countdown-num" id="cd-seconds">{String(cdSecs).padStart(2, '0')}</span>
                  <span className="countdown-label">Seconds</span>
                </div>
              </div>
            )
          ) : (
            <p className="countdown-meta">Wedding date to be announced soon.</p>
          )}

          {client.weddingDate?.date && (
            <div style={{ marginTop: '2rem' }} className="no-print">
              <button
                type="button"
                className="royal-btn royal-btn--outline"
                onClick={() => {
                  downloadCalendarIcs({
                    title: `${coupleTitle} Wedding Ceremony`,
                    date: client.weddingDate.date,
                    time: client.weddingDate.time,
                    location: [client.venue?.name, ...addressLines].filter(Boolean).join(', '),
                    description: `Wedding celebration of ${coupleTitle}. RSVP: ${client.rsvp?.whatsappNumber || ''}`,
                  })
                  onToast('Calendar reminder (.ics) downloaded.')
                }}
              >
                <CalendarPlus size={16} /> Save Date To Calendar
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========== SECTION 6: WEDDING FUNCTIONS ========== */}
      <section id="events" className="inv-section bg-royal-ivory">
        <div className="inv-container">
          <p className="inv-eyebrow">Auspicious Ceremonies</p>
          <h2 className="inv-heading">Wedding Functions</h2>
          <LotusDivider />

          {confirmedFunctions.length > 0 ? (
            <>
              <p className="inv-subheading">
                Confirmed wedding celebrations are listed below. Additional timings and ceremonies will appear here once finalized by the family.
              </p>
              <div className="functions-grid">
                {confirmedFunctions.map((fn) => (
                  <article key={fn.id} className="function-card">
                    {fn.tag && <p className="function-tag">{fn.tag}</p>}
                    <h3 className="function-title">{fn.name}</h3>
                    <div className="function-details">
                      {fn.date && (
                        <div className="function-detail-row">
                          <Calendar size={15} color={goldColor} />
                          <span>{formatReadableDate(fn.date)}</span>
                        </div>
                      )}
                      {fn.time && (
                        <div className="function-detail-row">
                          <Clock size={15} color={goldColor} />
                          <span>{fn.time}</span>
                        </div>
                      )}
                      {fn.venue && (
                        <div className="function-detail-row">
                          <MapPin size={15} color={goldColor} />
                          <span>{fn.venue}</span>
                        </div>
                      )}
                    </div>
                    {fn.description && <p className="function-desc">{fn.description}</p>}
                    {fn.dressCode && (
                      <p
                        style={{
                          fontFamily: 'var(--font-ui)',
                          fontSize: '0.78rem',
                          color: 'var(--royal-primary)',
                          margin: '0 0 1.1rem',
                        }}
                      >
                        <strong>Attire:</strong> {fn.dressCode}
                      </p>
                    )}
                    {fn.date && (
                      <button
                        type="button"
                        className="royal-btn royal-btn--outline-dark no-print"
                        style={{ minHeight: '40px', padding: '0.5rem 1.25rem', fontSize: '0.7rem' }}
                        onClick={() => {
                          downloadCalendarIcs({
                            title: `${fn.name} — ${coupleTitle}`,
                            date: fn.date,
                            time: fn.time,
                            location: fn.venue || client.venue?.name || '',
                            description: fn.description || '',
                          })
                          onToast(`Saved "${fn.name}" to your calendar.`)
                        }}
                      >
                        <CalendarPlus size={14} /> Add To Calendar
                      </button>
                    )}
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state-box">
              <p style={{ margin: 0 }}>
                Detailed ceremony schedule will be shared shortly. Please save{' '}
                <strong>{displayDate || 'the wedding date'}</strong>.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ========== SECTION 7: WEDDING VENUE ========== */}
      <section id="venue" className="inv-section bg-royal-soft">
        <div className="inv-container">
          <p className="inv-eyebrow">Venue &amp; Directions</p>
          <h2 className="inv-heading">Wedding Venue</h2>
          <LotusDivider />

          <div className="venue-card">
            <div className="venue-media">
              {client.venue?.image ? (
                <img src={client.venue.image} alt={client.venue?.name || 'Wedding venue'} />
              ) : (
                <div
                  style={{
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: champagneColor,
                  }}
                >
                  <MapPin size={48} />
                </div>
              )}
            </div>

            <div className="venue-info">
              <p className="inv-eyebrow" style={{ marginBottom: '0.2rem' }}>
                Celebrating At
              </p>
              <h3 className="venue-name">{client.venue?.name}</h3>
              {client.venue?.subtitle && <p className="venue-subtitle">{client.venue.subtitle}</p>}

              <address className="venue-address" style={{ fontStyle: 'normal' }}>
                {addressLines.map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < addressLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </address>

              {client.venue?.notes && (
                <p style={{ margin: '0 0 1.4rem', fontStyle: 'italic', color: 'var(--royal-ink-muted)' }}>
                  {client.venue.notes}
                </p>
              )}

              <div className="venue-actions no-print">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="royal-btn"
                  id="btn-google-maps"
                >
                  <MapPin size={16} /> Google Maps Directions <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  className="royal-btn royal-btn--outline-dark"
                  onClick={handleCopyAddress}
                >
                  <Copy size={15} /> Copy Address
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SECTION 8: PHOTO & VIDEO GALLERY ========== */}
      <section id="gallery" className="inv-section bg-royal-ivory gallery-section">
        <div className="inv-container">
          <p className="inv-eyebrow">Cherished Moments</p>
          <h2 className="inv-heading">Photo &amp; Video Gallery</h2>
          <LotusDivider />

          <div className="gallery-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={galleryTab === 'photos'}
              className={`gallery-tab ${galleryTab === 'photos' ? 'gallery-tab--active' : ''}`}
              onClick={() => setGalleryTab('photos')}
            >
              Photos ({photos.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={galleryTab === 'videos'}
              className={`gallery-tab ${galleryTab === 'videos' ? 'gallery-tab--active' : ''}`}
              onClick={() => setGalleryTab('videos')}
            >
              Videos ({videos.length})
            </button>
          </div>

          {galleryTab === 'photos' ? (
            photos.length > 0 ? (
              <div className="gallery-grid">
                {photos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    className="gallery-item"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`View photo: ${photo.title || `Photo ${idx + 1}`}`}
                  >
                    <img src={photo.src} alt={photo.title || `Wedding photo ${idx + 1}`} loading="lazy" />
                    {(photo.title || photo.caption) && (
                      <div className="gallery-item-overlay">
                        {photo.title && <p className="gallery-item-title">{photo.title}</p>}
                        {photo.caption && <p className="gallery-item-cap">{photo.caption}</p>}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="empty-state-box">
                <p style={{ margin: 0 }}>
                  Wedding photographs will be unveiled here soon. Upload photos anytime from the Admin Dashboard.
                </p>
              </div>
            )
          ) : videos.length > 0 ? (
            <div className="video-grid">
              {videos.map((video) => {
                const yt = getYouTubeEmbedUrl(video.url)
                const src = videoBlobUrls[video.id] || video.url
                return (
                  <div key={video.id} className="video-card">
                    {yt ? (
                      <iframe
                        className="video-frame"
                        src={yt}
                        title={video.title || 'Wedding video'}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : src ? (
                      <video className="video-frame" src={src} controls preload="metadata" />
                    ) : (
                      <div
                        className="video-frame"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: champagneColor,
                          gap: '0.5rem',
                        }}
                      >
                        <Play size={24} /> Video unavailable
                      </div>
                    )}
                    <div className="video-card-meta">
                      <p
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '0.9rem',
                          color: 'var(--royal-primary)',
                          margin: 0,
                        }}
                      >
                        {video.title || 'Wedding Film'}
                      </p>
                      {video.category && (
                        <p
                          style={{
                            fontFamily: 'var(--font-ui)',
                            fontSize: '0.75rem',
                            color: 'var(--royal-ink-muted)',
                            margin: '0.2rem 0 0',
                          }}
                        >
                          {video.category}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="empty-state-box">
              <p style={{ margin: 0 }}>
                Invitation videos and pre-wedding films can be uploaded or linked via YouTube in the Admin Dashboard.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ========== SECTION 9: RSVP ========== */}
      <section id="rsvp" className="inv-section bg-royal-soft rsvp-section">
        <div className="inv-container">
          <p className="inv-eyebrow">Kindly Respond</p>
          <h2 className="inv-heading">{client.rsvp?.heading || 'RSVP & Warm Wishes'}</h2>
          <LotusDivider />
          <p className="inv-subheading">
            {client.rsvp?.subtitle || copy.perspective.rsvpGreeting}
          </p>

          {client.rsvp?.whatsappNumber && (
            <a
              href={buildWhatsAppUrl(client.rsvp.whatsappDigits || client.rsvp.whatsappNumber, '')}
              target="_blank"
              rel="noopener noreferrer"
              className="rsvp-whatsapp-chip"
            >
              <MessageCircle size={16} /> Official WhatsApp: {client.rsvp.whatsappNumber}
            </a>
          )}

          <form className="rsvp-card" onSubmit={handleRsvpSubmit} id="rsvp-form">
            <div className="field-group">
              <label className="field-label" htmlFor="rsvp-guest-name">
                Guest Name *
              </label>
              <input
                id="rsvp-guest-name"
                className="field-input"
                type="text"
                required
                placeholder="Enter your full name / family name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
              />
            </div>

            <div className="field-row-2">
              <div className="field-group">
                <label className="field-label" htmlFor="rsvp-mobile">
                  Mobile Number (Optional)
                </label>
                <input
                  id="rsvp-mobile"
                  className="field-input"
                  type="tel"
                  placeholder="+91 98XXX XXXXX"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="rsvp-guests">
                  Number of Guests
                </label>
                <select
                  id="rsvp-guests"
                  className="field-select"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  disabled={attending === 'no'}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={String(num)}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                  <option value="10+">10+ Guests</option>
                </select>
              </div>
            </div>

            <div className="field-group">
              <span className="field-label">Attending</span>
              <div className="attend-toggle-row">
                <button
                  type="button"
                  id="rsvp-yes"
                  className={`attend-option ${attending === 'yes' ? 'attend-option--active' : ''}`}
                  onClick={() => setAttending('yes')}
                >
                  <Check size={16} /> Yes, Attending
                </button>
                <button
                  type="button"
                  id="rsvp-no"
                  className={`attend-option ${attending === 'no' ? 'attend-option--active' : ''}`}
                  onClick={() => setAttending('no')}
                >
                  <Heart size={16} /> Unable to Attend
                </button>
              </div>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="rsvp-message">
                Personal Message / Blessings
              </label>
              <textarea
                id="rsvp-message"
                className="field-textarea"
                rows={3}
                placeholder="Write a warm wish for the couple and family..."
                value={rsvpMessage}
                onChange={(e) => setRsvpMessage(e.target.value)}
              />
            </div>

            <button type="submit" className="royal-btn" style={{ width: '100%' }} id="btn-confirm-rsvp">
              <MessageCircle size={18} />
              {client.rsvp?.buttonLabel || 'CONFIRM YOUR PRESENCE'}
            </button>

            <p className="rsvp-note">
              Clicking above prepares your RSVP message and opens WhatsApp. Please tap <strong>Send</strong> inside WhatsApp to complete your response.
            </p>

            {preparedPreview && (
              <div
                style={{
                  marginTop: '1rem',
                  padding: '0.85rem 1rem',
                  borderRadius: '10px',
                  background: 'rgba(201, 162, 75, 0.1)',
                  border: '1px solid rgba(201, 162, 75, 0.4)',
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.8rem',
                  whiteSpace: 'pre-wrap',
                }}
              >
                <strong style={{ color: 'var(--royal-primary)' }}>Prepared WhatsApp Message:</strong>
                {'\n'}
                {preparedPreview}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* ========== SECTION 10: SHARE INVITATION ========== */}
      <ShareSection
        client={client}
        coupleTitle={coupleTitle}
        displayDate={displayDate}
        onToast={onToast}
      />

      {/* ========== SECTION 11: FINAL THANK YOU ========== */}
      <section className="inv-section bg-royal-dark">
        <MandalaWatermark className="section-watermark" color={champagneColor} />
        <CornerFiligree className="corner-ornament corner-ornament--bl" color={champagneColor} />
        <CornerFiligree className="corner-ornament corner-ornament--br" color={champagneColor} />
        <div className="inv-container inv-container--narrow">
          <div style={{ width: '74px', margin: '0 auto 0.85rem' }}>
            <GaneshaEmblem size={74} />
          </div>
          <p className="inv-eyebrow">With Warmth &amp; Gratitude</p>
          <h2 className="inv-heading" style={{ maxWidth: '680px', margin: '0 auto' }}>
            {copy.closingLine}
          </h2>
          <LotusDivider dark />
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.82rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'rgba(252,247,238,0.82)',
              margin: '0.8rem 0 0',
            }}
          >
            With Love,
          </p>
          <p className="closing-script">{copy.closingSignature}</p>
          <p className="closing-family">{copy.closingFamilyLine}</p>
          {client.general?.blessings && (
            <p
              style={{
                marginTop: '1.6rem',
                fontStyle: 'italic',
                fontSize: '1rem',
                color: 'rgba(230,206,138,0.82)',
              }}
            >
              Blessings of {client.general.blessings}
            </p>
          )}
        </div>
      </section>

      {!previewMode && (
        <footer className="site-footer-admin no-print">
          <span>
            {coupleTitle} · {displayDate}
          </span>
          <a href="#/admin" id="link-admin-portal">
            <Lock size={12} /> Admin Studio
          </a>
        </footer>
      )}

      <GalleryLightbox
        photos={photos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </div>
  )
}
