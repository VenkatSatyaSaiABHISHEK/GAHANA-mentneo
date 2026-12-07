export const SITE_META = {
  brand: "Mentneo Gahana",
  brandUpper: "MENTNEO GAHANA",
  productLine: "SMART HOME AUTOMATION PACKAGES",
  packageSubtitle: "Basic, Medium & High-End Home Automation",
  priceFormatted: "₹2,20,216",
  priceNumeric: 220216,
  priceLabel: "PACKAGES STARTING FROM ₹2,20,216",
  totalPriceLabel: "BASIC ₹2,20,216 · MEDIUM ₹4,01,434 · HIGH-END ₹7,47,200",
  gstNote: "GST treatment to be confirmed in final quotation.",
  estimateNote:
    "Basic and Medium prices are proportional estimates based on unit quantities. Final pricing and site requirements are confirmed based on whether your property is a 2BHK, 3BHK, or 4BHK.",
  tagline: "Smart Living Made Affordable. Your Home. Your Control.",
  copyright: "© Mentneo",
};

export const NAVBAR_CONTENT = {
  brand: "Mentneo Gahana",
  links: [
    { label: "Package", href: "#package" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Simulator", href: "#app" },
    { label: "Pricing", href: "#pricing" },
  ],
  ctaLabel: "Get a Quote",
};

export const HERO_CONTENT = {
  eyebrow: "GAHANA · SMART HOME PACKAGES",
  title: "Mentneo Gahana",
  subtitle: "2BHK Basic · 3BHK Medium · 4BHK High-End",
  rotatingPhrases: [
    "2BHK Basic.",
    "3BHK Medium.",
    "4BHK High-End.",
    "Your Home.",
    "Your Control.",
    "Smart Living Made Affordable.",
  ],
  primaryCta: "Get a Quote",
  secondaryCta: "See Packages",
  filmCta: "Watch Brand Film",
  priceSummary: "BASIC ₹2,20,216 · MEDIUM ₹4,01,434 · HIGH-END ₹7,47,200",
  scrollHint: "Scroll to explore",
};

export const PACKAGES_CATALOG = [
  {
    id: "basic",
    homeType: "2BHK",
    name: "BASIC PACKAGE",
    tierBadge: "Basic · 2BHK",
    subtitle: "Essential Automation",
    price: 220216,
    priceFormatted: "₹2,20,216",
    summary:
      "Core smart room automation for 2BHK residences with 2 room controllers, central gateway, PoE networking, smart door security, and complete installation.",
    highlights: [
      "2 Smart Room Controllers (₹53,333)",
      "1 × 6 Channel Smart Relay Module (₹15,000)",
      "1 Central Gateway & Central Power Supply",
      "1 WiFi Access Point + PoE Network Switch",
      "1 Smart Door Sensor + Installation",
    ],
  },
  {
    id: "medium",
    homeType: "3BHK",
    name: "MEDIUM PACKAGE",
    tierBadge: "Medium · 3BHK",
    subtitle: "Advanced Automation",
    price: 401434,
    priceFormatted: "₹4,01,434",
    summary:
      "Upgraded 3BHK automation adding a Smart Touch Control Panel, presence sensors, motorized curtain control, Video Door Phone, and dual WiFi coverage.",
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
    tierBadge: "High-End · 4BHK",
    subtitle: "Premium Luxury Automation",
    price: 747200,
    priceFormatted: "₹7,47,200",
    summary:
      "Flagship 4BHK luxury automation with 6 room controllers, 4 relay modules, DALI Lighting Gateway, dual motorized curtains, 4 presence sensors, and triple WiFi mesh.",
    highlights: [
      "6 Smart Room Controllers + 4 Relay Modules",
      "1 DALI Lighting Gateway (₹40,000)",
      "4 Presence Sensors + 4 Smart Door Sensors",
      "2 Motorized Curtain Motors + Tracks",
      "3 WiFi Access Points + Touch Panel + VDP",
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
    segmentLabel: "Controllers",
    gradientClass: "from-amber-50 via-yellow-50/60 to-white",
    heading: "01. SMART ROOM CONTROLLERS & RELAYS",
    shortTitle: "Room Controllers & Relays",
    shortSpec: "Basic: 2 · Medium: 4 · High-End: 6 Controllers",
    summary:
      "Dedicated Smart Room Controllers paired with 6-Channel Smart Relay Modules scale proportionately—2 controllers for 2BHK Basic, 4 for 3BHK Medium, and 6 with 4 relay modules for 4BHK High-End.",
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
    segmentLabel: "Curtains & DALI",
    gradientClass: "from-sky-50 via-blue-50/60 to-white",
    heading: "02. MOTORIZED CURTAINS & DALI GATEWAY",
    shortTitle: "Motorized Curtains & DALI",
    shortSpec: "Medium: 1 Motor · High-End: 2 Motors + DALI",
    summary:
      "Automated curtain motors with precision tracks transform living areas and suites in Medium and High-End packages, topped by a dedicated DALI Lighting Gateway for luxury architectural dimming.",
    points: [
      "Medium (3BHK): 1 Curtain Motor + Track",
      "High-End (4BHK): 2 Curtain Motors + Tracks",
      "High-End Exclusive: 1 DALI Lighting Gateway",
    ],
    image: {
      src: "/images/fan-control.webp",
      alt: "Resident controlling room comfort fixtures through smartphone",
    },
  },
  {
    number: "03",
    id: "presence-door-sensors",
    houseZone: "door",
    segmentLabel: "Sensors",
    gradientClass: "from-emerald-50 via-green-50/60 to-white",
    heading: "03. PRESENCE & SMART DOOR SENSORS",
    shortTitle: "Presence & Door Sensors",
    shortSpec: "1 to 4 Door Sensors · Up to 4 Presence Sensors",
    summary:
      "Smart Door Sensors monitor entry openings across 1, 2, or 4 doors, while Presence Sensors in Medium and High-End tiers detect occupancy automatically to adjust room scenes.",
    points: [
      "Basic: 1 Smart Door Sensor",
      "Medium: 2 Door Sensors · 2 Presence Sensors",
      "High-End: 4 Door Sensors · 4 Presence Sensors",
    ],
    image: {
      src: "/images/door-sensor.webp",
      alt: "Resident receiving entry notification from smart door sensor",
    },
  },
  {
    number: "04",
    id: "touch-panel-video-door",
    houseZone: "camera",
    segmentLabel: "Panel & VDP",
    gradientClass: "from-violet-50 via-purple-50/60 to-white",
    heading: "04. SMART TOUCH PANEL & VIDEO DOOR PHONE",
    shortTitle: "Touch Panel & Video Door",
    shortSpec: "Included in Medium (3BHK) & High-End (4BHK)",
    summary:
      "Wall-mounted Smart Touch Control Panel gives effortless room-level control, paired with an integrated Video Door Phone to verify visitors remotely.",
    points: [
      "1 Smart Touch Control Panel (Medium & High-End)",
      "1 Video Door Phone (Medium & High-End)",
      "Mobile & Wall-Console Visitor Verification",
    ],
    image: {
      src: "/images/security-camera.webp",
      alt: "Smart camera and video door monitoring system watching over home",
    },
  },
  {
    number: "05",
    id: "gateway-wifi-poe",
    houseZone: "phone",
    segmentLabel: "Gateway & WiFi",
    gradientClass: "from-rose-50 via-pink-50/60 to-white",
    heading: "05. CENTRAL GATEWAY, WIFI APs & PoE SWITCH",
    shortTitle: "Gateway, WiFi APs & PoE",
    shortSpec: "1 Central Gateway · 1–3 WiFi APs · PoE Switch",
    summary:
      "Every package is anchored by an enterprise-grade Central Gateway, PoE Network Switch, Central Power Supply, and 1 to 3 WiFi Access Points matched to your home size.",
    points: [
      "1 Central Gateway + 1 Central Power Supply",
      "1 PoE Network Switch across all tiers",
      "WiFi APs: 1 (Basic) · 2 (Medium) · 3 (High-End)",
    ],
    image: {
      src: "/images/phone-dashboard.webp",
      alt: "User holding smartphone connected to the Gahana central gateway",
    },
  },
  {
    number: "06",
    id: "installation-commissioning",
    houseZone: "controller",
    segmentLabel: "Installation",
    gradientClass: "from-neutral-100 via-zinc-50/80 to-white",
    heading: "06. INSTALLATION & CONFIGURATION",
    shortTitle: "Installation & Commissioning",
    shortSpec: "Basic ₹35K · Medium ₹45K · High-End ₹60K",
    summary:
      "End-to-end physical installation, structured relay & PoE wiring, panel mounting, gateway setup, sensor calibration, and complete homeowner walkthrough.",
    points: [
      "Controller, Relay & Gateway Mounting",
      "Network Switch & WiFi AP Commissioning",
      "Full System Testing & Live Demonstration",
    ],
    image: {
      src: "/images/technician-install.webp",
      alt: "Technician character installing smart room controllers and relays",
    },
  },
];

export const WHATS_INCLUDED_CONTENT = {
  eyebrow: "Quantity-Scaled Architecture",
  heading: "What's included",
  subheading:
    "Every tier scales real hardware quantities—room controllers, relay modules, sensors, curtain motors, and WiFi access points—for 2BHK, 3BHK, and 4BHK homes.",
};

export const NUMBERED_FEATURES_CONTENT = {
  eyebrow: "Hardware & Engineering Ledger",
  heading: "Scaled by home size.",
};

export const HOW_IT_WORKS_CONTENT = {
  eyebrow: "From floorplan to handover",
  heading: "How it works",
  steps: [
    {
      step: "01",
      title: "Select 2BHK, 3BHK or 4BHK",
      subtitle: "Right-Sized Controllers & Sensors",
      description:
        "We confirm your bedroom layout first—matching 2, 4, or 6 Smart Room Controllers, relay modules, door sensors, and WiFi access points accurately.",
      highlights: [
        "2BHK · Basic (2 Controllers)",
        "3BHK · Medium (4 Controllers)",
        "4BHK · High-End (6 Controllers)",
      ],
      image: {
        src: "/images/technician-install.webp",
        alt: "Technician inspecting smart home controllers and relays",
      },
    },
    {
      step: "02",
      title: "Install & Configure",
      subtitle: "Gateway, Relays, PoE & Sensors",
      description:
        "Our engineers mount the Central Gateway, PoE Network Switch, Central Power Supply, Smart Touch Panel, motorized curtains, and Video Door Phone cleanly.",
      highlights: [
        "Central Gateway & PoE Switch",
        "Touch Panel & Curtain Setup",
        "Sensor & DALI Calibration",
      ],
      image: {
        src: "/images/security-camera.webp",
        alt: "Smart home security and system configuration",
      },
    },
    {
      step: "03",
      title: "Control effortlessly",
      subtitle: "App, Touch Panel & Automation",
      description:
        "Manage lighting circuits, curtain tracks, presence automation, door security alerts, and video door calls from your Gahana app and wall console.",
      highlights: [
        "Room-by-Room Control",
        "Presence & Door Alerts",
        "Smart Panel & App Sync",
      ],
      image: {
        src: "/images/phone-dashboard.webp",
        alt: "Resident managing smart home via Gahana dashboard",
      },
    },
  ],
};

export const APP_SHOWCASE_CONTENT = {
  eyebrow: "INTERACTIVE 2BHK · 3BHK · 4BHK SIMULATOR",
  heading: "Explore your floorplan live.",
  revealParagraph:
    "Switch between 2BHK Basic, 3BHK Medium, and 4BHK High-End layouts to see exactly how Mentneo Gahana scales room controllers, smart relays, presence sensors, motorized curtains, DALI dimming, WiFi coverage, and door security.",
  highlights: [
    "Scaled Room Controllers & Relays",
    "Smart Touch Control Panel",
    "Presence & Smart Door Sensors",
    "Motorized Curtains & DALI Dimming",
    "Video Door Phone & WiFi Mesh",
  ],
};

export const NEW_PRODUCTS_CONTENT = {
  eyebrow: "NEW PRODUCTS · MENTNEO ECOSYSTEM",
  heading: "Built for what comes next.",
  subheading:
    "Alongside our Core Smart Home Packages, Mentneo brings dedicated hardware intelligence and voice automation into modern residences.",
  ctaLabel: "Inquire About Packages",
  smartPanel: {
    tag: "Featured Hardware · Medium & High-End",
    title: "Gahana Smart Touch Control Panel",
    description:
      "Included directly in our Medium (3BHK) and High-End (4BHK) packages—giving your family wall-mounted instant touch access to rooms, curtains, scenes, and Video Door Phone feeds.",
    highlights: [
      "Included in Medium & High-End Packages",
      "Unified Room, Curtain & Scene Control",
      "Integrated Video Door Monitor",
    ],
  },
  sara: {
    tag: "Upcoming Voice AI · Mentneo",
    title: "Meet Sara",
    description:
      "Sara is Mentneo's upcoming conversational AI voice assistant designed to pair natively with Gahana's Central Gateway for natural hands-free room, curtain, and scene control.",
    highlights: [
      "Natural Voice Command Recognition",
      "Room-Aware Controller & DALI Dimming",
      "Seamless Sync with Central Gateway",
    ],
  },
};

export const PRICING_CONTENT = {
  eyebrow: "PACKAGE COMPARISON",
  heading: "GAHANA – SMART HOME PACKAGES",
  subtitle:
    "Choose Basic (2BHK), Medium (3BHK), or High-End (4BHK) with full hardware quantity transparency.",
  startingBadge: "2BHK · 3BHK · 4BHK Tiers",
  totalLabel: "ESTIMATED PACKAGE COST:",
  priceAmount: 220216,
  priceFormatted: "₹2,20,216",
  gstNote: "GST treatment to be confirmed in final quotation.",
  ctaLabel: "Get a Quote",
};

export const FINAL_CTA_CONTENT = {
  lines: ["Smart Living Made Affordable.", "Your Home. Your Control."],
  subtext: "Basic ₹2,20,216 · Medium ₹4,01,434 · High-End ₹7,47,200.",
  ctaLabel: "Get a Quote",
};

export const FOOTER_CONTENT = {
  brand: "Mentneo Gahana",
  copyright: "© Mentneo",
  packageName: "Smart Home Automation Packages",
};

export const CONTACT_CARD_CONTENT = {
  heading: "Get in touch",
  subheading: "Let's make your home smart.",
  flipHint: "Tap the card to flip",
  front: {
    brandTitle: "Gahana",
    companySub: "Mentneo",
  },
  back: {
    name: "ABHIRAM Y",
    designation: "",
    company: "Mentneo Gahana",
    tagline: "Smart Living Made Affordable.",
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
  name: "Gahana Tech Guide",
  storageKey: "mentneo_gahana_guide_dismissed",
  sectionMessages: {
    top: "Hi! I'm your Gahana guide. Compare 2BHK, 3BHK & 4BHK packages!",
    package: "See how controllers, sensors & gateways scale by package.",
    features: "Six hardware & engineering layers explained cleanly.",
    film: "Watch our 2-minute story on how Gahana works at home.",
    "how-it-works": "Confirm 2BHK, 3BHK, or 4BHK before final quotation.",
    app: "Switch between 2BHK Basic, 3BHK Medium & 4BHK High-End live!",
    "new-products": "Explore Smart Touch Panel & upcoming Sara AI!",
    pricing: "Compare Basic, Medium, and High-End quantity breakdowns.",
    "final-cta": "Ready to confirm your home type for a quotation?",
    contact: "Here is how to reach us. Call or save the contact!",
  },
  bookletTitle: "Mentneo Gahana Quick Guide",
  bookletSubtitle: "Swipe or navigate to jump directly to any section.",
  cards: [
    {
      id: "whats-included",
      icon: "package",
      title: "What's included",
      description:
        "Quantity-scaled hardware across Basic (2BHK), Medium (3BHK), and High-End (4BHK) tiers.",
      buttonLabel: "View Hardware",
      target: "#package",
    },
    {
      id: "how-it-works",
      icon: "wrench",
      title: "How it works",
      description:
        "Confirm bedroom count (2BHK/3BHK/4BHK), install Central Gateway & relays, and automate effortlessly.",
      buttonLabel: "See Steps",
      target: "#how-it-works",
    },
    {
      id: "the-app",
      icon: "smartphone",
      title: "2BHK / 3BHK / 4BHK Simulator",
      description:
        "Test lights, DALI dimming, motorized curtains, presence sensors, VDP & WiFi mesh live.",
      buttonLabel: "Open Simulator",
      target: "#app",
    },
    {
      id: "package-price",
      icon: "tag",
      title: "Package Comparison",
      description:
        "Basic ₹2,20,216 · Medium ₹4,01,434 · High-End ₹7,47,200 with full unit breakdown.",
      buttonLabel: "Compare Plans",
      target: "#pricing",
    },
    {
      id: "contact-card",
      icon: "contact",
      title: "Contact",
      description:
        "Reach ABHIRAM Y at Mentneo Gahana—call, email, save vCard, or download the visiting card.",
      buttonLabel: "View Contact Card",
      target: "#contact",
    },
    {
      id: "get-a-quote",
      icon: "quote",
      title: "Get a Quote",
      description:
        "Select 2BHK, 3BHK, or 4BHK and request your final site-verified quotation.",
      buttonLabel: "Get a Quote",
      target: "quote-modal",
    },
  ],
};

export const BRAND_FILM_CONTENT = {
  eyebrow: "BRAND FILM · HOW GAHANA WORKS",
  heading: "Watch how Gahana transforms every room.",
  subtitle:
    "A quick 2-minute story showing how manual switches evolve into unified wall-touch, mobile, and whole-family smart automation.",
  durationLabel: "01:49 HD",
  audioLabel: "Telugu Narration",
  playLabel: "Watch Brand Film",
  videoSrc: "/videos/gahana-brand-film.mp4",
  posterSrc: "/images/gahana-film-poster.webp",
  chapters: [
    { label: "01. The Old Way", seconds: 0 },
    { label: "02. Intelligent Walls", seconds: 20 },
    { label: "03. Remote Control", seconds: 30 },
    { label: "04. Touch Switches & App", seconds: 42 },
  ],
  modalTitle: "Mentneo Gahana — Brand Film",
  modalDescription:
    "How Mentneo Gahana connects wall switches, mobile control, and daily home routines (Telugu voiceover).",
};

export const QUOTE_DIALOG_CONTENT = {
  title: "Request a Quotation",
  description:
    "Select your property size (2BHK, 3BHK, or 4BHK) and package tier. Our team will confirm exact quantities and share your final quotation.",
  note: "GST treatment to be confirmed in final quotation.",
  homeTypes: [
    { id: "2BHK", label: "2BHK · Basic (₹2,20,216)" },
    { id: "3BHK", label: "3BHK · Medium (₹4,01,434)" },
    { id: "4BHK", label: "4BHK · High-End (₹7,47,200)" },
  ],
  fields: {
    homeTypeLabel: "Property Configuration",
    nameLabel: "Full Name",
    namePlaceholder: "Enter your name",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+91 98XXX XXXXX",
    cityLabel: "City / Location",
    cityPlaceholder: "e.g., Hyderabad, Bengaluru, Pune",
    notesLabel: "Additional Notes (Optional)",
    notesPlaceholder: "Floorplan notes, construction stage, preferred timeline",
  },
  submitLabel: "Submit Quote Request",
  submittingLabel: "Submitting...",
  successTitle: "Thank you!",
  successMessage:
    "Thank you for contacting Mentneo Gahana. Your quotation request has been received, and our team will reach out to you shortly with your customized package details.",
};
