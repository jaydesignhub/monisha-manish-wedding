import React, { useCallback, useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { deepClone } from './data/defaultClients'
import {
  loadClients,
  resetAllDemoData,
  resolveActiveClientId,
  saveActiveClientId,
  saveClients,
} from './utils/storage'
import { slugify } from './utils/helpers'
import { WeddingInvitation } from './components/WeddingInvitation'
import { AdminDashboard } from './components/AdminDashboard'

function parseRoute() {
  const hash = window.location.hash || '#/'
  const isAdmin = hash.startsWith('#/admin')
  const searchParams = new URLSearchParams(window.location.search)
  const previewMode = searchParams.get('preview') === '1'
  return { isAdmin, previewMode }
}

export default function App() {
  const [route, setRoute] = useState(parseRoute)
  const [clients, setClients] = useState(() => loadClients())
  const [activeId, setActiveId] = useState(() => resolveActiveClientId(loadClients()))
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [toast, setToast] = useState('')

  const showToast = useCallback((message) => {
    setToast(message)
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 3400)
    return () => clearTimeout(t)
  }, [toast])

  // Track hash route changes (#/ vs #/admin)
  useEffect(() => {
    const onHashOrPop = () => {
      const next = parseRoute()
      setRoute(next)
      const latestClients = loadClients()
      setClients(latestClients)
      setActiveId(resolveActiveClientId(latestClients))
    }
    window.addEventListener('hashchange', onHashOrPop)
    window.addEventListener('popstate', onHashOrPop)
    return () => {
      window.removeEventListener('hashchange', onHashOrPop)
      window.removeEventListener('popstate', onHashOrPop)
    }
  }, [])

  // Sync changes saved in another tab (e.g. Admin -> Invitation Preview)
  useEffect(() => {
    const onStorage = () => {
      const latest = loadClients()
      setClients(latest)
      setActiveId(resolveActiveClientId(latest))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const activeClient = clients.find((c) => c.id === activeId) || clients[0]

  const handleSelectClient = (id) => {
    setActiveId(id)
    saveActiveClientId(id)
    setHasUnsavedChanges(false)
  }

  const handlePatchClient = (mutator) => {
    setClients((prev) =>
      prev.map((c) => {
        if (c.id !== activeClient.id) return c
        const clone = deepClone(c)
        mutator(clone)
        clone.updatedAt = new Date().toISOString()
        return clone
      })
    )
    setHasUnsavedChanges(true)
  }

  const handleSaveAll = () => {
    const res = saveClients(clients)
    saveActiveClientId(activeClient.id)
    if (res.ok) {
      setHasUnsavedChanges(false)
      showToast('Changes saved locally to this browser.')
    } else {
      showToast(res.error || 'Could not save changes.')
    }
    return res
  }

  const handleCreateClient = (newClient) => {
    const next = [...clients, newClient]
    setClients(next)
    setActiveId(newClient.id)
    saveClients(next)
    saveActiveClientId(newClient.id)
    setHasUnsavedChanges(false)
    showToast(`Created isolated project "${newClient.projectName}".`)
  }

  const handleDuplicateClient = () => {
    const clone = deepClone(activeClient)
    const num = String(clients.length + 1).padStart(2, '0')
    clone.id = `${slugify(clone.slug || 'client')}-${Date.now().toString(36)}`
    clone.slug = `${slugify(clone.slug || 'client')}-copy-${num}`
    clone.projectName = `CLIENT ${num}: ${clone.bride?.name || 'Bride'} & ${clone.groom?.name || 'Groom'} (Copy)`
    clone.deploymentFolder = `weddings/${clone.slug}`
    clone.status = 'Draft'
    clone.updatedAt = new Date().toISOString()

    const next = [...clients, clone]
    setClients(next)
    setActiveId(clone.id)
    saveClients(next)
    saveActiveClientId(clone.id)
    setHasUnsavedChanges(false)
    showToast(`Duplicated project into "${clone.projectName}".`)
  }

  const handleDeleteClient = () => {
    if (clients.length <= 1) {
      showToast('At least one client project must remain.')
      return
    }
    const next = clients.filter((c) => c.id !== activeClient.id)
    const nextActive = next[0].id
    setClients(next)
    setActiveId(nextActive)
    saveClients(next)
    saveActiveClientId(nextActive)
    setHasUnsavedChanges(false)
    showToast('Client project deleted.')
  }

  const handleImportClient = (imported) => {
    const copy = deepClone(imported)
    const exists = clients.some((c) => c.id === copy.id)
    if (exists) {
      copy.id = `${slugify(copy.slug || 'imported')}-${Date.now().toString(36)}`
      copy.slug = `${slugify(copy.slug || 'imported')}-imp`
      copy.projectName = `${copy.projectName || 'Imported Client'} (Imported)`
    }
    if (!copy.id) copy.id = `imported-${Date.now().toString(36)}`
    if (!copy.slug) copy.slug = slugify(copy.projectName || 'imported-client')
    const next = [...clients, copy]
    setClients(next)
    setActiveId(copy.id)
    saveClients(next)
    saveActiveClientId(copy.id)
    setHasUnsavedChanges(false)
    showToast(`Imported "${copy.projectName || copy.slug}" successfully!`)
  }

  const handleResetDemo = () => {
    const restored = resetAllDemoData()
    setClients(restored)
    setActiveId(restored[0].id)
    setHasUnsavedChanges(false)
    showToast('Demo reset to original Monisha & Manish invitation.')
  }

  return (
    <>
      {route.isAdmin ? (
        <AdminDashboard
          clients={clients}
          activeClient={activeClient}
          hasUnsavedChanges={hasUnsavedChanges}
          onSelectClient={handleSelectClient}
          onPatchClient={handlePatchClient}
          onSaveAll={handleSaveAll}
          onCreateClient={handleCreateClient}
          onDuplicateClient={handleDuplicateClient}
          onDeleteClient={handleDeleteClient}
          onImportClient={handleImportClient}
          onResetDemo={handleResetDemo}
          onToast={showToast}
        />
      ) : (
        <WeddingInvitation
          client={activeClient}
          previewMode={route.previewMode}
          onToast={showToast}
        />
      )}

      {toast && (
        <div className="royal-toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} />
          <span>{toast}</span>
        </div>
      )}
    </>
  )
}
