/**
 * Reusable Royal Indian Wedding Templates, Perspectives, Wording Presets & Theme Palettes.
 * Powers the multi-client generator and live Admin Dashboard selectors.
 */

export const INVITATION_PERSPECTIVES = [
  {
    id: 'groom',
    label: 'Groom Side Invitation',
    subtitle: 'Var Paksh — Hosted by the Groom’s Family',
    badge: 'VAR PAKSH',
    hostIntro: 'With boundless joy and reverence, the Groom’s family warmly invites you',
    familyRoleLabel: 'Our Beloved Host Family (Var Paksh)',
    partnerFamilyLabel: 'In Alliance With (Kanya Paksh)',
    coupleOrder: 'groom-first', // Manish & Monisha in prose, hero respects setting
    rsvpGreeting: 'We eagerly look forward to welcoming you and your family to our celebration.',
  },
  {
    id: 'bride',
    label: 'Bride Side Invitation',
    subtitle: 'Kanya Paksh — Hosted by the Bride’s Family',
    badge: 'KANYA PAKSH',
    hostIntro: 'With heartfelt joy and gratitude, the Bride’s family warmly invites you',
    familyRoleLabel: 'Our Beloved Host Family (Kanya Paksh)',
    partnerFamilyLabel: 'In Alliance With (Var Paksh)',
    coupleOrder: 'bride-first',
    rsvpGreeting: 'Your blessings and presence will make our daughter’s wedding truly memorable.',
  },
  {
    id: 'both',
    label: 'Both Families Invitation',
    subtitle: 'Joint Royal Invitation from Both Families',
    badge: 'TOGETHER AS ONE',
    hostIntro: 'Together, with love and blessings from our elders, both families joyfully invite you',
    familyRoleLabel: 'Groom’s Family (Var Paksh)',
    partnerFamilyLabel: 'Bride’s Family (Kanya Paksh)',
    coupleOrder: 'bride-first',
    rsvpGreeting: 'Both families look forward to welcoming you as two hearts and families unite.',
  },
]

export const WORDING_PRESETS = [
  {
    id: 'groom-cordial',
    label: '1. Groom’s Family Cordially Invites You',
    language: 'en',
    mantra: '॥ Shree Ganeshaya Namah ॥',
    salutation: 'Cordial Royal Invitation',
    headline: 'Together with our family & loved ones',
    bodyTemplate:
      'With immense joy in our hearts and the divine blessings of {blessings}, {hostParents} cordially invite you and your gracious family to join us in celebrating the auspicious wedding of our beloved {relationPrimary} {primaryName} with {secondaryName}, {relationSecondary} {partnerParents}.',
    subNote: 'Your presence, love, and blessings will add endless warmth and grace to this sacred union.',
  },
  {
    id: 'elders-blessings',
    label: '2. With Blessings of Our Elders, We Invite You',
    language: 'en',
    mantra: '॥ Shree Ganeshaya Namah ॥',
    salutation: 'Seeking Your Gracious Blessings',
    headline: 'By the grace of the Almighty & our elders',
    bodyTemplate:
      'With the heavenly blessings of our revered elders and the sacred grace of {blessings}, we warmly invite you to bless the new beginning of {primaryName} ({relationPrimary} {hostParents}) and {secondaryName} ({relationSecondary} {partnerParents}) as they embark upon a lifelong journey of love and companionship.',
    subNote: 'Kindly grace the occasion with your presence and shower your blessings upon the couple.',
  },
  {
    id: 'gracious-presence',
    label: '3. We Request Your Gracious Presence',
    language: 'en',
    mantra: '॥ Shree Ganeshaya Namah ॥',
    salutation: 'Requesting the Honour of Your Presence',
    headline: 'A Celebration of Love, Tradition & Togetherness',
    bodyTemplate:
      '{hostParents} respectfully request the pleasure of your gracious presence at the wedding ceremony uniting {primaryName} and {secondaryName}. As our families come together in sacred tradition under the blessings of {blessings}, we would be deeply honoured to celebrate this milestone with you.',
    subNote: 'We await the honour of hosting you and your family in warmth and jubilation.',
  },
  {
    id: 'gujarati-traditional',
    label: '4. Traditional Gujarati Wedding Invitation',
    language: 'gu',
    mantra: '॥ શ્રી ગણેશાય નમઃ ॥',
    salutation: 'સ્નેહભર્યું લગ્ન નિમંત્રણ',
    headline: 'મંગળ પ્રસંગે આપની શુભ ઉપસ્થિતિની આશા',
    bodyTemplate:
      '{blessings} ની અસીમ કૃપાથી જણાવતાં અત્યંત આનંદ થાય છે કે અમારા સુપુત્ર/સુપુત્રી {primaryName} ના શુભ લગ્ન {secondaryName} સાથે નિરધારેલ છે. આ મંગલ અવસરે {hostParents} પરિવાર તરફથી આપ સહપરિવાર પધારી નવદંપતીને શુભ આશીર્વાદ આપશો તેવી હાર્દિક વિનંતી.',
    subNote: 'આપની સ્નેહમય ઉપસ્થિતિ અમારા આનંદમાં અભિવૃદ્ધિ કરશે. પધારશો જી.',
  },
  {
    id: 'hindi-traditional',
    label: '5. Hindi Wedding Invitation',
    language: 'hi',
    mantra: '॥ श्री गणेशाय नमः ॥',
    salutation: 'सस्नेह मांगलिक निमंत्रण',
    headline: 'मंगल परिणय उत्सव में आपका हार्दिक स्वागत है',
    bodyTemplate:
      '{blessings} की असीम कृपा एवं हमारे पूज्य बुजुर्गों के आशीर्वाद से, {hostParents} आपको सपरिवार {primaryName} एवं {secondaryName} के शुभ विवाह समारोह में सादर आमंत्रित करते हैं। आपकी गरिमामय उपस्थिति और स्नेहिल आशीर्वाद इस पावन अवसर को और भी आनंदमय बनाएंगे।',
    subNote: 'कृपया सपरिवार पधारकर नवदंपति को अपना स्नेह एवं आशीर्वाद प्रदान करें।',
  },
  {
    id: 'english-luxury',
    label: '6. English Luxury Wedding Invitation',
    language: 'en',
    mantra: 'With Divine Grace',
    salutation: 'A Royal Union',
    headline: 'Two Souls, One Sacred Promise',
    bodyTemplate:
      'Guided by the eternal grace of {blessings}, {hostParents} invite you into an evening of timeless heritage, joy, and celebration as {primaryName} & {secondaryName} exchange sacred vows and begin forever together. Alongside {partnerParents}, we welcome you to share in every treasured moment.',
    subNote: 'Dress in your finest traditional attire and celebrate love beneath the royal lights.',
  },
]

export const THEME_PRESETS = [
  {
    id: 'royal-burgundy',
    name: 'Royal Burgundy & Gold',
    description: 'Deep burgundy, royal maroon, antique metallic gold & warm ivory',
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
  {
    id: 'sindoor-heritage',
    name: 'Sindoor & Antique Brass',
    description: 'Crimson sindoor red, temple gold, warm sandalwood & cream',
    colors: {
      primary: '#5E1118',
      primaryDeep: '#36080C',
      maroon: '#841C24',
      gold: '#CFA346',
      champagne: '#EBD392',
      ivory: '#FDF8F0',
      ivorySoft: '#F5EAD8',
      blush: '#F4D8D2',
      ink: '#2E1A18',
      inkMuted: '#6D4B45',
    },
  },
  {
    id: 'emerald-maharaja',
    name: 'Emerald & Champagne',
    description: 'Royal Udaipur emerald, burnished champagne gold & pearl ivory',
    colors: {
      primary: '#0F362C',
      primaryDeep: '#08201A',
      maroon: '#174E3F',
      gold: '#C9A452',
      champagne: '#E7D19A',
      ivory: '#FAF7F0',
      ivorySoft: '#EFF0E6',
      blush: '#DCE8E2',
      ink: '#172621',
      inkMuted: '#4A6158',
    },
  },
  {
    id: 'rose-palace',
    name: 'Blush Palace & Gold',
    description: 'Dusty rose velvet, deep plum wine, soft rose gold & alabaster',
    colors: {
      primary: '#5A1E30',
      primaryDeep: '#38101C',
      maroon: '#782B41',
      gold: '#C89B63',
      champagne: '#E8C9A0',
      ivory: '#FDF8F7',
      ivorySoft: '#F7ECEA',
      blush: '#F5D5DC',
      ink: '#311A21',
      inkMuted: '#6C4A54',
    },
  },
]

export const FONT_PRESETS = [
  {
    id: 'royal-classic',
    name: 'Royal Classic (Cinzel + Great Vibes)',
    displayFont: "'Cinzel Decorative', 'Cinzel', Georgia, serif",
    headingFont: "'Cinzel', 'Cormorant Garamond', Georgia, serif",
    scriptFont: "'Great Vibes', 'Cormorant Garamond', cursive",
    bodyFont: "'Cormorant Garamond', 'Noto Serif Devanagari', 'Noto Serif Gujarati', Georgia, serif",
  },
  {
    id: 'editorial-serif',
    name: 'Editorial Palace (Cormorant + Cinzel)',
    displayFont: "'Cinzel', 'Cormorant Garamond', Georgia, serif",
    headingFont: "'Cormorant Garamond', Georgia, serif",
    scriptFont: "'Great Vibes', cursive",
    bodyFont: "'Cormorant Garamond', 'Noto Serif Devanagari', 'Noto Serif Gujarati', Georgia, serif",
  },
  {
    id: 'modern-luxury',
    name: 'Modern Heritage (Cinzel + Plus Jakarta)',
    displayFont: "'Cinzel', Georgia, serif",
    headingFont: "'Cinzel', Georgia, serif",
    scriptFont: "'Great Vibes', cursive",
    bodyFont: "'Plus Jakarta Sans', 'Noto Serif Devanagari', 'Noto Serif Gujarati', sans-serif",
  },
]

export const SAMPLE_FUNCTION_TEMPLATES = [
  {
    id: 'fn-ganesh-sthapana',
    name: 'Ganesh Sthapana',
    tag: 'Auspicious Beginning',
    date: '',
    time: '',
    venue: '',
    dressCode: 'Traditional Festive',
    description: 'Seeking the sacred blessings of Lord Ganesha to begin our wedding festivities.',
    confirmed: false,
  },
  {
    id: 'fn-mehendi',
    name: 'Mehendi',
    tag: 'Art & Tradition',
    date: '',
    time: '',
    venue: '',
    dressCode: 'Vibrant Festive',
    description: 'An intimate gathering adorned with henna artistry, laughter, and folk melodies.',
    confirmed: false,
  },
  {
    id: 'fn-haldi',
    name: 'Haldi',
    tag: 'Golden Glow',
    date: '',
    time: '',
    venue: '',
    dressCode: 'Shades of Yellow & Ivory',
    description: 'A joyful blessing ceremony with turmeric, marigolds, and cherished family traditions.',
    confirmed: false,
  },
  {
    id: 'fn-garba-sangeet',
    name: 'Garba / Sangeet',
    tag: 'Music & Celebration',
    date: '',
    time: '',
    venue: '',
    dressCode: 'Royal Traditional / Indo-Western',
    description: 'An evening of Gujarati garba, heartfelt performances, and dancing under twinkling lights.',
    confirmed: false,
  },
  {
    id: 'fn-wedding',
    name: 'Wedding Ceremony',
    tag: 'Sacred Union',
    date: '2027-01-29',
    time: '',
    venue: 'Shree Annapurna Corner, Maninagar, Ahmedabad',
    dressCode: '',
    description: 'The auspicious wedding ceremony uniting Manish & Monisha with the blessings of our elders.',
    confirmed: true,
  },
  {
    id: 'fn-reception',
    name: 'Reception',
    tag: 'Evening Feast',
    date: '',
    time: '',
    venue: '',
    dressCode: 'Royal Evening Attire',
    description: 'A celebratory dinner welcoming relatives and friends to congratulate the newlyweds.',
    confirmed: false,
  },
]

/**
 * Resolves perspective-aware family labels, host ordering, and formatted invitation wording.
 */
export function resolveInvitationCopy(client) {
  const perspectiveId = client.perspective || 'groom'
  const perspective =
    INVITATION_PERSPECTIVES.find((p) => p.id === perspectiveId) || INVITATION_PERSPECTIVES[0]

  const preset =
    WORDING_PRESETS.find((w) => w.id === client.invitationMessage?.presetId) ||
    WORDING_PRESPECTIVES_FALLBACK

  const groomName = client.groom?.name || 'Groom'
  const brideName = client.bride?.name || 'Bride'
  const groomParents = client.families?.groomParents || ''
  const brideParents = client.families?.brideParents || ''
  const blessings = client.general?.blessings || 'the Divine'

  const isGroomHost = perspectiveId === 'groom'
  const isBrideHost = perspectiveId === 'bride'

  const primaryName = isBrideHost ? brideName : groomName
  const secondaryName = isBrideHost ? groomName : brideName
  const hostParents =
    perspectiveId === 'both'
      ? `${groomParents} & ${brideParents}`
      : isBrideHost
        ? brideParents
        : groomParents
  const partnerParents = isBrideHost ? groomParents : brideParents
  const relationPrimary = isBrideHost ? 'daughter' : isGroomHost ? 'son' : 'children'
  const relationSecondary = isBrideHost ? 'son of' : 'daughter of'

  const fill = (text = '') =>
    text
      .replaceAll('{blessings}', blessings)
      .replaceAll('{hostParents}', hostParents || 'our family')
      .replaceAll('{partnerParents}', partnerParents || 'the family')
      .replaceAll('{primaryName}', primaryName)
      .replaceAll('{secondaryName}', secondaryName)
      .replaceAll('{relationPrimary}', relationPrimary)
      .replaceAll('{relationSecondary}', relationSecondary)

  const bodyRaw = client.invitationMessage?.useCustomBody
    ? client.invitationMessage.customBody
    : preset.bodyTemplate

  const defaultPerspectiveSalutation =
    perspectiveId === 'bride'
      ? 'A Warm Invitation from the Bride’s Family'
      : perspectiveId === 'both'
        ? 'A Warm Invitation from Both Families'
        : 'A Warm Invitation from the Groom’s Family'

  const rawSalutation = client.invitationMessage?.salutation || ''
  const isStandardSalutation =
    !rawSalutation ||
    rawSalutation === 'A Warm Invitation from the Groom’s Family' ||
    rawSalutation === 'A Warm Invitation from the Bride’s Family' ||
    rawSalutation === 'A Warm Invitation from Both Families'

  return {
    perspective,
    preset,
    mantra: client.invitationMessage?.mantra || preset.mantra,
    salutation: isStandardSalutation ? defaultPerspectiveSalutation : rawSalutation,
    headline: client.invitationMessage?.headline || preset.headline,
    body: fill(bodyRaw),
    subNote: client.invitationMessage?.subNote || preset.subNote,
    hostParents,
    partnerParents,
    closingLine:
      client.invitationMessage?.closingLine ||
      'Your Presence Will Make Our Celebration More Special.',
    closingSignature:
      client.invitationMessage?.closingSignature ||
      `${isBrideHost ? brideName : groomName} & ${isBrideHost ? groomName : brideName}`,
    closingFamilyLine: client.invitationMessage?.closingFamilyLine || 'And Family.',
    language: preset.language || 'en',
  }
}

const WORDING_PRESPECTIVES_FALLBACK = WORDING_PRESETS[0]
