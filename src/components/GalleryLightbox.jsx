import React, { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export function GalleryLightbox({ photos, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && photos[activeIndex]

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length)
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate])

  if (!isOpen) return null
  const current = photos[activeIndex]

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.title || 'Photo viewer'}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-btn lightbox-btn--close"
        aria-label="Close image viewer"
        onClick={onClose}
      >
        <X size={22} />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox-btn lightbox-btn--prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation()
              onNavigate((activeIndex - 1 + photos.length) % photos.length)
            }}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type="button"
            className="lightbox-btn lightbox-btn--next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation()
              onNavigate((activeIndex + 1) % photos.length)
            }}
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={current.src} alt={current.title || 'Wedding photograph'} />
        {(current.title || current.caption) && (
          <div className="lightbox-caption">
            {current.title && (
              <p style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', margin: 0 }}>
                {current.title}
              </p>
            )}
            {current.caption && (
              <p style={{ fontSize: '0.92rem', opacity: 0.85, margin: '0.25rem 0 0' }}>
                {current.caption}
              </p>
            )}
            <p style={{ fontSize: '0.75rem', opacity: 0.65, margin: '0.45rem 0 0', fontFamily: 'var(--font-ui)' }}>
              {activeIndex + 1} / {photos.length}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
