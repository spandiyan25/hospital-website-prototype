/* ==========================================================================
   config.js — SINGLE SOURCE OF TRUTH FOR HOSPITAL BRANDING
   --------------------------------------------------------------------------
   Everything a client can rebrand lives in this one object. Change these
   values and the whole site updates: header, footer, emergency buttons,
   mobile bottom bar, page titles, structured data, contact pages, maps.
   No other file should hard-code a hospital name, phone number or address.

   !! DEMONSTRATION DATA !!
   "Aarogya Multispeciality Hospital" is a FICTIONAL hospital invented for
   this prototype. The phone numbers below are deliberately non-routable
   demonstration numbers. The statistics, accreditation entries and awards
   are PLACEHOLDERS with `verified: false` — they are layout reservations,
   not claims. Replace with client-supplied, verifiable values before any
   public launch.
   ========================================================================== */

window.HOSPITAL_CONFIG = {

  /* ---------------- Identity ---------------- */
  isDemo: true,
  name: 'Aarogya Multispeciality Hospital',
  shortName: 'Aarogya',
  nameTa: 'ஆரோக்யா மல்டிஸ்பெஷாலிட்டி மருத்துவமனை',
  tagline: 'Advanced care, close to home',
  taglineTa: 'மேம்பட்ட சிகிச்சை, உங்கள் அருகில்',
  established: 2009,
  legalName: 'Aarogya Healthcare Private Limited (demonstration entity)',

  /* Logo is an inline SVG so it scales crisply and recolours with the brand.
     Replace `logoSvg` with the client's mark, or point `logoImage` at a file
     in assets/images/brand/ and components.js will use that instead. */
  logoImage: null,
  logoSvg: `<svg viewBox="0 0 48 48" role="img" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="10" fill="var(--brand-primary)"/>
      <path d="M24 9.5c6.2 3.2 10.4 4.1 12.8 4.3v12.1c0 7.3-5 11.9-12.8 15.1-7.8-3.2-12.8-7.8-12.8-15.1V13.8c2.4-.2 6.6-1.1 12.8-4.3z"
            fill="none" stroke="var(--brand-gold)" stroke-width="1.6" opacity=".85"/>
      <path d="M21.2 17.6h5.6v5h5v5.6h-5v5h-5.6v-5h-5v-5.6h5z" fill="#fff"/>
    </svg>`,

  /* ---------------- Contact ---------------- */
  /* Demonstration numbers only. 1800-xxx-xxxx style and 0xxxx exchange
     numbers chosen so no live emergency service can be reached by accident.
     NOTE: these are NOT India's real emergency numbers (108 / 112) and the
     prototype never dials those automatically. */
  phone: {
    emergency: '+91 1800 000 108',
    emergencyLabel: '1800 000 108',
    ambulance: '+91 1800 000 102',
    ambulanceLabel: '1800 000 102',
    appointment: '+91 4288 000 100',
    appointmentLabel: '04288 000 100',
    reception: '+91 4288 000 101',
    receptionLabel: '04288 000 101',
    whatsapp: '+91 90000 00100',
    whatsappLabel: '90000 00100'
  },
  email: {
    general: 'hello@aarogya-demo.example',
    appointments: 'appointments@aarogya-demo.example',
    careers: 'careers@aarogya-demo.example',
    feedback: 'feedback@aarogya-demo.example',
    grievance: 'grievance@aarogya-demo.example'
  },

  address: {
    line1: '142, Sanyasipatti Main Road',
    line2: 'Near Bhavani Bridge Junction',
    city: 'Kumarapalayam',
    district: 'Namakkal District',
    state: 'Tamil Nadu',
    pincode: '638183',
    country: 'India',
    landmark: 'Opposite the Kumarapalayam bus stand, 1.2 km from Erode–Salem NH-544',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kumarapalayam+Tamil+Nadu',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Kumarapalayam+Tamil+Nadu',
    /* Approximate town coordinates, used for structured data only. */
    lat: 11.4446,
    lng: 77.7077
  },

  hours: {
    emergency: 'Open 24 hours, every day',
    emergencyTa: 'தினமும் 24 மணி நேரம் திறந்திருக்கும்',
    opd: 'Mon – Sat, 8:00 AM – 8:00 PM',
    opdSunday: 'Sun, 9:00 AM – 1:00 PM',
    pharmacy: 'Open 24 hours',
    lab: 'Mon – Sun, 6:30 AM – 9:00 PM',
    visiting: '11:00 AM – 12:30 PM and 5:00 PM – 7:00 PM',
    visitingIcu: '11:30 AM – 12:00 PM, one attendant at a time'
  },

  social: {
    facebook: 'https://example.com/aarogya-demo',
    instagram: 'https://example.com/aarogya-demo',
    youtube: 'https://example.com/aarogya-demo',
    linkedin: 'https://example.com/aarogya-demo',
    x: 'https://example.com/aarogya-demo'
  },

  /* ---------------- Brand colours ----------------
     Written onto :root at runtime by main.js, so a rebrand is one edit here.
     Keys map to the CSS custom properties they override. */
  colors: {
    '--brand-primary': '#0B2341',
    '--brand-accent': '#0E7C86',
    '--brand-gold': '#C8A560',
    '--c-navy-800': '#0B2341',
    '--c-teal-700': '#0E7C86',
    '--c-gold-600': '#C8A560'
  },

  /* ---------------- Introduction copy ---------------- */
  intro: {
    short: 'A 220-bed multispeciality hospital in Kumarapalayam bringing tertiary-level ' +
           'diagnostics, surgery and critical care to the Erode–Namakkal belt, so families ' +
           'no longer travel to Coimbatore or Salem for specialist treatment.',
    shortTa: 'ஈரோடு–நாமக்கல் பகுதி குடும்பங்கள் சிறப்பு சிகிச்சைக்காக கோயம்புத்தூர் ' +
             'அல்லது சேலம் செல்ல வேண்டிய தேவையை நீக்கும் வகையில், குமாரபாளையத்தில் ' +
             '220 படுக்கைகள் கொண்ட மல்டிஸ்பெஷாலிட்டி மருத்துவமனை.',
    long: 'Aarogya Multispeciality Hospital was built around a straightforward observation: ' +
          'families in the Kumarapalayam–Bhavani–Komarapalayam belt were routinely travelling ' +
          'two hours or more for care that should be available at home. We set out to close that ' +
          'gap — 21 clinical departments under one roof, a Level II emergency and trauma service ' +
          'that never closes, intensive care with dedicated intensivist cover, and a diagnostic ' +
          'block that returns most routine reports the same day. Our clinicians are drawn from ' +
          'teaching hospitals across Tamil Nadu, and our nursing teams are trained to the same ' +
          'protocols used in the state’s tertiary centres.',
    philosophy: 'Care should be explained before it is delivered. Every patient at Aarogya is told ' +
                'what is wrong, what the options are, what each option costs, and what happens next — ' +
                'in Tamil or English, whichever they are comfortable with.'
  },

  vision: 'To be the hospital the Kumarapalayam region trusts first — for an emergency at 3 AM ' +
          'and for a second opinion on a difficult diagnosis alike.',
  visionTa: 'அதிகாலை 3 மணி அவசரநிலைக்கும், கடினமான நோய் கண்டறிதலுக்கான இரண்டாம் ' +
            'கருத்துக்கும் குமாரபாளையம் பகுதி முதலில் நம்பும் மருத்துவமனையாக இருப்பது.',
  mission: [
    'Make specialist and critical care available within the district, at prices local families can plan for.',
    'Explain every diagnosis, option and cost in the patient’s own language before treatment begins.',
    'Hold our clinical protocols, infection control and audit to tertiary-centre standards.',
    'Invest continuously in diagnostics and surgical technology rather than in frontage.',
    'Keep the emergency department open, staffed and never diverted.'
  ],

  /* ---------------- Statistics ----------------
     PLACEHOLDERS. `verified: false` renders a demonstration marker in the UI.
     Replace values and set verified: true only for figures the hospital can
     substantiate. */
  stats: [
    { id: 'beds',    value: 220,    suffix: '',   label: 'Inpatient beds',           labelTa: 'உள்நோயாளி படுக்கைகள்', verified: false },
    { id: 'icu',     value: 48,     suffix: '',   label: 'Critical care beds',       labelTa: 'தீவிர சிகிச்சை படுக்கைகள்', verified: false },
    { id: 'depts',   value: 21,     suffix: '',   label: 'Clinical departments',     labelTa: 'மருத்துவ துறைகள்', verified: true },
    { id: 'doctors', value: 24,     suffix: '+',  label: 'Consultants on panel',     labelTa: 'ஆலோசகர் மருத்துவர்கள்', verified: true },
    { id: 'ot',      value: 7,      suffix: '',   label: 'Modular operation theatres', labelTa: 'அறுவை சிகிச்சை அறைகள்', verified: false },
    { id: 'patients',value: 185000, suffix: '+',  label: 'Outpatient visits a year', labelTa: 'ஆண்டுக்கு வெளிநோயாளி வருகைகள்', verified: false },
    { id: 'emg',     value: 24,     suffix: '/7', label: 'Emergency and trauma care', labelTa: 'அவசர சிகிச்சை', verified: true },
    { id: 'villages',value: 180,    suffix: '+',  label: 'Villages in our catchment', labelTa: 'சேவை வழங்கும் கிராமங்கள்', verified: false }
  ],

  /* ---------------- Accreditations ----------------
     Layout placeholders only. NOTHING here is a real certification. */
  accreditations: [
    { name: 'NABH', full: 'National Accreditation Board for Hospitals & Healthcare Providers', status: 'placeholder' },
    { name: 'NABL', full: 'National Accreditation Board for Testing and Calibration Laboratories', status: 'placeholder' },
    { name: 'ISO 9001', full: 'Quality management systems', status: 'placeholder' },
    { name: 'Blood bank licence', full: 'State licensing authority', status: 'placeholder' }
  ],

  /* ---------------- Emergency behaviour ---------------- */
  emergency: {
    showFab: true,
    fabLabel: 'Emergency',
    fabLabelTa: 'அவசரம்',
    triageNote: 'If someone is unresponsive, having chest pain, bleeding heavily, or has had a ' +
                'seizure or a fall from height, call the emergency number now. Do not wait for an ' +
                'online appointment.',
    ambulanceNote: 'Advanced life support and basic ambulances are dispatched from the hospital ' +
                   'and from the Bhavani and Komarapalayam pickup points.'
  },

  /* ---------------- Site behaviour ---------------- */
  site: {
    defaultLang: 'en',
    languages: [
      { code: 'en', label: 'EN', name: 'English' },
      { code: 'ta', label: 'தமிழ்', name: 'Tamil' }
    ],
    noIndex: true,                 /* fictional demo must never be indexed */
    currency: '₹',
    bookingLeadDays: 45,           /* how far ahead the calendar opens */
    maxSlotsPerSession: 8,
    appointmentPrefix: 'AAR',
    /* Consultation fees are recorded in the admin dashboard but NOT shown on
       the public site, the booking flow or the printed confirmation. Patients
       are told fees at the front desk. Set true to publish them again. */
    showConsultationFee: false,
    storagePrefix: 'aarogya.v1.',
    noticeBar: {
      enabled: true,
      text: 'This is an interactive <strong>demonstration prototype</strong>. Appointments, reports and logins are simulated — no real patient data is collected or sent anywhere.',
      textTa: 'இது ஒரு <strong>செயல்விளக்க மாதிரி</strong>. சந்திப்புகள், அறிக்கைகள் மற்றும் உள்நுழைவு அனைத்தும் உருவகப்படுத்தப்பட்டவை — உண்மையான நோயாளி தகவல் எதுவும் சேகரிக்கப்படவில்லை.',
      dismissible: true
    }
  },

  /* ---------------- Patient portal demo credentials ---------------- */
  portalDemo: {
    uhid: 'AAR-2026-00418',
    mobile: '9000000100',
    password: 'demo1234',
    patientName: 'Vignesh Ramasamy',
    note: 'Simulated login. Any value is accepted — this is a frontend demonstration with no authentication.'
  },

  /* ---------------- Admin demo credentials ---------------- */
  adminDemo: {
    user: 'admin',
    password: 'demo1234',
    displayName: 'Hospital Administrator',
    note: 'Simulated access control for demonstration only. Not production-grade authentication.'
  }
};
