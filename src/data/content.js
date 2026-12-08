export const SITE_META = {
  brand: "Mentneo Gahana",
  brandUpper: "MENTNEO GAHANA",
  productLine: "2BHK, 3BHK & 4BHK HOME AUTOMATION",
  packageSubtitle: "Basic, Medium & High-End Packages",
  priceFormatted: "₹2,20,216",
  priceNumeric: 220216,
  priceLabel: "PACKAGES STARTING AT ₹2,20,216",
  totalPriceLabel: "BASIC ₹2,20,216 · MEDIUM ₹4,01,434 · HIGH-END ₹7,47,200",
  gstNote: "GST extra as applicable in the final quote.",
  estimateNote:
    "Basic and Medium figures are indicative estimates by room count. Exact hardware quantities and final pricing are confirmed after checking your 2BHK, 3BHK, or 4BHK floorplan.",
  tagline: "Wired smart switches, curtains & security for Indian homes.",
  copyright: "© 2026 Mentneo",
};

export const NAVBAR_CONTENT = {
  brand: "Mentneo Gahana",
  links: [
    { label: "Packages", href: "#package" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Simulator", href: "#app" },
    { label: "Pricing", href: "#pricing" },
  ],
  ctaLabel: "Get a Quote",
};

export const HERO_CONTENT = {
  eyebrow: "GAHANA HOME AUTOMATION",
  title: "Mentneo Gahana",
  headline: "Wired home automation sized to your floorplan.",
  subtitle:
    "2BHK Basic, 3BHK Medium, and 4BHK High-End packages with room controllers, motorized curtains, door sensors, wall touch panel, and installation.",
  primaryCta: "Get a Quote",
  secondaryCta: "See Packages",
  filmCta: "Watch Walkthrough · 1:49",
  priceSummary: "Basic ₹2,20,216 · Medium ₹4,01,434 · High-End ₹7,47,200",
  scrollHint: "Explore packages",
};

export const PACKAGES_CATALOG = [
  {
    id: "basic",
    homeType: "2BHK",
    name: "BASIC PACKAGE",
    tierBadge: "01 / 2BHK",
    subtitle: "Lights, fans & entry alerts for 2BHK flats",
    price: 220216,
    priceFormatted: "₹2,20,216",
    summary:
      "Covers main living spaces and bedrooms in a 2BHK home with 2 room controllers, a central gateway, PoE switch, 1 WiFi access point, a main door sensor, and full wiring.",
    highlights: [
      "2 Smart Room Controllers (₹53,333)",
      "1 × 6 Channel Smart Relay Module (₹15,000)",
      "1 Central Gateway & Central Power Supply",
      "1 WiFi Access Point + PoE Network Switch",
      "1 Main Door Sensor + Complete Wiring",
    ],
  },
  {
    id: "medium",
    homeType: "3BHK",
    name: "MEDIUM PACKAGE",
    tierBadge: "02 / 3BHK",
    subtitle: "Touch panel, curtains & video door phone for 3BHK",
    price: 401434,
    priceFormatted: "₹4,01,434",
    summary:
      "Built for 3BHK homes with 4 room controllers, a wall touch panel, 2 presence sensors, 1 motorized curtain track, a video door phone, and 2 WiFi access points.",
    highlights: [
      "4 Smart Room Controllers + 2 Relay Modules",
      "1 Smart Touch Control Panel (₹51,000)",
      "2 Presence Sensors + 2 Smart Door Sensors",
      "1 Motorized Curtain Motor + Track",
      "1 Video Door Phone + 2 WiFi Access Points",
    ],
  },
  {
    id: "high-end",
    homeType: "4BHK",
    name: "HIGH-END PACKAGE",
    tierBadge: "03 / 4BHK",
    subtitle: "DALI dimming, dual curtains & full coverage for 4BHK",
    price: 747200,
    priceFormatted: "₹7,47,200",
    summary:
      "Covers a full 4BHK home or villa with 6 room controllers, 4 relay modules, DALI dimming, 2 motorized curtains, 4 presence sensors, and 3 WiFi access points.",
    highlights: [
      "6 Smart Room Controllers + 4 Relay Modules",
      "1 DALI Lighting Gateway (₹40,000)",
      "2 Motorized Curtain Motors + Tracks",
      "4 Presence Sensors + 4 Smart Door Sensors",
      "Touch Panel + Video Door Phone + 3 WiFi APs",
    ],
  },
];

export const PACKAGE_COMPARISON_ITEMS = [
  {
    item: "Smart Room Controllers",
    basic: { qty: "2", price: "₹53,333" },
    medium: { qty: "4", price: "₹1,06,667" },
    highEnd: { qty: "6", price: "₹1,60,000" },
  },
  {
    item: "6 Channel Smart Relay Modules",
    basic: { qty: "1", price: "₹15,000" },
    medium: { qty: "2", price: "₹30,000" },
    highEnd: { qty: "4", price: "₹60,000" },
  },
  {
    item: "Central Gateway",
    basic: { qty: "1", price: "₹60,000" },
    medium: { qty: "1", price: "₹60,000" },
    highEnd: { qty: "1", price: "₹60,000" },
  },
  {
    item: "Smart Touch Control Panel",
    basic: { qty: "–", price: "–" },
    medium: { qty: "1", price: "₹51,000" },
    highEnd: { qty: "1", price: "₹51,000" },
  },
  {
    item: "Presence Sensors",
    basic: { qty: "–", price: "–" },
    medium: { qty: "2", price: "₹33,000" },
    highEnd: { qty: "4", price: "₹66,000" },
  },
  {
    item: "Motorized Curtain Motors",
    basic: { qty: "–", price: "–" },
    medium: { qty: "1", price: "₹30,000" },
    highEnd: { qty: "2", price: "₹60,000" },
  },
  {
    item: "Curtain Tracks & Accessories",
    basic: { qty: "–", price: "–" },
    medium: { qty: "1", price: "₹24,000" },
    highEnd: { qty: "2", price: "₹48,000" },
  },
  {
    item: "WiFi Access Points",
    basic: { qty: "1", price: "₹13,333" },
    medium: { qty: "2", price: "₹26,667" },
    highEnd: { qty: "3", price: "₹40,000" },
  },
  {
    item: "PoE Network Switch",
    basic: { qty: "1", price: "₹10,000" },
    medium: { qty: "1", price: "₹10,000" },
    highEnd: { qty: "1", price: "₹10,000" },
  },
  {
    item: "Video Door Phone",
    basic: { qty: "–", price: "–" },
    medium: { qty: "1", price: "₹48,000" },
    highEnd: { qty: "1", price: "₹48,000" },
  },
  {
    item: "Smart Door Sensors",
    basic: { qty: "1", price: "₹3,550" },
    medium: { qty: "2", price: "₹7,100" },
    highEnd: { qty: "4", price: "₹14,200" },
  },
  {
    item: "DALI Lighting Gateway",
    basic: { qty: "–", price: "–" },
    medium: { qty: "–", price: "–" },
    highEnd: { qty: "1", price: "₹40,000" },
  },
  {
    item: "Central Power Supply",
    basic: { qty: "1", price: "₹30,000" },
    medium: { qty: "1", price: "₹30,000" },
    highEnd: { qty: "1", price: "₹30,000" },
  },
  {
    item: "Installation & Configuration",
    basic: { qty: "1", price: "₹35,000" },
    medium: { qty: "1", price: "₹45,000" },
    highEnd: { qty: "1", price: "₹60,000" },
  },
];

export const PACKAGE_FEATURES = [
  {
    number: "01",
    id: "room-controllers-relays",
    houseZone: "lights",
    segmentLabel: "Room Lights & Relays",
    heading: "Smart Room Controllers & Relays",
    shortTitle: "Room Controllers & Relays",
    shortSpec: "2 / 4 / 6 Controllers",
    summary:
      "Each controller runs lights, fans, and appliances through 6-channel relay modules. We size the hardware to your flat: 2 controllers for 2BHK, 4 for 3BHK, and 6 for 4BHK.",
    points: [
      "Basic (2BHK): 2 Controllers · 1 Relay Module",
      "Medium (3BHK): 4 Controllers · 2 Relay Modules",
      "High-End (4BHK): 6 Controllers · 4 Relay Modules",
    ],
    image: {
      src: "/images/hero-family-lights.webp",
      alt: "Family controlling smart room lights via Mentneo Gahana controllers",
    },
  },
  {
    number: "02",
    id: "curtains-dali-lighting",
    houseZone: "fans",
    segmentLabel: "Fans, Curtains & DALI",
    heading: "Motorized Curtains & DALI Dimming",
    shortTitle: "Motorized Curtains & DALI",
    shortSpec: "1–2 Tracks + DALI (4BHK)",
    summary:
      "Quiet motorized curtain tracks open and close living room or master bedroom drapes from your wall panel or phone. The 4BHK package adds a DALI gateway for smooth false-ceiling dimming.",
    points: [
      "Medium (3BHK): 1 Curtain Motor + Track",
      "High-End (4BHK): 2 Curtain Motors + Tracks",
      "High-End (4BHK): 1 DALI Lighting Gateway",
    ],
    image: {
      src: "/images/fan-control.webp",
      alt: "Resident adjusting room fans and curtains through mobile controls",
    },
  },
  {
    number: "03",
    id: "presence-door-sensors",
    houseZone: "door",
    segmentLabel: "Entry & Presence Sensors",
    heading: "Presence & Smart Door Sensors",
    shortTitle: "Presence & Door Sensors",
    shortSpec: "1–4 Door · 0–4 Presence",
    summary:
      "Door sensors alert your phone when main or balcony doors open. In 3BHK and 4BHK homes, presence sensors switch lights on when someone walks in and off when the room clears.",
    points: [
      "Basic: 1 Main Door Sensor",
      "Medium: 2 Door Sensors · 2 Presence Sensors",
      "High-End: 4 Door Sensors · 4 Presence Sensors",
    ],
    image: {
      src: "/images/door-sensor.webp",
      alt: "Resident checking main door alert from smart door contact sensor",
    },
  },
  {
    number: "04",
    id: "touch-panel-video-door",
    houseZone: "camera",
    segmentLabel: "Touch Panel & Video Door",
    heading: "Smart Touch Panel & Video Door Phone",
    shortTitle: "Touch Panel & Video Door",
    shortSpec: "Included in 3BHK & 4BHK",
    summary:
      "One flush glass wall panel replaces cluttered switchboards for rooms and curtains, while the integrated Video Door Phone lets you see and answer visitors at home or away.",
    points: [
      "1 Smart Touch Control Panel (3BHK & 4BHK)",
      "1 Video Door Phone (3BHK & 4BHK)",
      "Answer the door from wall screen or app",
    ],
    image: {
      src: "/images/security-camera.webp",
      alt: "Outdoor entry camera and video door monitoring module",
    },
  },
  {
    number: "05",
    id: "gateway-wifi-poe",
    houseZone: "controller",
    segmentLabel: "Central Gateway & WiFi",
    heading: "Central Gateway, WiFi APs & PoE Switch",
    shortTitle: "Gateway, WiFi APs & PoE",
    shortSpec: "1 Gateway · 1–3 WiFi APs",
    summary:
      "Every setup runs on a wired Central Gateway, PoE switch, and central power supply with 1 to 3 WiFi access points so controls stay responsive across concrete walls.",
    points: [
      "1 Central Gateway + 1 Central Power Supply",
      "1 PoE Network Switch across all packages",
      "WiFi APs: 1 (2BHK) · 2 (3BHK) · 3 (4BHK)",
    ],
    image: {
      src: "/images/phone-dashboard.webp",
      alt: "Resident checking Gahana central gateway controls on smartphone",
    },
  },
  {
    number: "06",
    id: "installation-commissioning",
    houseZone: "controller",
    segmentLabel: "Wiring & Commissioning",
    heading: "Installation & Handover",
    shortTitle: "Installation & Handover",
    shortSpec: "₹35K / ₹45K / ₹60K",
    summary:
      "Our technicians handle relay wiring inside your switchboards, PoE cabling, touch panel mounting, gateway setup, and a full family walkthrough at handover.",
    points: [
      "Controller, Relay & Gateway Mounting",
      "Network Switch & WiFi AP Commissioning",
      "Room-by-Room Testing & Family Handover",
    ],
    image: {
      src: "/images/technician-install.webp",
      alt: "Technician wiring smart room controllers inside wall enclosure",
    },
  },
];

export const WHATS_INCLUDED_CONTENT = {
  eyebrow: "HARDWARE BY HOME SIZE",
  heading: "What's included",
  subheading:
    "Each package includes the controllers, relays, sensors, curtain motors, and WiFi access points sized for a 2BHK, 3BHK, or 4BHK residence.",
};

export const NUMBERED_FEATURES_CONTENT = {
  eyebrow: "SPECIFICATION SUMMARY",
  heading: "Six hardware layers.",
};

export const HOW_IT_WORKS_CONTENT = {
  eyebrow: "FLOORPLAN TO HANDOVER",
  heading: "How it works",
  steps: [
    {
      step: "01",
      title: "Select 2BHK, 3BHK or 4BHK",
      subtitle: "Sized to your floorplan",
      description:
        "Share your 2BHK, 3BHK, or 4BHK plan so we map exact room controllers, relay modules, door sensors, and WiFi access points before wiring.",
      highlights: [
        "2BHK Basic: 2 Controllers",
        "3BHK Medium: 4 Controllers",
        "4BHK High-End: 6 Controllers",
      ],
    },
    {
      step: "02",
      title: "Install & Configure",
      subtitle: "Gateway, Relays, PoE & Sensors",
      description:
        "Our technicians install the central gateway, PoE switch, touch panel, curtain motors, and video door phone neatly behind your switchboards.",
      highlights: [
        "Central Gateway & PoE Switch",
        "Touch Panel & Curtain Wiring",
        "Sensor & DALI Calibration",
      ],
    },
    {
      step: "03",
      title: "Run from wall or phone",
      subtitle: "App, Touch Panel & Automation",
      description:
        "Switch lights and ceiling fans, draw curtains, check door alerts, and answer the video doorbell from the wall touch screen or Gahana app.",
      highlights: [
        "Room-by-Room Controls",
        "Presence & Door Alerts",
        "Wall Panel & App Sync",
      ],
    },
  ],
};

export const APP_SHOWCASE_CONTENT = {
  eyebrow: "INTERACTIVE FLOORPLAN SIMULATOR",
  heading: "Try a sample floorplan.",
  subheading:
    "Switch between 2BHK, 3BHK, and 4BHK layouts to test room lights, ceiling fans, DALI dimming, motorized curtains, presence sensors, WiFi coverage, and door alerts yourself.",
};

export const NEW_PRODUCTS_CONTENT = {
  eyebrow: "FEATURED & UPCOMING HARDWARE",
  heading: "Wall touch control today. Voice next.",
  subheading:
    "Alongside room controllers and relays, Mentneo builds a flush glass wall panel shipped in 3BHK and 4BHK packages, plus Sara voice control currently in development.",
  ctaLabel: "Get a Quote",
  smartPanel: {
    tag: "Included in 3BHK & 4BHK Packages",
    title: "Gahana Smart Touch Control Panel",
    description:
      "Mounts flush on a living room or foyer wall to switch room lights, adjust DALI dimming, open curtains, trigger evening scenes, and answer the video door phone.",
    highlights: [
      "Standard in Medium (3BHK) & High-End (4BHK)",
      "Control lights, curtains & scenes from one screen",
      "Built-in Video Door Phone intercom",
    ],
    scenes: [
      { id: "morning", label: "Morning", lights: "85%", curtain: "Open", note: "Daylight + kitchen circuit on" },
      { id: "evening", label: "Evening", lights: "45%", curtain: "Closed", note: "Warm ambient DALI dimming" },
      { id: "away", label: "Away", lights: "Off", curtain: "Closed", note: "Door & presence alerts armed" },
    ],
  },
  sara: {
    tag: "Upcoming Voice Control · In Development",
    title: "Meet Sara",
    description:
      "Sara is Mentneo's upcoming voice assistant built to work locally with the Gahana Central Gateway, letting family members switch lights, adjust fan speed, or close curtains hands-free.",
    highlights: [
      "Works with room controllers, fans & curtains",
      "Supports multi-zone DALI dimming commands",
      "Pairs directly with Gahana Central Gateway",
    ],
    commands: [
      {
        id: "dim",
        prompt: '"Sara, dim living room lights to 40%"',
        reply: "DALI Gateway adjusted Living Room ceiling warm lights to 40%.",
      },
      {
        id: "curtains",
        prompt: '"Sara, close master bedroom curtains"',
        reply: "Motorized Track 01 closing Master Suite curtains.",
      },
      {
        id: "door",
        prompt: '"Sara, check front door status"',
        reply: "Main Entrance contact closed · Video Door Phone standby.",
      },
    ],
  },
};

export const PRICING_CONTENT = {
  eyebrow: "PACKAGE COMPARISON",
  heading: "Packages & pricing",
  subtitle:
    "Compare exact hardware quantities and installed pricing for 2BHK, 3BHK, and 4BHK homes.",
  startingBadge: "2BHK · 3BHK · 4BHK Tiers",
  totalLabel: "ESTIMATED PACKAGE COST",
  priceAmount: 220216,
  priceFormatted: "₹2,20,216",
  gstNote: "GST extra as applicable in the final quote.",
  ctaLabel: "Get a Quote",
};

export const FINAL_CTA_CONTENT = {
  lines: ["Wire it right the first time.", "Book a home walkthrough."],
  subtext: "Basic ₹2,20,216 · Medium ₹4,01,434 · High-End ₹7,47,200",
  ctaLabel: "Get a Quote",
};

export const FOOTER_CONTENT = {
  brand: "Mentneo Gahana",
  copyright: "© 2026 Mentneo",
  packageName: "2BHK, 3BHK & 4BHK Smart Home Packages",
};

export const CONTACT_CARD_CONTENT = {
  heading: "Get in touch",
  subheading: "Book a walkthrough for your home.",
  flipHint: "Tap the card to flip",
  front: {
    brandTitle: "Gahana",
    companySub: "Mentneo",
  },
  back: {
    name: "Abhiram Y",
    designation: "",
    company: "Mentneo Gahana",
    tagline: "Wired smart home systems for Indian homes.",
    email: "official@saadhyam.com",
    phoneDisplay: "6281363741",
    phoneHref: "+916281363741",
  },
  actions: {
    callLabel: "Call",
    emailLabel: "Email",
    saveContactLabel: "Save contact",
    downloadCardLabel: "Download card",
  },
};

export const GUIDE_CONTENT = {
  name: "Gahana Guide",
  storageKey: "mentneo_gahana_guide_dismissed",
  sectionMessages: {
    top: "Need quick links for 2BHK, 3BHK, or 4BHK packages? Tap here.",
    package: "Hardware allocation across room controllers and relays.",
    features: "Six hardware layers from relays to commissioning.",
    film: "1:49 Telugu walkthrough of how Gahana works at home.",
    "how-it-works": "Three steps from floorplan check to handover.",
    app: "Test rooms, curtains, sensors, and WiFi on a sample plan.",
    "new-products": "Explore the wall touch panel and upcoming Sara voice hub.",
    pricing: "Itemized hardware breakup for 2BHK, 3BHK, and 4BHK.",
    "final-cta": "Share your floorplan for final site pricing.",
    contact: "Call, email, or save Abhiram Y's contact card.",
  },
  bookletTitle: "Mentneo Gahana Quick Guide",
  bookletSubtitle: "Jump to any section or request a quote.",
  cards: [
    {
      id: "whats-included",
      icon: "package",
      title: "What's included",
      description:
        "Controllers, relays, sensors, and wiring for 2BHK, 3BHK, and 4BHK homes.",
      buttonLabel: "View Hardware",
      target: "#package",
    },
    {
      id: "how-it-works",
      icon: "wrench",
      title: "How it works",
      description:
        "Pick your flat size, wire the gateway and relays, and control rooms from wall or app.",
      buttonLabel: "See Steps",
      target: "#how-it-works",
    },
    {
      id: "the-app",
      icon: "smartphone",
      title: "Floorplan Simulator",
      description:
        "Test lights, DALI dimming, curtains, sensors, video intercom, and WiFi coverage.",
      buttonLabel: "Open Simulator",
      target: "#app",
    },
    {
      id: "package-price",
      icon: "tag",
      title: "Package Comparison",
      description:
        "Basic ₹2,20,216 · Medium ₹4,01,434 · High-End ₹7,47,200 with full item prices.",
      buttonLabel: "Compare Plans",
      target: "#pricing",
    },
    {
      id: "contact-card",
      icon: "contact",
      title: "Contact",
      description:
        "Call or email Abhiram Y, save phone contact, or download the visiting card.",
      buttonLabel: "View Contact Card",
      target: "#contact",
    },
    {
      id: "get-a-quote",
      icon: "quote",
      title: "Get a Quote",
      description:
        "Choose 2BHK, 3BHK, or 4BHK to request a quote after a floorplan check.",
      buttonLabel: "Get a Quote",
      target: "quote-modal",
    },
  ],
};

export const BRAND_FILM_CONTENT = {
  eyebrow: "VIDEO TOUR · HOW GAHANA WORKS",
  heading: "See how Gahana works inside a real home.",
  subtitle:
    "A 1:49 Telugu walkthrough showing how wall switchboards connect with touch panels and the Gahana app for everyone at home.",
  durationLabel: "01:49 HD",
  audioLabel: "Telugu Narration",
  playLabel: "Watch Walkthrough",
  videoSrc: "/videos/gahana-brand-film.mp4",
  posterSrc: "/images/gahana-film-poster.webp",
  chapters: [
    { label: "01. Switchboards", seconds: 0 },
    { label: "02. Touch Walls", seconds: 20 },
    { label: "03. Remote App", seconds: 30 },
    { label: "04. Touch Switches", seconds: 42 },
  ],
  modalTitle: "How Mentneo Gahana Works",
  modalDescription:
    "How Gahana connects wall switchboards, touch panels, and your phone (Telugu narration).",
};

export const QUOTE_DIALOG_CONTENT = {
  title: "Get a Quote",
  description:
    "Pick your flat size (2BHK, 3BHK, or 4BHK) and share your contact details. We will review your layout and share exact pricing.",
  note: "GST extra as applicable in the final quote.",
  homeTypes: [
    { id: "2BHK", label: "2BHK · Basic (₹2,20,216)" },
    { id: "3BHK", label: "3BHK · Medium (₹4,01,434)" },
    { id: "4BHK", label: "4BHK · High-End (₹7,47,200)" },
  ],
  fields: {
    homeTypeLabel: "Home Type",
    nameLabel: "Full Name",
    namePlaceholder: "Enter your name",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+91 98XXX XXXXX",
    cityLabel: "City / Location (Optional)",
    cityPlaceholder: "e.g., Hyderabad, Bengaluru, Pune",
    notesLabel: "Additional Notes (Optional)",
    notesPlaceholder: "Floorplan stage, construction timeline, questions",
  },
  submitLabel: "Request Quote",
  submittingLabel: "Sending...",
  successTitle: "Thank you!",
  successMessage:
    "Thanks, we received your request. Our team will call you within one business day to check your floorplan and confirm exact pricing.",
};
