export const SITE_META = {
  brand: "Mentneo Gahana",
  brandUpper: "MENTNEO GAHANA",
  productLine: "BASIC SMART HOME AUTOMATION",
  packageSubtitle: "Essential Smart Living Package",
  priceFormatted: "₹1,49,999",
  priceNumeric: 149999,
  priceLabel: "PACKAGE PRICE: ₹1,49,999",
  totalPriceLabel: "TOTAL PACKAGE PRICE: ₹1,49,999",
  gstNote: "GST treatment to be confirmed in final quotation.",
  tagline: "Smart Living Made Affordable. Your Home. Your Control.",
  copyright: "© Mentneo",
};

export const NAVBAR_CONTENT = {
  brand: "Mentneo Gahana",
  links: [
    { label: "Package", href: "#package" },
    { label: "How it works", href: "#how-it-works" },
    { label: "App", href: "#app" },
  ],
  ctaLabel: "Get a Quote",
};

export const HERO_CONTENT = {
  eyebrow: "BASIC SMART HOME AUTOMATION",
  title: "Mentneo Gahana",
  subtitle: "Essential Smart Living Package",
  rotatingPhrases: [
    "Your Home.",
    "Your Control.",
    "Your Lights.",
    "Your Fans.",
    "Your Security.",
    "Smart Living Made Affordable.",
  ],
  primaryCta: "Get a Quote",
  secondaryCta: "See the Package",
  priceSummary: "PACKAGE PRICE: ₹1,49,999",
  scrollHint: "Scroll to explore",
};

export const PACKAGE_FEATURES = [
  {
    number: "01",
    id: "smart-light-automation",
    houseZone: "lights",
    segmentLabel: "Lights",
    gradientClass: "from-amber-50 via-yellow-50/60 to-white",
    heading: "01. SMART LIGHT AUTOMATION",
    shortTitle: "Smart Light Automation",
    shortSpec: "Up to 20 Smart Light Points",
    summary:
      "Manage lighting across every primary room without changing how your home feels. Turn individual light points on or off directly from your phone.",
    points: [
      "Up to 20 Smart Light Points",
      "Individual ON/OFF Control",
      "Mobile App Control",
    ],
    image: {
      src: "/images/hero-family-lights.webp",
      alt: "Family seated in a living room controlling ceiling lights through the Mentneo Gahana mobile app",
    },
  },
  {
    number: "02",
    id: "smart-fan-automation",
    houseZone: "fans",
    segmentLabel: "Fans",
    gradientClass: "from-sky-50 via-blue-50/60 to-white",
    heading: "02. SMART FAN AUTOMATION",
    shortTitle: "Smart Fan Automation",
    shortSpec: "Up to 5 Smart Fan Points",
    summary:
      "Control ceiling fans across bedrooms and living areas with precision. Individual switching brings calm everyday convenience right to your pocket.",
    points: [
      "Up to 5 Smart Fan Points",
      "Individual ON/OFF Control",
      "Mobile App Control",
    ],
    image: {
      src: "/images/fan-control.webp",
      alt: "Person switching on a ceiling fan from a smartphone using the Mentneo Gahana app",
    },
  },
  {
    number: "03",
    id: "smart-door-security",
    houseZone: "door",
    segmentLabel: "Door",
    gradientClass: "from-emerald-50 via-green-50/60 to-white",
    heading: "03. SMART DOOR SECURITY",
    shortTitle: "Smart Door Security",
    shortSpec: "1 Smart Door Sensor",
    summary:
      "Stay informed whenever your main entry door opens or closes. Real-time status monitoring sends instant alerts directly to your smartphone.",
    points: [
      "1 Smart Door Sensor",
      "Door Open/Close Status Monitoring",
      "Mobile Notifications",
    ],
    image: {
      src: "/images/door-sensor.webp",
      alt: "Person standing by an entry door receiving an open-door mobile notification from a smart door sensor",
    },
  },
  {
    number: "04",
    id: "smart-security-camera",
    houseZone: "camera",
    segmentLabel: "Camera",
    gradientClass: "from-violet-50 via-purple-50/60 to-white",
    heading: "04. SMART SECURITY CAMERA",
    shortTitle: "Smart Security Camera",
    shortSpec: "1 Smart Wi-Fi Camera",
    summary:
      "Keep an eye on your home whether you are inside or away. Access live video straight from the mobile app whenever an internet connection is available.",
    points: [
      "1 Smart Wi-Fi Camera",
      "Live Video Monitoring",
      "Mobile App Camera Access",
      "Remote Viewing (Internet Required)",
    ],
    image: {
      src: "/images/security-camera.webp",
      alt: "Friendly smart Wi-Fi security camera character calmly watching over a home",
    },
  },
  {
    number: "05",
    id: "gahana-mobile-application",
    houseZone: "phone",
    segmentLabel: "App",
    gradientClass: "from-rose-50 via-pink-50/60 to-white",
    heading: "05. GAHANA MOBILE APPLICATION",
    shortTitle: "Gahana Mobile Application",
    shortSpec: "Dedicated Smart Home Dashboard",
    summary:
      "Every connected device meets in one clear mobile interface. View light switches, fan controls, door sensor status, and live camera feeds together.",
    points: [
      "Dedicated Smart Home Dashboard",
      "Light & Fan Controls",
      "Door Sensor Status",
      "Live Camera Access",
      "Smartphone-Based Control",
    ],
    image: {
      src: "/images/phone-dashboard.webp",
      alt: "Person holding a smartphone showing the Mentneo Gahana smart home dashboard",
    },
  },
  {
    number: "06",
    id: "installation-configuration",
    houseZone: "controller",
    segmentLabel: "Installation",
    gradientClass: "from-neutral-100 via-zinc-50/80 to-white",
    heading: "06. INSTALLATION & CONFIGURATION",
    shortTitle: "Installation & Configuration",
    shortSpec: "End-to-End Setup & Testing",
    summary:
      "Complete physical setup, relay integration, camera mounting, and app pairing handled cleanly—ending with full system testing and live walkthrough.",
    points: [
      "Smart Controller Installation",
      "Relay Integration",
      "Camera Setup",
      "Mobile App Configuration",
      "Testing & Demonstration",
    ],
    image: {
      src: "/images/technician-install.webp",
      alt: "Technician character installing a smart home controller and relay modules",
    },
  },
];

export const WHATS_INCLUDED_CONTENT = {
  eyebrow: "Essential Smart Living Package",
  heading: "What's included",
  subheading:
    "Six coordinated hardware, software, and installation pillars engineered to transform an everyday home into a responsive space.",
};

export const NUMBERED_FEATURES_CONTENT = {
  eyebrow: "Complete Package Specifications",
  heading: "Every point accounted for.",
};

export const HOW_IT_WORKS_CONTENT = {
  eyebrow: "From wiring to control",
  heading: "How it works",
  steps: [
    {
      step: "01",
      title: "Install",
      subtitle: "Smart Controller Installation & Relay Integration",
      description:
        "Our team handles Smart Controller Installation, clean Relay Integration behind existing switchboards, and Camera Setup with minimal disruption.",
      highlights: [
        "Smart Controller Installation",
        "Relay Integration",
        "Camera Setup",
      ],
      image: {
        src: "/images/technician-install.webp",
        alt: "Technician character installing smart controller and relays on a wall",
      },
    },
    {
      step: "02",
      title: "Configure",
      subtitle: "Mobile App Configuration & Testing",
      description:
        "We connect every light point, fan point, door sensor, and Wi-Fi camera to your Gahana Mobile Application, followed by Testing & Demonstration.",
      highlights: [
        "Mobile App Configuration",
        "Testing & Demonstration",
        "Door Sensor & Camera Pairing",
      ],
      image: {
        src: "/images/security-camera.webp",
        alt: "Smart Wi-Fi camera and system configuration watching over a home",
      },
    },
    {
      step: "03",
      title: "Control from your phone",
      subtitle: "Dedicated Smart Home Dashboard",
      description:
        "Switch up to 20 lights and 5 fans individually, monitor door open/close status notifications, and open live video monitoring right from your phone.",
      highlights: [
        "Light & Fan Controls",
        "Door Sensor Status",
        "Live Camera Access",
      ],
      image: {
        src: "/images/phone-dashboard.webp",
        alt: "Character holding a smartphone showing the Gahana app dashboard",
      },
    },
  ],
};

export const APP_SHOWCASE_CONTENT = {
  eyebrow: "05. GAHANA MOBILE APPLICATION",
  heading: "One dashboard for the entire package.",
  revealParagraph:
    "The Gahana Mobile Application brings your Dedicated Smart Home Dashboard together in one calm place—giving you instant Light & Fan Controls across up to 20 lights and 5 fans, real-time Door Sensor Status alerts, and Live Camera Access with Smartphone-Based Control wherever you have internet.",
  highlights: [
    "Dedicated Smart Home Dashboard",
    "Light & Fan Controls",
    "Door Sensor Status",
    "Live Camera Access",
    "Smartphone-Based Control",
  ],
  mockupDevices: {
    lights: [
      { id: "living-main", name: "Living Room Cove", initialOn: true },
      { id: "dining-pendant", name: "Dining Pendants", initialOn: true },
      { id: "master-bed", name: "Master Bedroom", initialOn: false },
      { id: "foyer-spot", name: "Entry Foyer", initialOn: true },
    ],
    fans: [
      { id: "living-fan", name: "Living Ceiling Fan", initialOn: true },
      { id: "master-fan", name: "Master Fan", initialOn: false },
    ],
    door: {
      name: "Main Door Sensor",
      statusClosed: "Closed",
      statusOpen: "Open",
    },
    camera: {
      name: "1 Smart Wi-Fi Camera",
      status: "Live Video Monitoring",
      note: "Remote Viewing (Internet Required)",
    },
  },
};

export const PRICING_CONTENT = {
  eyebrow: "PACKAGE INVESTMENT",
  heading: "BASIC SMART HOME AUTOMATION",
  subtitle: "Essential Smart Living Package",
  totalLabel: "TOTAL PACKAGE PRICE:",
  priceAmount: 149999,
  priceFormatted: "₹1,49,999",
  gstNote: "GST treatment to be confirmed in final quotation.",
  cardTitle: "Included in the package",
  ctaLabel: "Get a Quote",
};

export const FINAL_CTA_CONTENT = {
  lines: ["Smart Living Made Affordable.", "Your Home. Your Control."],
  subtext: "Mentneo Gahana — Essential Smart Living Package at ₹1,49,999.",
  ctaLabel: "Get a Quote",
};

export const FOOTER_CONTENT = {
  brand: "Mentneo Gahana",
  copyright: "© Mentneo",
  packageName: "Basic Smart Home Automation",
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
    email: "mentneo@mentneo.com",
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
    top: "Hi! I'm your Gahana guide. Let me show you around.",
    package: "This is what you get in the package.",
    features: "Six smart features, each one explained.",
    "how-it-works": "Install, configure, then control it from your phone.",
    app: "Everything in one dashboard on your phone.",
    pricing: "One simple package price.",
    "final-cta": "Smart living made affordable. Ready to get a quote?",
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
        "20 smart light points, 5 smart fan points, 1 door sensor, 1 Wi-Fi camera, app & installation.",
      buttonLabel: "View Package",
      target: "#package",
    },
    {
      id: "how-it-works",
      icon: "wrench",
      title: "How it works",
      description:
        "Three clean steps from smart controller installation and configuration to daily phone control.",
      buttonLabel: "See Steps",
      target: "#how-it-works",
    },
    {
      id: "the-app",
      icon: "smartphone",
      title: "The app",
      description:
        "Dedicated Smart Home Dashboard for light & fan toggles, door alerts, and live camera view.",
      buttonLabel: "Explore App",
      target: "#app",
    },
    {
      id: "package-price",
      icon: "tag",
      title: "Package price",
      description:
        "TOTAL PACKAGE PRICE: ₹1,49,999. GST treatment to be confirmed in final quotation.",
      buttonLabel: "See Pricing",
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
        "Request your final quotation and book an installation walkthrough with Mentneo.",
      buttonLabel: "Get a Quote",
      target: "quote-modal",
    },
  ],
};

export const QUOTE_DIALOG_CONTENT = {
  title: "Request a Quotation",
  description:
    "Mentneo Gahana — Essential Smart Living Package (₹1,49,999). Share your details and our team will prepare your final quotation.",
  note: "GST treatment to be confirmed in final quotation.",
  fields: {
    nameLabel: "Full Name",
    namePlaceholder: "Enter your name",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+91 98XXX XXXXX",
    cityLabel: "City / Location",
    cityPlaceholder: "e.g., Hyderabad, Bengaluru, Pune",
    notesLabel: "Home Details (Optional)",
    notesPlaceholder: "2BHK / 3BHK / Villa, preferred timeline",
  },
  submitLabel: "Submit Quote Request",
  submittingLabel: "Submitting...",
  successTitle: "Quotation request recorded",
  successMessage:
    "Thank you. Your inquiry for Mentneo Gahana (Basic Smart Home Automation — ₹1,49,999) has been sent to chgroup22@gmail.com. Final GST treatment and installation scheduling will be shared in your quotation.",
};
