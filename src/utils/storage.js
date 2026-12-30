import { DEFAULT_CLIENTS, deepClone } from '../data/defaultClients'

const STORAGE_KEY_CLIENTS = 'royal_wedding_studio_clients_v1'
const STORAGE_KEY_ACTIVE = 'royal_wedding_studio_active_client_v1'
const STORAGE_KEY_AUTH_HASH = 'royal_wedding_studio_admin_hash_v1'
const SESSION_KEY_UNLOCKED = 'royal_wedding_studio_admin_unlocked_v1'

// Default local owner password is "royal2027" (changeable in Admin Settings)
export const DEFAULT_ADMIN_PASSWORD_HINT = 'royal2027'
const DEFAULT_PASSWORD_VALUE = 'royal2027'

/**
 * Computes SHA-256 hex digest using Web Crypto API (with simple fallback for insecure contexts).
 */
export async function hashPassword(password) {
  const value = String(password || '')
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder()
    const data = encoder.encode(`royal-wedding::${value}`)
    const hashBuffer = await crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  }
  // Deterministic fallback hash only if Web Crypto is unavailable (e.g. non-HTTPS legacy browser)
  let h = 2166136261
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return `fb-${(h >>> 0).toString(16)}`
}

export async function verifyAdminPassword(input) {
  const stored = localStorage.getItem(STORAGE_KEY_AUTH_HASH)
  const expected = stored || (await hashPassword(DEFAULT_PASSWORD_VALUE))
  const candidate = await hashPassword(input)
  return candidate === expected
}

export async function updateAdminPassword(newPassword) {
  const digest = await hashPassword(newPassword)
  localStorage.setItem(STORAGE_KEY_AUTH_HASH, digest)
  return true
}

export function isAdminUnlocked() {
  try {
    return sessionStorage.getItem(SESSION_KEY_UNLOCKED) === 'true'
  } catch {
    return false
  }
}

export function setAdminUnlocked(unlocked) {
  try {
    if (unlocked) {
      sessionStorage.setItem(SESSION_KEY_UNLOCKED, 'true')
    } else {
      sessionStorage.removeItem(SESSION_KEY_UNLOCKED)
    }
  } catch {
    // ignore storage restriction
  }
}

/**
 * Loads all isolated wedding clients from localStorage, seeded with DEFAULT_CLIENTS.
 */
export function loadClients() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CLIENTS)
    if (!raw) return deepClone(DEFAULT_CLIENTS)
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return deepClone(DEFAULT_CLIENTS)
    }
    return parsed
  } catch {
    return deepClone(DEFAULT_CLIENTS)
  }
}

export function saveClients(clients) {
  try {
    localStorage.setItem(STORAGE_KEY_CLIENTS, JSON.stringify(clients))
    return { ok: true }
  } catch (err) {
    return {
      ok: false,
      error:
        err?.name === 'QuotaExceededError'
          ? 'Browser storage is full. Please remove large embedded photos or compress images before saving.'
          : 'Unable to save to browser storage.',
    }
  }
}

/**
 * Resolves the active client ID from URL query (?client=slug), localStorage, or first client.
 * Also supports static embedded window.__WEDDING_CLIENT_DATA__ for standalone exported builds.
 */
export function resolveActiveClientId(clients) {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search)
    const hashQuery = window.location.hash.includes('?')
      ? new URLSearchParams(window.location.hash.split('?')[1])
      : null
    const slugParam = params.get('client') || hashQuery?.get('client')
    if (slugParam) {
      const match = clients.find(
        (c) => c.slug === slugParam || c.id === slugParam
      )
      if (match) return match.id
    }
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY_ACTIVE)
    if (saved && clients.some((c) => c.id === saved)) {
      return saved
    }
  } catch {
    // ignore
  }
  return clients[0]?.id || 'monisha-manish'
}

export function saveActiveClientId(clientId) {
  try {
    localStorage.setItem(STORAGE_KEY_ACTIVE, clientId)
  } catch {
    // ignore
  }
}

export function resetAllDemoData() {
  localStorage.removeItem(STORAGE_KEY_CLIENTS)
  localStorage.removeItem(STORAGE_KEY_ACTIVE)
  return deepClone(DEFAULT_CLIENTS)
}

export function getStorageUsageKB() {
  try {
    let total = 0
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith('royal_wedding_studio_')) {
        total += (localStorage.getItem(key) || '').length * 2
      }
    }
    return Math.round(total / 1024)
  } catch {
    return 0
  }
}
