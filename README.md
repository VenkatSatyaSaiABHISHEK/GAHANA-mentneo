# Mentneo Gahana — Basic Smart Home Automation

Official single-page product website for **Mentneo Gahana** (*Essential Smart Living Package*).

## Tech Stack

- **React 19 + Vite**
- **Tailwind CSS**
- **Radix UI & shadcn/ui** primitives (`Button`, `Dialog`, `Switch`)
- **Embla Carousel** (`embla-carousel-react`) for the swipeable Tech Guide booklet
- **Framer Motion** (text reveal, word rotator, animated cutaway Smart House SVG, odometer pricing, phone mockup & section transitions)
- **GSAP + ScrollTrigger** (sticky split-screen synchronization, hairline row reveals, horizontal step scroll)
- **Lenis** (smooth scrolling synced with ScrollTrigger and manual scroll restoration)
- **Lucide React** (icons)
- **Space Grotesk & Inter** (`@fontsource/space-grotesk`, `@fontsource/inter`)

## Project Structure

```text
api/
  quotes.js                       # Zero-env Vercel serverless quote cache & chgroup22@gmail.com relay
public/
  favicon.svg
  images/
    hero-family-lights.webp
    fan-control.webp
    door-sensor.webp
    security-camera.webp
    technician-install.webp
    phone-dashboard.webp
src/
  data/content.js                 # All page copy, package details, guide messages, and pricing
  hooks/
    useLenis.js                   # Top-of-page scroll reset, Lenis + ScrollTrigger sync
    useReducedMotion.js           # prefers-reduced-motion media query hook
  components/
    common/
      SmartHouseScene.jsx         # GSAP-animated soft-3D cutaway Smart House
      InteractiveHouseSim.jsx     # Soft-3D live simulation synced with Mobile App
      SaraGlobe.jsx               # Monochrome rotating 3D dotted globe for Sara AI
      OdometerPrice.jsx           # Indian-formatted rolling digit odometer
      GahanaGuide.jsx             # Fixed bottom-right soft-3D Mascot + speech bubble
      GuideBooklet.jsx            # Bottom sheet with Embla swipeable navigation cards
      QuoteDialog.jsx             # Accessible quotation inquiry modal (Radix Dialog)
      ScrollTextReveal.jsx        # Scroll-linked word-by-word text reveal
      WordRotator.jsx             # Smooth phrase rotation with blur/slide
    ui/
      button.jsx
      dialog.jsx
      slider.jsx
      switch.jsx
    Navbar.jsx
    Hero.jsx
    WhatsIncluded.jsx
    NumberedFeatures.jsx
    HowItWorks.jsx
    AppShowcase.jsx
    NewProductsPromo.jsx
    Pricing.jsx
    FinalCTA.jsx
    ContactCard.jsx
    Footer.jsx
```

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
