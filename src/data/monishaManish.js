import { SAMPLE_FUNCTION_TEMPLATES } from './templates'

/**
 * CLIENT 01: Monisha & Manish — Var Paksh (Groom Side) Royal Wedding Invitation.
 * All names, family details, venue, RSVP number, and blessings are preserved strictly
 * from the provided client brief. No unconfirmed timings or extra dates are invented.
 */
export const MONISHA_MANISH_CLIENT = {
  id: 'monisha-manish',
  slug: 'monisha-manish',
  projectName: 'CLIENT 01: Monisha & Manish',
  deploymentFolder: 'weddings/monisha-manish',
  status: 'Active Demo Client',
  perspective: 'groom', // Groom Side / Var Paksh

  general: {
    eventTitle: 'Royal Wedding Invitation',
    coupleDisplayOrder: 'bride-first', // Displays "MONISHA & MANISH" in Hero as specified
    blessings: 'Shree Ji & Thakur Ji',
    welcomeButtonText: 'Enter Wedding Invitation',
    saveTheDateLabel: 'Save The Date',
    weddingCityLabel: 'Ahmedabad, Gujarat',
    logoText: 'M & M',
    logoImage: '', // Optional custom monogram image uploaded via Admin
  },

  bride: {
    name: 'Monisha',
    fullName: 'Monisha',
    roleTitle: 'The Bride',
    relationLine: 'Daughter of Dinesh Singh & Shalini',
    bio: 'Warm-hearted, graceful, and radiant — bringing joy and cherished traditions into our uniting families.',
    city: '',
    photo: '', // Upload real photograph in Admin Dashboard
  },

  groom: {
    name: 'Manish',
    fullName: 'Manish',
    roleTitle: 'The Groom',
    relationLine: 'Son of L. Rahul Bhai Harishankar Bhavsar & Taraben Bhavsar',
    bio: 'Rooted in family values, warmth, and tradition — stepping into a beautiful new chapter surrounded by loved ones.',
    city: 'Ahmedabad, Gujarat',
    photo: '', // Upload real photograph in Admin Dashboard
  },

  families: {
    groomFamilyHeading: 'Groom’s Family (Var Paksh)',
    groomParents: 'L. Rahul Bhai Harishankar Bhavsar & Taraben Bhavsar',
    groomFamilyNote: 'With immense happiness and gratitude, we warmly welcome you to celebrate this auspicious union with our family.',
    groomFamilyPhoto: '',

    brideFamilyHeading: 'Bride’s Family (Kanya Paksh)',
    brideParents: 'Dinesh Singh & Shalini',
    brideFamilyNote: 'With love and blessings from both homes as two families come together in sacred bond.',
    brideFamilyPhoto: '',
  },

  weddingDate: {
    date: '2027-01-29', // ISO YYYY-MM-DD (29 January 2027)
    time: '', // Intentionally left blank — do not invent unconfirmed ceremony timings
    displayDate: '29 January 2027',
    countdownHeading: 'Counting Down To Our Celebration',
    countdownSubtext: 'Every heartbeat brings us closer to celebrating together in Ahmedabad.',
    timezone: 'Asia/Kolkata',
  },

  // Only confirmed: true functions appear on the published invitation.
  // Sample functions remain hidden in draft mode until confirmed in the Admin Dashboard.
  functions: SAMPLE_FUNCTION_TEMPLATES.map((fn) => ({ ...fn })),

  venue: {
    name: 'SHREE ANNAPURNA CORNER',
    subtitle: 'Restaurant & Banquet',
    addressLine1: 'FF101–107, Rudra Shuvas,',
    addressLine2: 'Opp. Farki, Beside Vijay Sales,',
    addressLine3: 'Krishnabaug Cross Road,',
    cityStateCountry: 'Maninagar, Ahmedabad, Gujarat, India.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shree+Annapurna+Corner+Rudra+Shuvas+Krishnabaug+Cross+Road+Maninagar+Ahmedabad+Gujarat',
    image: './assets/venue-banquet.jpg',
    notes: 'We look forward to welcoming you and your family.',
  },

  gallery: {
    photos: [
      {
        id: 'photo-venue-1',
        title: 'Royal Wedding Mandap & Banquet Ambience',
        caption: 'Illustrative decor preview — replace with actual wedding photos in Admin',
        src: './assets/venue-banquet.jpg',
        category: 'Decor Preview',
      },
    ],
    videos: [
      // Empty until owner uploads an invitation video or links a YouTube / MP4 URL in Admin
    ],
  },

  music: {
    enabled: true,
    mode: 'ambient', // 'ambient' (built-in soft royal drone/melody) | 'url' | 'uploaded'
    trackTitle: 'Royal Temple Ambience',
    customUrl: '',
    uploadedFileName: '',
    uploadedMediaKey: '',
    volume: 0.35,
  },

  rsvp: {
    whatsappNumber: '+91 88664 64826',
    whatsappDigits: '918866464826',
    heading: 'RSVP & Warm Wishes',
    subtitle: 'Please share your confirmation on WhatsApp so our family can welcome you warmly.',
    buttonLabel: 'CONFIRM YOUR PRESENCE',
    messagePrefix: 'Namaste! With heartfelt wishes for Monisha & Manish’s wedding on 29 January 2027:',
  },

  theme: {
    presetId: 'royal-burgundy',
    fontPresetId: 'royal-classic',
    showPetals: true,
    showWatermark: true,
    colors: {
      primary: '#4A0E1B',
      primaryDeep: '#2D0710',
      maroon: '#6B1426',
      gold: '#C9A24B',
      champagne: '#E6CE8A',
      ivory: '#FCF7EE',
      ivorySoft: '#F6EDE0',
      blush: '#F3DADF',
      ink: '#2A181B',
      inkMuted: '#63494E',
    },
  },

  invitationMessage: {
    presetId: 'groom-cordial',
    useCustomBody: false,
    mantra: '॥ Shree Ganeshaya Namah ॥',
    salutation: 'A Warm Invitation from the Groom’s Family',
    headline: 'With the Divine Blessings of Shree Ji & Thakur Ji',
    customBody: '',
    subNote:
      'Your gracious presence, warmth, and heartfelt blessings will make this celebration truly unforgettable.',
    closingLine: 'Your Presence Will Make Our Celebration More Special.',
    closingSignature: 'Manish & Monisha',
    closingFamilyLine: 'And Family.',
  },

  seo: {
    title: 'Monisha & Manish — Royal Wedding Invitation | 29 January 2027',
    description:
      'With the divine blessings of Shree Ji & Thakur Ji, L. Rahul Bhai Harishankar Bhavsar & Taraben Bhavsar cordially invite you to the wedding of Manish & Monisha on 29 January 2027 at Shree Annapurna Corner, Maninagar, Ahmedabad.',
    keywords: 'Monisha Manish Wedding, Bhavsar Family Wedding, Ahmedabad Wedding Invitation',
    pdfNotice: '', // Optional link to hosted invitation PDF if provided
  },

  updatedAt: '2026-12-30T16:40:00.000Z',
}
