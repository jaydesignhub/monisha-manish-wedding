import { MONISHA_MANISH_CLIENT } from './monishaManish'
import { SAMPLE_FUNCTION_TEMPLATES } from './templates'

export const DEFAULT_CLIENTS = [MONISHA_MANISH_CLIENT]

/**
 * Creates a clean, isolated blank wedding client template for commercial reuse.
 */
export function createBlankClient({
  projectName = 'New Wedding Client',
  slug = 'new-wedding-client',
  brideName = 'Bride Name',
  groomName = 'Groom Name',
  weddingDate = '',
  perspective = 'groom',
} = {}) {
  const safeSlug = slug
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || `client-${Date.now()}`

  return {
    id: `${safeSlug}-${Date.now().toString(36)}`,
    slug: safeSlug,
    projectName,
    deploymentFolder: `weddings/${safeSlug}`,
    status: 'Draft',
    perspective,

    general: {
      eventTitle: 'Royal Wedding Invitation',
      coupleDisplayOrder: 'groom-first',
      blessings: 'the Almighty & our elders',
      welcomeButtonText: 'Enter Wedding Invitation',
      saveTheDateLabel: 'Save The Date',
      weddingCityLabel: '',
      logoText: `${groomName.charAt(0) || 'G'} & ${brideName.charAt(0) || 'B'}`,
      logoImage: '',
    },

    bride: {
      name: brideName,
      fullName: brideName,
      roleTitle: 'The Bride',
      relationLine: '',
      bio: '',
      city: '',
      photo: '',
    },

    groom: {
      name: groomName,
      fullName: groomName,
      roleTitle: 'The Groom',
      relationLine: '',
      bio: '',
      city: '',
      photo: '',
    },

    families: {
      groomFamilyHeading: 'Groom’s Family (Var Paksh)',
      groomParents: 'Groom’s Parents Names',
      groomFamilyNote: '',
      groomFamilyPhoto: '',
      brideFamilyHeading: 'Bride’s Family (Kanya Paksh)',
      brideParents: 'Bride’s Parents Names',
      brideFamilyNote: '',
      brideFamilyPhoto: '',
    },

    weddingDate: {
      date: weddingDate,
      time: '',
      displayDate: weddingDate ? weddingDate : 'Date To Be Announced',
      countdownHeading: 'Counting Down To The Big Day',
      countdownSubtext: '',
      timezone: 'Asia/Kolkata',
    },

    functions: SAMPLE_FUNCTION_TEMPLATES.map((fn) => ({
      ...fn,
      id: `${safeSlug}-${fn.id}`,
      venue: '',
      date: fn.id === 'fn-wedding' ? weddingDate : '',
      confirmed: fn.id === 'fn-wedding' && Boolean(weddingDate),
    })),

    venue: {
      name: 'Wedding Venue Name',
      subtitle: '',
      addressLine1: '',
      addressLine2: '',
      addressLine3: '',
      cityStateCountry: '',
      mapsUrl: '',
      image: './assets/venue-banquet.jpg',
      notes: '',
    },

    gallery: {
      photos: [],
      videos: [],
    },

    music: {
      enabled: true,
      mode: 'ambient',
      trackTitle: 'Royal Temple Ambience',
      customUrl: '',
      uploadedFileName: '',
      uploadedMediaKey: '',
      volume: 0.35,
    },

    rsvp: {
      whatsappNumber: '',
      whatsappDigits: '',
      heading: 'RSVP & Warm Wishes',
      subtitle: 'Please confirm your presence on WhatsApp.',
      buttonLabel: 'CONFIRM YOUR PRESENCE',
      messagePrefix: `Namaste! Regarding the wedding invitation of ${groomName} & ${brideName}:`,
    },

    theme: {
      presetId: 'royal-burgundy',
      fontPresetId: 'royal-classic',
      showPetals: true,
      showWatermark: true,
      colors: { ...MONISHA_MANISH_CLIENT.theme.colors },
    },

    invitationMessage: {
      presetId: 'groom-cordial',
      useCustomBody: false,
      mantra: '॥ Shree Ganeshaya Namah ॥',
      salutation: 'Cordial Royal Invitation',
      headline: 'With Blessings & Joy',
      customBody: '',
      subNote: 'Your presence and blessings will make this celebration truly memorable.',
      closingLine: 'Your Presence Will Make Our Celebration More Special.',
      closingSignature: `${groomName} & ${brideName}`,
      closingFamilyLine: 'And Family.',
    },

    seo: {
      title: `${brideName} & ${groomName} — Wedding Invitation`,
      description: `Join us in celebrating the wedding of ${brideName} & ${groomName}.`,
      keywords: `${brideName}, ${groomName}, Wedding Invitation`,
      pdfNotice: '',
    },

    updatedAt: new Date().toISOString(),
  }
}

export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj))
}
