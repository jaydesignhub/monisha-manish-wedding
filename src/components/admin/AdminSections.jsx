import React, { useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react'
import {
  FONT_PRESETS,
  INVITATION_PERSPECTIVES,
  THEME_PRESETS,
  WORDING_PRESETS,
} from '../../data/templates'
import { compressImageFile, saveMediaBlob } from '../../utils/mediaStore'
import { formatReadableDate, sanitizeDigits, slugify } from '../../utils/helpers'
import { updateAdminPassword } from '../../utils/storage'

/**
 * Modular editor panels covering Admin sections 1 through 15.
 */
export function AdminSections({ sectionId, client, onPatch, onToast }) {
  const [newVideoTitle, setNewVideoTitle] = useState('')
  const [newVideoUrl, setNewVideoUrl] = useState('')
  const [newVideoCategory, setNewVideoCategory] = useState('Pre-Wedding Film')
  const [newPass, setNewPass] = useState('')
  const [newPassConfirm, setNewPassConfirm] = useState('')

  const handleImageUpload = async (file, onDone, opts) => {
    if (!file) return
    try {
      const dataUrl = await compressImageFile(file, opts)
      onDone(dataUrl)
      onToast('Image uploaded and optimized for mobile.')
    } catch (err) {
      onToast(err.message || 'Image upload failed.')
    }
  }

  // ---- 1. General Wedding Information ----
  if (sectionId === 'general') {
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">1. General Wedding Information</h2>
            <p className="admin-panel-desc">Project label, display order, blessings, welcome screen labels, and website logo.</p>
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label" htmlFor="gen-project-name">Project Name (Admin)</label>
            <input
              id="gen-project-name"
              className="admin-input"
              value={client.projectName || ''}
              onChange={(e) => onPatch((d) => { d.projectName = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="gen-slug">URL Slug / Client ID</label>
            <input
              id="gen-slug"
              className="admin-input"
              value={client.slug || ''}
              onChange={(e) => {
                const s = slugify(e.target.value)
                onPatch((d) => {
                  d.slug = s
                  d.deploymentFolder = `weddings/${s || 'client'}`
                })
              }}
            />
            <p className="admin-hint">Link: <code>?client={client.slug}</code></p>
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label" htmlFor="gen-blessings">Blessings Text</label>
            <input
              id="gen-blessings"
              className="admin-input"
              value={client.general?.blessings || ''}
              onChange={(e) => onPatch((d) => { d.general.blessings = e.target.value })}
              placeholder="e.g. Shree Ji & Thakur Ji"
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="gen-order">Hero Name Display Order</label>
            <select
              id="gen-order"
              className="admin-select"
              value={client.general?.coupleDisplayOrder || 'bride-first'}
              onChange={(e) => onPatch((d) => { d.general.coupleDisplayOrder = e.target.value })}
            >
              <option value="bride-first">{client.bride?.name} &amp; {client.groom?.name}</option>
              <option value="groom-first">{client.groom?.name} &amp; {client.bride?.name}</option>
            </select>
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label" htmlFor="gen-welcome-btn">Welcome Button Label</label>
            <input
              id="gen-welcome-btn"
              className="admin-input"
              value={client.general?.welcomeButtonText || ''}
              onChange={(e) => onPatch((d) => { d.general.welcomeButtonText = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="gen-city">City Label on Hero</label>
            <input
              id="gen-city"
              className="admin-input"
              value={client.general?.weddingCityLabel || ''}
              onChange={(e) => onPatch((d) => { d.general.weddingCityLabel = e.target.value })}
            />
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label" htmlFor="gen-logo-text">Monogram / Logo Text</label>
            <input
              id="gen-logo-text"
              className="admin-input"
              value={client.general?.logoText || ''}
              onChange={(e) => onPatch((d) => { d.general.logoText = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Custom Logo Image (Optional)</label>
            <div className="upload-preview-box">
              {client.general?.logoImage && (
                <img src={client.general.logoImage} alt="Logo" className="upload-thumb" style={{ width: '54px', height: '54px', borderRadius: '50%' }} />
              )}
              <label className="adm-btn">
                <Upload size={14} /> Upload Logo
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) =>
                    handleImageUpload(e.target.files?.[0], (url) =>
                      onPatch((d) => { d.general.logoImage = url })
                    , { maxWidth: 400, maxHeight: 400 })
                  }
                />
              </label>
              {client.general?.logoImage && (
                <button type="button" className="adm-btn adm-btn--danger" onClick={() => onPatch((d) => { d.general.logoImage = '' })}>
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ---- 2. Bride Information ----
  if (sectionId === 'bride') {
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">2. Bride Information</h2>
            <p className="admin-panel-desc">Update bride’s name, parent line, short introduction, and portrait photo.</p>
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label" htmlFor="bride-name">Bride Name</label>
            <input
              id="bride-name"
              className="admin-input"
              value={client.bride?.name || ''}
              onChange={(e) => onPatch((d) => { d.bride.name = e.target.value; d.bride.fullName = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="bride-role">Role Label</label>
            <input
              id="bride-role"
              className="admin-input"
              value={client.bride?.roleTitle || ''}
              onChange={(e) => onPatch((d) => { d.bride.roleTitle = e.target.value })}
            />
          </div>
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="bride-relation">Parents / Relation Line</label>
          <input
            id="bride-relation"
            className="admin-input"
            value={client.bride?.relationLine || ''}
            onChange={(e) => onPatch((d) => { d.bride.relationLine = e.target.value })}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="bride-bio">Short Introduction</label>
          <textarea
            id="bride-bio"
            className="admin-textarea"
            rows={3}
            value={client.bride?.bio || ''}
            onChange={(e) => onPatch((d) => { d.bride.bio = e.target.value })}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label">Bride Photograph</label>
          <div className="upload-preview-box">
            {client.bride?.photo && <img src={client.bride.photo} alt="Bride" className="upload-thumb" />}
            <label className="adm-btn adm-btn--maroon">
              <Upload size={14} /> Upload Bride Photo
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) =>
                  handleImageUpload(e.target.files?.[0], (url) =>
                    onPatch((d) => { d.bride.photo = url })
                  , { maxWidth: 900, maxHeight: 900 })
                }
              />
            </label>
            {client.bride?.photo && (
              <button type="button" className="adm-btn adm-btn--danger" onClick={() => onPatch((d) => { d.bride.photo = '' })}>
                Use Royal Monogram Instead
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // ---- 3. Groom Information ----
  if (sectionId === 'groom') {
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">3. Groom Information</h2>
            <p className="admin-panel-desc">Update groom’s name, parent line, short introduction, city, and portrait photo.</p>
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label" htmlFor="groom-name">Groom Name</label>
            <input
              id="groom-name"
              className="admin-input"
              value={client.groom?.name || ''}
              onChange={(e) => onPatch((d) => { d.groom.name = e.target.value; d.groom.fullName = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="groom-city">City</label>
            <input
              id="groom-city"
              className="admin-input"
              value={client.groom?.city || ''}
              onChange={(e) => onPatch((d) => { d.groom.city = e.target.value })}
            />
          </div>
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="groom-relation">Parents / Relation Line</label>
          <input
            id="groom-relation"
            className="admin-input"
            value={client.groom?.relationLine || ''}
            onChange={(e) => onPatch((d) => { d.groom.relationLine = e.target.value })}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="groom-bio">Short Introduction</label>
          <textarea
            id="groom-bio"
            className="admin-textarea"
            rows={3}
            value={client.groom?.bio || ''}
            onChange={(e) => onPatch((d) => { d.groom.bio = e.target.value })}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label">Groom Photograph</label>
          <div className="upload-preview-box">
            {client.groom?.photo && <img src={client.groom.photo} alt="Groom" className="upload-thumb" />}
            <label className="adm-btn adm-btn--maroon">
              <Upload size={14} /> Upload Groom Photo
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) =>
                  handleImageUpload(e.target.files?.[0], (url) =>
                    onPatch((d) => { d.groom.photo = url })
                  , { maxWidth: 900, maxHeight: 900 })
                }
              />
            </label>
            {client.groom?.photo && (
              <button type="button" className="adm-btn adm-btn--danger" onClick={() => onPatch((d) => { d.groom.photo = '' })}>
                Use Royal Monogram Instead
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // ---- 4. Family Details ----
  if (sectionId === 'family') {
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">4. Family Details</h2>
            <p className="admin-panel-desc">Parents’ names, family welcome notes, and optional family portraits.</p>
          </div>
        </div>

        <div className="admin-card-box">
          <h3 style={{ margin: '0 0 0.8rem', fontSize: '0.95rem', color: '#4a0e1b' }}>Groom’s Family (Var Paksh)</h3>
          <div className="admin-field">
            <label className="admin-label" htmlFor="fam-groom-parents">Groom’s Parents / Host Family</label>
            <input
              id="fam-groom-parents"
              className="admin-input"
              value={client.families?.groomParents || ''}
              onChange={(e) => onPatch((d) => { d.families.groomParents = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="fam-groom-note">Welcome Message</label>
            <textarea
              id="fam-groom-note"
              className="admin-textarea"
              rows={2}
              value={client.families?.groomFamilyNote || ''}
              onChange={(e) => onPatch((d) => { d.families.groomFamilyNote = e.target.value })}
            />
          </div>
          <div className="upload-preview-box">
            {client.families?.groomFamilyPhoto && <img src={client.families.groomFamilyPhoto} alt="Groom Family" className="upload-thumb" />}
            <label className="adm-btn">
              <Upload size={14} /> Upload Groom Family Photo
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) =>
                  handleImageUpload(e.target.files?.[0], (url) =>
                    onPatch((d) => { d.families.groomFamilyPhoto = url })
                  )
                }
              />
            </label>
            {client.families?.groomFamilyPhoto && (
              <button type="button" className="adm-btn adm-btn--danger" onClick={() => onPatch((d) => { d.families.groomFamilyPhoto = '' })}>
                Remove
              </button>
            )}
          </div>
        </div>

        <div className="admin-card-box">
          <h3 style={{ margin: '0 0 0.8rem', fontSize: '0.95rem', color: '#4a0e1b' }}>Bride’s Family (Kanya Paksh)</h3>
          <div className="admin-field">
            <label className="admin-label" htmlFor="fam-bride-parents">Bride’s Parents</label>
            <input
              id="fam-bride-parents"
              className="admin-input"
              value={client.families?.brideParents || ''}
              onChange={(e) => onPatch((d) => { d.families.brideParents = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="fam-bride-note">Family Note</label>
            <textarea
              id="fam-bride-note"
              className="admin-textarea"
              rows={2}
              value={client.families?.brideFamilyNote || ''}
              onChange={(e) => onPatch((d) => { d.families.brideFamilyNote = e.target.value })}
            />
          </div>
          <div className="upload-preview-box">
            {client.families?.brideFamilyPhoto && <img src={client.families.brideFamilyPhoto} alt="Bride Family" className="upload-thumb" />}
            <label className="adm-btn">
              <Upload size={14} /> Upload Bride Family Photo
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) =>
                  handleImageUpload(e.target.files?.[0], (url) =>
                    onPatch((d) => { d.families.brideFamilyPhoto = url })
                  )
                }
              />
            </label>
            {client.families?.brideFamilyPhoto && (
              <button type="button" className="adm-btn adm-btn--danger" onClick={() => onPatch((d) => { d.families.brideFamilyPhoto = '' })}>
                Remove
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // ---- 5. Invitation Perspective ----
  if (sectionId === 'perspective') {
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">5. Invitation Perspective</h2>
            <p className="admin-panel-desc">Switch between Groom Side (Var Paksh), Bride Side (Kanya Paksh), or Both Families. All wording and labels update automatically.</p>
          </div>
        </div>

        <div className="admin-grid-3">
          {INVITATION_PERSPECTIVES.map((p) => {
            const active = (client.perspective || 'groom') === p.id
            return (
              <button
                key={p.id}
                type="button"
                id={`perspective-${p.id}`}
                className={`admin-selectable-card ${active ? 'admin-selectable-card--active' : ''}`}
                onClick={() =>
                  onPatch((d) => {
                    d.perspective = p.id
                    const cur = d.invitationMessage?.salutation || ''
                    if (
                      !cur ||
                      cur === 'A Warm Invitation from the Groom’s Family' ||
                      cur === 'A Warm Invitation from the Bride’s Family' ||
                      cur === 'A Warm Invitation from Both Families'
                    ) {
                      d.invitationMessage.salutation =
                        p.id === 'bride'
                          ? 'A Warm Invitation from the Bride’s Family'
                          : p.id === 'both'
                            ? 'A Warm Invitation from Both Families'
                            : 'A Warm Invitation from the Groom’s Family'
                    }
                  })
                }
              >
                <p style={{ margin: '0 0 0.35rem', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', color: '#c9a24b' }}>
                  {p.badge}
                </p>
                <p style={{ margin: '0 0 0.35rem', fontWeight: 700, color: '#4a0e1b', fontSize: '0.96rem' }}>
                  {p.label}
                </p>
                <p style={{ margin: 0, fontSize: '0.8rem', color: '#6b5357' }}>{p.subtitle}</p>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  // ---- 6. Wedding Date & Countdown ----
  if (sectionId === 'date') {
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">6. Wedding Date &amp; Countdown</h2>
            <p className="admin-panel-desc">Leave ceremony time blank if not yet confirmed — we never invent missing timings.</p>
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label" htmlFor="wd-date">Wedding Date</label>
            <input
              id="wd-date"
              className="admin-input"
              type="date"
              value={client.weddingDate?.date || ''}
              onChange={(e) => {
                const iso = e.target.value
                onPatch((d) => {
                  d.weddingDate.date = iso
                  d.weddingDate.displayDate = iso ? formatReadableDate(iso) : 'Date To Be Announced'
                })
              }}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="wd-time">Wedding Time (Optional)</label>
            <input
              id="wd-time"
              className="admin-input"
              type="time"
              value={client.weddingDate?.time || ''}
              onChange={(e) => onPatch((d) => { d.weddingDate.time = e.target.value })}
            />
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label" htmlFor="wd-display">Display Date Text</label>
            <input
              id="wd-display"
              className="admin-input"
              value={client.weddingDate?.displayDate || ''}
              onChange={(e) => onPatch((d) => { d.weddingDate.displayDate = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="wd-heading">Countdown Heading</label>
            <input
              id="wd-heading"
              className="admin-input"
              value={client.weddingDate?.countdownHeading || ''}
              onChange={(e) => onPatch((d) => { d.weddingDate.countdownHeading = e.target.value })}
            />
          </div>
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="wd-subtext">Countdown Subtitle</label>
          <input
            id="wd-subtext"
            className="admin-input"
            value={client.weddingDate?.countdownSubtext || ''}
            onChange={(e) => onPatch((d) => { d.weddingDate.countdownSubtext = e.target.value })}
          />
        </div>
      </div>
    )
  }

  // ---- 7. Wedding Functions ----
  if (sectionId === 'functions') {
    const functions = client.functions || []
    const moveFn = (idx, dir) => {
      const target = idx + dir
      if (target < 0 || target >= functions.length) return
      onPatch((d) => {
        const list = [...d.functions]
        const [item] = list.splice(idx, 1)
        list.splice(target, 0, item)
        d.functions = list
      })
    }

    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">7. Wedding Functions</h2>
            <p className="admin-panel-desc">Only functions marked <strong>Confirmed / Published</strong> appear on the live wedding invitation. Unconfirmed sample templates remain hidden.</p>
          </div>
          <button
            type="button"
            className="adm-btn adm-btn--gold"
            onClick={() =>
              onPatch((d) => {
                d.functions.push({
                  id: `fn-${Date.now()}`,
                  name: 'New Ceremony',
                  tag: 'Celebration',
                  date: d.weddingDate?.date || '',
                  time: '',
                  venue: d.venue?.name || '',
                  dressCode: '',
                  description: '',
                  confirmed: false,
                })
              })
            }
          >
            <Plus size={14} /> Add Function
          </button>
        </div>

        {functions.map((fn, idx) => (
          <div key={fn.id} className="admin-card-box">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={Boolean(fn.confirmed)}
                  onChange={(e) =>
                    onPatch((d) => { d.functions[idx].confirmed = e.target.checked })
                  }
                />
                <span>
                  {fn.confirmed ? 'Published (Visible to Guests)' : 'Draft Sample (Hidden from Guests)'}
                </span>
              </label>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button type="button" className="adm-btn" onClick={() => moveFn(idx, -1)} disabled={idx === 0} title="Move up">
                  <ArrowUp size={13} />
                </button>
                <button type="button" className="adm-btn" onClick={() => moveFn(idx, 1)} disabled={idx === functions.length - 1} title="Move down">
                  <ArrowDown size={13} />
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn--danger"
                  onClick={() => onPatch((d) => { d.functions.splice(idx, 1) })}
                  title="Delete function"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>

            <div className="admin-grid-3">
              <div className="admin-field">
                <label className="admin-label">Function Name</label>
                <input
                  className="admin-input"
                  value={fn.name || ''}
                  onChange={(e) => onPatch((d) => { d.functions[idx].name = e.target.value })}
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Tagline</label>
                <input
                  className="admin-input"
                  value={fn.tag || ''}
                  onChange={(e) => onPatch((d) => { d.functions[idx].tag = e.target.value })}
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Dress Code (Optional)</label>
                <input
                  className="admin-input"
                  value={fn.dressCode || ''}
                  onChange={(e) => onPatch((d) => { d.functions[idx].dressCode = e.target.value })}
                />
              </div>
            </div>

            <div className="admin-grid-3">
              <div className="admin-field">
                <label className="admin-label">Date</label>
                <input
                  className="admin-input"
                  type="date"
                  value={fn.date || ''}
                  onChange={(e) => onPatch((d) => { d.functions[idx].date = e.target.value })}
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Timing (Optional)</label>
                <input
                  className="admin-input"
                  placeholder="e.g. 6:30 PM onwards"
                  value={fn.time || ''}
                  onChange={(e) => onPatch((d) => { d.functions[idx].time = e.target.value })}
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Venue</label>
                <input
                  className="admin-input"
                  value={fn.venue || ''}
                  onChange={(e) => onPatch((d) => { d.functions[idx].venue = e.target.value })}
                />
              </div>
            </div>

            <div className="admin-field" style={{ marginBottom: 0 }}>
              <label className="admin-label">Description</label>
              <textarea
                className="admin-textarea"
                rows={2}
                value={fn.description || ''}
                onChange={(e) => onPatch((d) => { d.functions[idx].description = e.target.value })}
              />
            </div>
          </div>
        ))}
      </div>
    )
  }

  // ---- 8. Venue Information ----
  if (sectionId === 'venue') {
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">8. Venue Information</h2>
            <p className="admin-panel-desc">Full banquet address, Google Maps link, and venue photograph.</p>
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label" htmlFor="v-name">Venue Name</label>
            <input
              id="v-name"
              className="admin-input"
              value={client.venue?.name || ''}
              onChange={(e) => onPatch((d) => { d.venue.name = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="v-sub">Subtitle</label>
            <input
              id="v-sub"
              className="admin-input"
              value={client.venue?.subtitle || ''}
              onChange={(e) => onPatch((d) => { d.venue.subtitle = e.target.value })}
            />
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label">Address Line 1</label>
            <input
              className="admin-input"
              value={client.venue?.addressLine1 || ''}
              onChange={(e) => onPatch((d) => { d.venue.addressLine1 = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Address Line 2</label>
            <input
              className="admin-input"
              value={client.venue?.addressLine2 || ''}
              onChange={(e) => onPatch((d) => { d.venue.addressLine2 = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Address Line 3</label>
            <input
              className="admin-input"
              value={client.venue?.addressLine3 || ''}
              onChange={(e) => onPatch((d) => { d.venue.addressLine3 = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Area, City, State, Country</label>
            <input
              className="admin-input"
              value={client.venue?.cityStateCountry || ''}
              onChange={(e) => onPatch((d) => { d.venue.cityStateCountry = e.target.value })}
            />
          </div>
        </div>

        <div className="admin-field">
          <label className="admin-label">Google Maps Directions Link</label>
          <input
            className="admin-input"
            placeholder="https://maps.google.com/..."
            value={client.venue?.mapsUrl || ''}
            onChange={(e) => onPatch((d) => { d.venue.mapsUrl = e.target.value })}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label">Venue Photograph</label>
          <div className="upload-preview-box">
            {client.venue?.image && <img src={client.venue.image} alt="Venue" className="upload-thumb" style={{ width: '160px', height: '100px' }} />}
            <label className="adm-btn adm-btn--maroon">
              <Upload size={14} /> Upload Venue Image
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) =>
                  handleImageUpload(e.target.files?.[0], (url) =>
                    onPatch((d) => { d.venue.image = url })
                  , { maxWidth: 1400, maxHeight: 1000 })
                }
              />
            </label>
            <button
              type="button"
              className="adm-btn"
              onClick={() => onPatch((d) => { d.venue.image = './assets/venue-banquet.jpg' })}
            >
              Use Default Royal Banquet
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ---- 9. Photo Gallery ----
  if (sectionId === 'photos') {
    const photos = client.gallery?.photos || []
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">9. Photo Gallery</h2>
            <p className="admin-panel-desc">Upload wedding &amp; pre-wedding photographs. Images are automatically resized for fast mobile loading.</p>
          </div>
          <label className="adm-btn adm-btn--gold">
            <Upload size={14} /> Upload Photos
            <input
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={async (e) => {
                const files = Array.from(e.target.files || [])
                for (const file of files) {
                  await handleImageUpload(file, (url) => {
                    onPatch((d) => {
                      d.gallery.photos.push({
                        id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                        title: file.name.replace(/\.[^.]+$/, ''),
                        caption: '',
                        src: url,
                        category: 'Wedding Gallery',
                      })
                    })
                  })
                }
                e.target.value = ''
              }}
            />
          </label>
        </div>

        <div className="admin-media-grid">
          {photos.map((photo, idx) => (
            <div key={photo.id} className="admin-media-card">
              <img src={photo.src} alt={photo.title} />
              <div className="admin-media-body">
                <input
                  className="admin-input"
                  style={{ marginBottom: '0.45rem', padding: '0.4rem 0.55rem', fontSize: '0.8rem' }}
                  placeholder="Title"
                  value={photo.title || ''}
                  onChange={(e) => onPatch((d) => { d.gallery.photos[idx].title = e.target.value })}
                />
                <input
                  className="admin-input"
                  style={{ marginBottom: '0.5rem', padding: '0.4rem 0.55rem', fontSize: '0.78rem' }}
                  placeholder="Caption"
                  value={photo.caption || ''}
                  onChange={(e) => onPatch((d) => { d.gallery.photos[idx].caption = e.target.value })}
                />
                <button
                  type="button"
                  className="adm-btn adm-btn--danger"
                  style={{ width: '100%' }}
                  onClick={() => onPatch((d) => { d.gallery.photos.splice(idx, 1) })}
                >
                  <Trash2 size={13} /> Remove Photo
                </button>
              </div>
            </div>
          ))}
        </div>
        {photos.length === 0 && (
          <p className="admin-hint">No photos yet. Click “Upload Photos” above to add images.</p>
        )}
      </div>
    )
  }

  // ---- 10. Video Gallery ----
  if (sectionId === 'videos') {
    const videos = client.gallery?.videos || []
    const handleAddLink = (e) => {
      e.preventDefault()
      if (!newVideoUrl.trim()) return
      onPatch((d) => {
        d.gallery.videos.push({
          id: `vid-${Date.now()}`,
          title: newVideoTitle.trim() || 'Wedding Invitation Video',
          category: newVideoCategory,
          url: newVideoUrl.trim(),
          mediaKey: '',
        })
      })
      setNewVideoTitle('')
      setNewVideoUrl('')
      onToast('Video added to gallery.')
    }

    const handleUploadVideo = async (file) => {
      if (!file) return
      try {
        const key = `vid-blob-${client.id}-${Date.now()}`
        await saveMediaBlob(key, file)
        onPatch((d) => {
          d.gallery.videos.push({
            id: `vid-${Date.now()}`,
            title: file.name.replace(/\.[^.]+$/, ''),
            category: 'Uploaded Video (Local Browser)',
            url: '',
            mediaKey: key,
          })
        })
        onToast('Video stored locally in IndexedDB.')
      } catch (err) {
        onToast('Could not save video locally.')
      }
    }

    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">10. Video Gallery</h2>
            <p className="admin-panel-desc">Add YouTube/MP4 links (recommended for public hosting) or upload a local video for browser preview.</p>
          </div>
          <label className="adm-btn">
            <Upload size={14} /> Upload Local MP4
            <input
              type="file"
              accept="video/*"
              hidden
              onChange={(e) => handleUploadVideo(e.target.files?.[0])}
            />
          </label>
        </div>

        <form className="admin-card-box" onSubmit={handleAddLink}>
          <div className="admin-grid-3">
            <div className="admin-field">
              <label className="admin-label">Video Title</label>
              <input
                className="admin-input"
                placeholder="e.g. Invitation Video"
                value={newVideoTitle}
                onChange={(e) => setNewVideoTitle(e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">YouTube or MP4 URL</label>
              <input
                className="admin-input"
                required
                placeholder="https://youtu.be/..."
                value={newVideoUrl}
                onChange={(e) => setNewVideoUrl(e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Category</label>
              <select
                className="admin-select"
                value={newVideoCategory}
                onChange={(e) => setNewVideoCategory(e.target.value)}
              >
                <option>Invitation Video</option>
                <option>Pre-Wedding Film</option>
                <option>Save The Date</option>
                <option>Highlight Reel</option>
              </select>
            </div>
          </div>
          <button type="submit" className="adm-btn adm-btn--maroon">
            <Plus size={14} /> Add Video Link
          </button>
        </form>

        {videos.map((v, idx) => (
          <div key={v.id} className="admin-card-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div>
              <strong>{v.title}</strong>
              <p className="admin-hint" style={{ margin: '0.15rem 0 0' }}>
                {v.category} · {v.url || 'Stored locally in IndexedDB'}
              </p>
            </div>
            <button type="button" className="adm-btn adm-btn--danger" onClick={() => onPatch((d) => { d.gallery.videos.splice(idx, 1) })}>
              <Trash2 size={14} /> Delete
            </button>
          </div>
        ))}
      </div>
    )
  }

  // ---- 11. Music Settings ----
  if (sectionId === 'music') {
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">11. Music Settings</h2>
            <p className="admin-panel-desc">Choose the built-in royalty-free temple ambience, a direct MP3 URL, or upload a local MP3 file.</p>
          </div>
        </div>

        <div className="admin-field">
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={client.music?.enabled !== false}
              onChange={(e) => onPatch((d) => { d.music.enabled = e.target.checked })}
            />
            <span>Enable Background Music &amp; Mute/Unmute Control</span>
          </label>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label">Music Source</label>
            <select
              className="admin-select"
              value={client.music?.mode || 'ambient'}
              onChange={(e) => onPatch((d) => { d.music.mode = e.target.value })}
            >
              <option value="ambient">Built-in Royal Temple Ambience (No MP3 Needed)</option>
              <option value="url">Custom HTTPS MP3 URL</option>
              <option value="uploaded">Uploaded Local MP3 (IndexedDB)</option>
            </select>
          </div>
          <div className="admin-field">
            <label className="admin-label">Volume ({Math.round((client.music?.volume ?? 0.35) * 100)}%)</label>
            <input
              type="range"
              min="0.05"
              max="1"
              step="0.05"
              style={{ width: '100%' }}
              value={client.music?.volume ?? 0.35}
              onChange={(e) => onPatch((d) => { d.music.volume = Number(e.target.value) })}
            />
          </div>
        </div>

        {client.music?.mode === 'url' && (
          <div className="admin-field">
            <label className="admin-label">Direct Audio URL (MP3/M4A)</label>
            <input
              className="admin-input"
              placeholder="https://example.com/wedding-melody.mp3"
              value={client.music?.customUrl || ''}
              onChange={(e) => onPatch((d) => { d.music.customUrl = e.target.value })}
            />
          </div>
        )}

        {client.music?.mode === 'uploaded' && (
          <div className="admin-card-box">
            <label className="adm-btn adm-btn--maroon">
              <Upload size={14} /> Upload MP3 Track
              <input
                type="file"
                accept="audio/*"
                hidden
                onChange={async (e) => {
                  const file = e.target.files?.[0]
                  if (!file) return
                  const key = `audio-blob-${client.id}`
                  await saveMediaBlob(key, file)
                  onPatch((d) => {
                    d.music.uploadedMediaKey = key
                    d.music.uploadedFileName = file.name
                  })
                  onToast(`Uploaded "${file.name}" to local browser storage.`)
                }}
              />
            </label>
            {client.music?.uploadedFileName && (
              <p className="admin-hint">Current track: <strong>{client.music.uploadedFileName}</strong></p>
            )}
          </div>
        )}
      </div>
    )
  }

  // ---- 12. RSVP Settings ----
  if (sectionId === 'rsvp') {
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">12. RSVP Settings</h2>
            <p className="admin-panel-desc">Zero-backend WhatsApp RSVP configuration. Guests review and send their prepared message manually.</p>
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label" htmlFor="rsvp-num">Official WhatsApp Number (Display)</label>
            <input
              id="rsvp-num"
              className="admin-input"
              placeholder="+91 88664 64826"
              value={client.rsvp?.whatsappNumber || ''}
              onChange={(e) => {
                const raw = e.target.value
                onPatch((d) => {
                  d.rsvp.whatsappNumber = raw
                  d.rsvp.whatsappDigits = sanitizeDigits(raw)
                })
              }}
            />
            <p className="admin-hint">Direct link: <code>https://wa.me/{client.rsvp?.whatsappDigits || ''}</code></p>
          </div>
          <div className="admin-field">
            <label className="admin-label">Button Text</label>
            <input
              className="admin-input"
              value={client.rsvp?.buttonLabel || ''}
              onChange={(e) => onPatch((d) => { d.rsvp.buttonLabel = e.target.value })}
            />
          </div>
        </div>

        <div className="admin-field">
          <label className="admin-label">RSVP Section Heading</label>
          <input
            className="admin-input"
            value={client.rsvp?.heading || ''}
            onChange={(e) => onPatch((d) => { d.rsvp.heading = e.target.value })}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label">Prepared WhatsApp Message Greeting</label>
          <textarea
            className="admin-textarea"
            rows={2}
            value={client.rsvp?.messagePrefix || ''}
            onChange={(e) => onPatch((d) => { d.rsvp.messagePrefix = e.target.value })}
          />
        </div>
      </div>
    )
  }

  // ---- 13. Website Theme ----
  if (sectionId === 'theme') {
    const colors = client.theme?.colors || {}
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">13. Website Theme</h2>
            <p className="admin-panel-desc">Choose a curated luxury palette or customize individual colors, typography, and ambient effects.</p>
          </div>
        </div>

        <div className="admin-grid-2" style={{ marginBottom: '1.25rem' }}>
          {THEME_PRESETS.map((preset) => {
            const active = client.theme?.presetId === preset.id
            return (
              <button
                key={preset.id}
                type="button"
                className={`admin-selectable-card ${active ? 'admin-selectable-card--active' : ''}`}
                onClick={() =>
                  onPatch((d) => {
                    d.theme.presetId = preset.id
                    d.theme.colors = { ...preset.colors }
                  })
                }
              >
                <div className="swatch-row">
                  <span className="swatch-dot" style={{ background: preset.colors.primary }} />
                  <span className="swatch-dot" style={{ background: preset.colors.maroon }} />
                  <span className="swatch-dot" style={{ background: preset.colors.gold }} />
                  <span className="swatch-dot" style={{ background: preset.colors.champagne }} />
                  <span className="swatch-dot" style={{ background: preset.colors.ivory }} />
                </div>
                <strong style={{ color: '#4a0e1b', fontSize: '0.92rem' }}>{preset.name}</strong>
                <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: '#6b5357' }}>{preset.description}</p>
              </button>
            )
          })}
        </div>

        <div className="admin-card-box">
          <h3 style={{ margin: '0 0 0.8rem', fontSize: '0.9rem', color: '#4a0e1b' }}>Custom Colors</h3>
          <div className="admin-grid-3">
            {[
              ['primary', 'Deep Primary'],
              ['maroon', 'Royal Accent'],
              ['gold', 'Metallic Gold'],
              ['champagne', 'Champagne Gold'],
              ['ivory', 'Ivory Background'],
              ['blush', 'Soft Pink Highlight'],
            ].map(([key, label]) => (
              <div className="admin-field" key={key}>
                <label className="admin-label">{label}</label>
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                  <input
                    type="color"
                    value={colors[key] || '#4a0e1b'}
                    style={{ width: '40px', height: '34px', border: 'none', background: 'none', cursor: 'pointer' }}
                    onChange={(e) => onPatch((d) => { d.theme.colors[key] = e.target.value; d.theme.presetId = 'custom' })}
                  />
                  <input
                    className="admin-input"
                    value={colors[key] || ''}
                    onChange={(e) => onPatch((d) => { d.theme.colors[key] = e.target.value; d.theme.presetId = 'custom' })}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label">Typography Pairing</label>
            <select
              className="admin-select"
              value={client.theme?.fontPresetId || 'royal-classic'}
              onChange={(e) => onPatch((d) => { d.theme.fontPresetId = e.target.value })}
            >
              {FONT_PRESETS.map((f) => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
          </div>
          <div className="admin-field" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.55rem' }}>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={client.theme?.showPetals !== false}
                onChange={(e) => onPatch((d) => { d.theme.showPetals = e.target.checked })}
              />
              <span>Floating Flower Petals Animation</span>
            </label>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={client.theme?.showWatermark !== false}
                onChange={(e) => onPatch((d) => { d.theme.showWatermark = e.target.checked })}
              />
              <span>Royal Mandala Background Watermarks</span>
            </label>
          </div>
        </div>
      </div>
    )
  }

  // ---- 14. Invitation Messages ----
  if (sectionId === 'messages') {
    const activePreset = WORDING_PRESETS.find((w) => w.id === client.invitationMessage?.presetId) || WORDING_PRESETS[0]
    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">14. Invitation Messages</h2>
            <p className="admin-panel-desc">Choose from 6 ready royal invitation wordings (including Gujarati &amp; Hindi) or customize every line.</p>
          </div>
        </div>

        <div className="admin-grid-2" style={{ marginBottom: '1.15rem' }}>
          {WORDING_PRESETS.map((w) => {
            const selected = client.invitationMessage?.presetId === w.id
            return (
              <button
                key={w.id}
                type="button"
                className={`admin-selectable-card ${selected ? 'admin-selectable-card--active' : ''}`}
                onClick={() =>
                  onPatch((d) => {
                    d.invitationMessage.presetId = w.id
                    d.invitationMessage.mantra = w.mantra
                    d.invitationMessage.salutation = w.salutation
                    d.invitationMessage.headline = w.headline
                    d.invitationMessage.subNote = w.subNote
                    d.invitationMessage.useCustomBody = false
                  })
                }
              >
                <strong style={{ color: '#4a0e1b', fontSize: '0.86rem' }}>{w.label}</strong>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: '#6b5357' }}>{w.mantra}</p>
              </button>
            )
          })}
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label">Sacred Mantra / Opening</label>
            <input
              className="admin-input"
              value={client.invitationMessage?.mantra || ''}
              onChange={(e) => onPatch((d) => { d.invitationMessage.mantra = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Salutation Heading</label>
            <input
              className="admin-input"
              value={client.invitationMessage?.salutation || ''}
              onChange={(e) => onPatch((d) => { d.invitationMessage.salutation = e.target.value })}
            />
          </div>
        </div>

        <div className="admin-field">
          <label className="toggle-switch" style={{ marginBottom: '0.5rem' }}>
            <input
              type="checkbox"
              checked={Boolean(client.invitationMessage?.useCustomBody)}
              onChange={(e) =>
                onPatch((d) => {
                  d.invitationMessage.useCustomBody = e.target.checked
                  if (e.target.checked && !d.invitationMessage.customBody) {
                    d.invitationMessage.customBody = activePreset.bodyTemplate
                  }
                })
              }
            />
            <span>Override with Custom Message Body</span>
          </label>
          {client.invitationMessage?.useCustomBody && (
            <>
              <textarea
                className="admin-textarea"
                rows={4}
                value={client.invitationMessage?.customBody || ''}
                onChange={(e) => onPatch((d) => { d.invitationMessage.customBody = e.target.value })}
              />
              <p className="admin-hint">
                Available dynamic tags: <code>{'{blessings}'}</code>, <code>{'{hostParents}'}</code>, <code>{'{partnerParents}'}</code>, <code>{'{primaryName}'}</code>, <code>{'{secondaryName}'}</code>
              </p>
            </>
          )}
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label">Closing Thank-You Message</label>
            <input
              className="admin-input"
              value={client.invitationMessage?.closingLine || ''}
              onChange={(e) => onPatch((d) => { d.invitationMessage.closingLine = e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Closing Couple Signature</label>
            <input
              className="admin-input"
              value={client.invitationMessage?.closingSignature || ''}
              onChange={(e) => onPatch((d) => { d.invitationMessage.closingSignature = e.target.value })}
            />
          </div>
        </div>
      </div>
    )
  }

  // ---- 15. SEO Settings & Security ----
  if (sectionId === 'seo') {
    const handlePasswordChange = async (e) => {
      e.preventDefault()
      if (newPass.length < 4) {
        onToast('Password should be at least 4 characters.')
        return
      }
      if (newPass !== newPassConfirm) {
        onToast('Passwords do not match.')
        return
      }
      await updateAdminPassword(newPass)
      setNewPass('')
      setNewPassConfirm('')
      onToast('Local Admin Dashboard password updated!')
    }

    return (
      <div className="admin-panel">
        <div className="admin-panel-header">
          <div>
            <h2 className="admin-panel-title">15. SEO Settings &amp; Local Password</h2>
            <p className="admin-panel-desc">Metadata shown when sharing your link on WhatsApp and search engines, plus studio password settings.</p>
          </div>
        </div>

        <div className="admin-field">
          <label className="admin-label">Browser Page Title</label>
          <input
            className="admin-input"
            value={client.seo?.title || ''}
            onChange={(e) => onPatch((d) => { d.seo.title = e.target.value })}
          />
        </div>
        <div className="admin-field">
          <label className="admin-label">Meta Description (WhatsApp Preview)</label>
          <textarea
            className="admin-textarea"
            rows={3}
            value={client.seo?.description || ''}
            onChange={(e) => onPatch((d) => { d.seo.description = e.target.value })}
          />
        </div>
        <div className="admin-field">
          <label className="admin-label">Direct Invitation PDF URL (Optional)</label>
          <input
            className="admin-input"
            placeholder="https://... (leave blank to use built-in Print-to-PDF card)"
            value={client.seo?.pdfNotice || ''}
            onChange={(e) => onPatch((d) => { d.seo.pdfNotice = e.target.value })}
          />
        </div>

        <form className="admin-card-box" onSubmit={handlePasswordChange} style={{ marginTop: '1.5rem' }}>
          <h3 style={{ margin: '0 0 0.7rem', fontSize: '0.92rem', color: '#4a0e1b' }}>Change Local Admin Password</h3>
          <div className="admin-grid-2">
            <div className="admin-field">
              <label className="admin-label">New Password</label>
              <input
                type="password"
                className="admin-input"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Confirm Password</label>
              <input
                type="password"
                className="admin-input"
                value={newPassConfirm}
                onChange={(e) => setNewPassConfirm(e.target.value)}
              />
            </div>
          </div>
          <button type="submit" className="adm-btn adm-btn--maroon">Update Password</button>
        </form>
      </div>
    )
  }

  return null
}
