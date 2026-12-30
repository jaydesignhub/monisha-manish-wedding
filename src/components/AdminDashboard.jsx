import React, { useState } from 'react'
import {
  Calendar,
  CalendarHeart,
  ExternalLink,
  Film,
  Globe,
  Heart,
  Images,
  LayoutDashboard,
  LogOut,
  MapPin,
  MessageCircle,
  Music,
  Palette,
  Save,
  ScrollText,
  Sparkles,
  User,
  Users,
} from 'lucide-react'
import { AdminLogin } from './admin/AdminLogin'
import { ClientSwitcher } from './admin/ClientSwitcher'
import { AdminSections } from './admin/AdminSections'
import { PublishPanel } from './admin/PublishPanel'
import { isAdminUnlocked, setAdminUnlocked } from '../utils/storage'

const MENU_ITEMS = [
  { id: 'general', label: '1. General Info', icon: LayoutDashboard },
  { id: 'bride', label: '2. Bride Info', icon: Heart },
  { id: 'groom', label: '3. Groom Info', icon: User },
  { id: 'family', label: '4. Family Details', icon: Users },
  { id: 'perspective', label: '5. Perspective', icon: Sparkles },
  { id: 'date', label: '6. Date & Countdown', icon: Calendar },
  { id: 'functions', label: '7. Wedding Functions', icon: CalendarHeart },
  { id: 'venue', label: '8. Venue Details', icon: MapPin },
  { id: 'photos', label: '9. Photo Gallery', icon: Images },
  { id: 'videos', label: '10. Video Gallery', icon: Film },
  { id: 'music', label: '11. Music Settings', icon: Music },
  { id: 'rsvp', label: '12. RSVP Settings', icon: MessageCircle },
  { id: 'theme', label: '13. Website Theme', icon: Palette },
  { id: 'messages', label: '14. Invitation Words', icon: ScrollText },
  { id: 'seo', label: '15. SEO & Password', icon: Globe },
  { id: 'publish', label: '16. Preview & Publish', icon: ExternalLink },
]

export function AdminDashboard({
  clients,
  activeClient,
  hasUnsavedChanges,
  onSelectClient,
  onPatchClient,
  onSaveAll,
  onCreateClient,
  onDuplicateClient,
  onDeleteClient,
  onImportClient,
  onResetDemo,
  onToast,
}) {
  const [unlocked, setUnlocked] = useState(() => isAdminUnlocked())
  const [activeSection, setActiveSection] = useState('general')
  const [previewTick, setPreviewTick] = useState(0)

  if (!unlocked) {
    return (
      <AdminLogin
        onUnlock={() => {
          setAdminUnlocked(true)
          setUnlocked(true)
          onToast('Welcome to Royal Wedding Admin Studio.')
        }}
      />
    )
  }

  const handleSave = () => {
    const res = onSaveAll()
    if (res?.ok !== false) {
      setPreviewTick((t) => t + 1)
    }
  }

  const handleLogout = () => {
    setAdminUnlocked(false)
    setUnlocked(false)
  }

  return (
    <div className="admin-shell">
      {/* Top Studio Header */}
      <header className="admin-topbar">
        <div className="admin-brand-group">
          <div>
            <h1 className="admin-brand-title">Royal Wedding Studio</h1>
            <p className="admin-brand-sub">Reusable Multi-Client Invitation Generator</p>
          </div>
          <span className={`admin-status-pill ${hasUnsavedChanges ? '' : 'admin-status-pill--saved'}`}>
            {hasUnsavedChanges ? 'Unsaved Changes' : 'Saved Locally'}
          </span>
        </div>

        <div className="admin-topbar-actions">
          <button
            type="button"
            className="adm-btn adm-btn--gold"
            onClick={handleSave}
            id="btn-admin-save"
          >
            <Save size={14} /> Save Changes
          </button>
          <button
            type="button"
            className="adm-btn adm-btn--ghost-dark"
            onClick={() => {
              onSaveAll()
              setPreviewTick((t) => t + 1)
              setActiveSection('publish')
            }}
          >
            Live Preview
          </button>
          <a
            href={`?client=${encodeURIComponent(activeClient.slug || activeClient.id)}#/`}
            target="_blank"
            rel="noopener noreferrer"
            className="adm-btn adm-btn--ghost-dark"
          >
            <ExternalLink size={14} /> View Site
          </a>
          <button type="button" className="adm-btn adm-btn--ghost-dark" onClick={handleLogout} title="Lock Admin Studio">
            <LogOut size={14} />
          </button>
        </div>
      </header>

      {/* Multi-Client Bar */}
      <ClientSwitcher
        clients={clients}
        activeClient={activeClient}
        onSelectClient={(id) => {
          onSelectClient(id)
          setPreviewTick((t) => t + 1)
        }}
        onCreateClient={(client) => {
          onCreateClient(client)
          setActiveSection('general')
          setPreviewTick((t) => t + 1)
        }}
        onDuplicateClient={() => {
          onDuplicateClient()
          setPreviewTick((t) => t + 1)
        }}
        onDeleteClient={() => {
          if (window.confirm(`Delete "${activeClient.projectName}"? This cannot be undone.`)) {
            onDeleteClient()
            setPreviewTick((t) => t + 1)
          }
        }}
      />

      {/* Body Grid */}
      <div className="admin-body">
        <aside className="admin-sidebar" aria-label="Admin menu">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                type="button"
                id={`menu-${item.id}`}
                className={`admin-nav-item ${activeSection === item.id ? 'admin-nav-item--active' : ''}`}
                onClick={() => {
                  setActiveSection(item.id)
                  if (item.id === 'publish') {
                    setPreviewTick((t) => t + 1)
                  }
                }}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </aside>

        <main className="admin-main">
          {activeSection === 'publish' ? (
            <PublishPanel
              client={activeClient}
              previewTick={previewTick}
              onImportClient={(imported) => {
                onImportClient(imported)
                setPreviewTick((t) => t + 1)
              }}
              onResetDemo={() => {
                if (window.confirm('Reset all local edits and restore the Monisha & Manish demo client?')) {
                  onResetDemo()
                  setPreviewTick((t) => t + 1)
                }
              }}
              onToast={onToast}
            />
          ) : (
            <AdminSections
              sectionId={activeSection}
              client={activeClient}
              onPatch={onPatchClient}
              onToast={onToast}
            />
          )}
        </main>
      </div>
    </div>
  )
}
