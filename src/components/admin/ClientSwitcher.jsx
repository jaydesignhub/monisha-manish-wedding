import React, { useState } from 'react'
import { Copy, FolderPlus, Trash2, Users } from 'lucide-react'
import { createBlankClient } from '../../data/defaultClients'
import { slugify } from '../../utils/helpers'

export function ClientSwitcher({
  clients,
  activeClient,
  onSelectClient,
  onCreateClient,
  onDuplicateClient,
  onDeleteClient,
}) {
  const [modalOpen, setModalOpen] = useState(false)
  const [projectName, setProjectName] = useState('')
  const [brideName, setBrideName] = useState('')
  const [groomName, setGroomName] = useState('')
  const [weddingDate, setWeddingDate] = useState('')
  const [perspective, setPerspective] = useState('groom')

  const handleCreate = (e) => {
    e.preventDefault()
    const cleanBride = brideName.trim() || 'Bride'
    const cleanGroom = groomName.trim() || 'Groom'
    const title =
      projectName.trim() || `CLIENT ${String(clients.length + 1).padStart(2, '0')}: ${cleanBride} & ${cleanGroom}`
    const baseSlug = slugify(`${cleanBride}-${cleanGroom}`) || `client-${clients.length + 1}`
    const newClient = createBlankClient({
      projectName: title,
      slug: baseSlug,
      brideName: cleanBride,
      groomName: cleanGroom,
      weddingDate,
      perspective,
    })
    onCreateClient(newClient)
    setProjectName('')
    setBrideName('')
    setGroomName('')
    setWeddingDate('')
    setPerspective('groom')
    setModalOpen(false)
  }

  return (
    <>
      <div className="admin-client-bar">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.38rem', fontSize: '0.78rem', fontWeight: 700, color: '#4a0e1b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <Users size={15} /> Client Project:
          </span>
          <select
            className="admin-client-select"
            aria-label="Select wedding client project"
            value={activeClient.id}
            onChange={(e) => onSelectClient(e.target.value)}
            id="select-active-client"
          >
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.projectName} ({c.slug})
              </option>
            ))}
          </select>
          <span style={{ fontSize: '0.74rem', color: '#775d62' }}>
            Folder: <code>{activeClient.deploymentFolder || `weddings/${activeClient.slug}`}</code>
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          <button
            type="button"
            className="adm-btn adm-btn--gold"
            onClick={() => setModalOpen(true)}
            id="btn-new-client"
          >
            <FolderPlus size={14} /> New Client
          </button>
          <button
            type="button"
            className="adm-btn"
            onClick={onDuplicateClient}
            id="btn-duplicate-client"
          >
            <Copy size={14} /> Duplicate Project
          </button>
          {clients.length > 1 && (
            <button
              type="button"
              className="adm-btn adm-btn--danger"
              onClick={onDeleteClient}
              title="Delete active client"
            >
              <Trash2 size={14} /> Delete
            </button>
          )}
        </div>
      </div>

      {modalOpen && (
        <div className="admin-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <h2 className="admin-panel-title" style={{ marginBottom: '0.25rem' }}>
              Create New Wedding Client
            </h2>
            <p className="admin-panel-desc" style={{ marginBottom: '1.15rem' }}>
              Creates a completely separate, isolated configuration with no data carried over from other clients.
            </p>
            <form onSubmit={handleCreate}>
              <div className="admin-field">
                <label className="admin-label" htmlFor="new-project-name">Project Label</label>
                <input
                  id="new-project-name"
                  className="admin-input"
                  placeholder={`e.g. CLIENT ${String(clients.length + 1).padStart(2, '0')}: Priya & Rohan`}
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                />
              </div>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label" htmlFor="new-bride-name">Bride Name *</label>
                  <input
                    id="new-bride-name"
                    className="admin-input"
                    required
                    placeholder="Bride name"
                    value={brideName}
                    onChange={(e) => setBrideName(e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label" htmlFor="new-groom-name">Groom Name *</label>
                  <input
                    id="new-groom-name"
                    className="admin-input"
                    required
                    placeholder="Groom name"
                    value={groomName}
                    onChange={(e) => setGroomName(e.target.value)}
                  />
                </div>
              </div>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label" htmlFor="new-wedding-date">Wedding Date (Optional)</label>
                  <input
                    id="new-wedding-date"
                    className="admin-input"
                    type="date"
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label" htmlFor="new-perspective">Perspective</label>
                  <select
                    id="new-perspective"
                    className="admin-select"
                    value={perspective}
                    onChange={(e) => setPerspective(e.target.value)}
                  >
                    <option value="groom">Groom Side (Var Paksh)</option>
                    <option value="bride">Bride Side (Kanya Paksh)</option>
                    <option value="both">Both Families</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.75rem' }}>
                <button type="button" className="adm-btn" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn--maroon" id="btn-create-client-submit">
                  Create Client Website
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
