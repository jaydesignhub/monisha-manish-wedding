import React, { useState } from 'react'
import {
  Download,
  ExternalLink,
  FolderArchive,
  Monitor,
  RotateCcw,
  Smartphone,
  Upload,
} from 'lucide-react'
import {
  downloadClientJson,
  downloadStandaloneWebsiteZip,
  readImportedClientJson,
} from '../../utils/exportSite'
import { getStorageUsageKB } from '../../utils/storage'
import { WeddingInvitation } from '../WeddingInvitation'

export function PublishPanel({
  client,
  previewTick,
  onImportClient,
  onResetDemo,
  onToast,
}) {
  const [device, setDevice] = useState('mobile')
  const [zipping, setZipping] = useState(false)

  const liveUrl = `${window.location.href.split('#')[0].split('?')[0]}?client=${encodeURIComponent(
    client.slug || client.id
  )}#/`

  const handleDownloadZip = async () => {
    setZipping(true)
    try {
      await downloadStandaloneWebsiteZip(client)
      onToast('Standalone wedding website ZIP downloaded! Ready for Netlify Drop or GitHub Pages.')
    } catch (err) {
      onToast(err?.message || 'Failed to build ZIP package.')
    } finally {
      setZipping(false)
    }
  }

  const handleImport = async (file) => {
    if (!file) return
    try {
      const imported = await readImportedClientJson(file)
      onImportClient(imported)
    } catch (err) {
      onToast(err.message || 'Invalid JSON configuration file.')
    }
  }

  const usageKb = getStorageUsageKB()

  return (
    <div className="admin-panel">
      <div className="admin-panel-header">
        <div>
          <h2 className="admin-panel-title">16. Preview &amp; Publish</h2>
          <p className="admin-panel-desc">
            Inspect mobile &amp; desktop layouts, export/import configurations, or download a standalone website ZIP.
          </p>
        </div>
        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="adm-btn adm-btn--maroon">
          <ExternalLink size={14} /> Open Full Invite
        </a>
      </div>

      {/* Honest publishing workflow notice */}
      <div className="admin-alert">
        <strong>Important Publishing Notice (100% Free Workflow):</strong> Changes saved in this Admin Dashboard are stored locally inside <em>this browser’s</em> <code>localStorage</code> (~{usageKb} KB used). They do <strong>not</strong> automatically update a public website for other guests.
        <br />
        To publish updates live for free: click <strong>Download Website Files (ZIP)</strong> below, extract it, and upload it to <strong>Netlify Drop</strong> (app.netlify.com/drop) or <strong>GitHub Pages</strong>.
      </div>

      {/* Action Cards */}
      <div className="admin-grid-2" style={{ marginBottom: '1.35rem' }}>
        <div className="admin-card-box" style={{ marginBottom: 0 }}>
          <h3 style={{ margin: '0 0 0.45rem', fontSize: '0.92rem', color: '#4a0e1b' }}>
            Download Standalone Website
          </h3>
          <p className="admin-hint" style={{ marginBottom: '0.85rem' }}>
            Bundles a self-contained <code>index.html</code>, venue artwork, <code>client-config.json</code>, and free deployment instructions. Zero coding or build tools needed.
          </p>
          <button
            type="button"
            className="adm-btn adm-btn--gold"
            onClick={handleDownloadZip}
            disabled={zipping}
            id="btn-download-zip"
          >
            <FolderArchive size={15} /> {zipping ? 'Building ZIP…' : 'Download Website Files (ZIP)'}
          </button>
        </div>

        <div className="admin-card-box" style={{ marginBottom: 0 }}>
          <h3 style={{ margin: '0 0 0.45rem', fontSize: '0.92rem', color: '#4a0e1b' }}>
            Backup, Transfer &amp; Demo Controls
          </h3>
          <p className="admin-hint" style={{ marginBottom: '0.85rem' }}>
            Export a client JSON backup, import a client onto another device, or reset demo data back to defaults.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            <button
              type="button"
              className="adm-btn"
              onClick={() => {
                downloadClientJson(client)
                onToast('Client JSON configuration exported.')
              }}
              id="btn-export-json"
            >
              <Download size={14} /> Export JSON
            </button>
            <label className="adm-btn">
              <Upload size={14} /> Import JSON
              <input
                type="file"
                accept=".json,application/json"
                hidden
                onChange={(e) => {
                  handleImport(e.target.files?.[0])
                  e.target.value = ''
                }}
              />
            </label>
            <button
              type="button"
              className="adm-btn adm-btn--danger"
              onClick={onResetDemo}
              id="btn-reset-demo"
            >
              <RotateCcw size={14} /> Reset Demo
            </button>
          </div>
        </div>
      </div>

      {/* Live Preview Stage */}
      <div className="preview-toolbar">
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button
            type="button"
            className={`adm-btn ${device === 'mobile' ? 'adm-btn--maroon' : ''}`}
            onClick={() => setDevice('mobile')}
            id="btn-preview-mobile"
          >
            <Smartphone size={14} /> Mobile Preview (390px)
          </button>
          <button
            type="button"
            className={`adm-btn ${device === 'desktop' ? 'adm-btn--maroon' : ''}`}
            onClick={() => setDevice('desktop')}
            id="btn-preview-desktop"
          >
            <Monitor size={14} /> Desktop Preview
          </button>
        </div>
        <span style={{ fontSize: '0.76rem', color: '#6b5357' }}>
          Live interactive preview updates immediately with your edits.
        </span>
      </div>

      <div className="preview-stage">
        <div
          key={`${client.id}-${previewTick}`}
          className={`preview-iframe ${
            device === 'mobile' ? 'preview-iframe--mobile' : 'preview-iframe--desktop'
          }`}
          style={{ overflowY: 'auto', overflowX: 'hidden', position: 'relative' }}
        >
          <WeddingInvitation client={client} previewMode={true} onToast={onToast} />
        </div>
      </div>
    </div>
  )
}
