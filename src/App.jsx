import { useState } from "react";
import { useLenis } from "./hooks/useLenis";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { WhatsIncluded } from "./components/WhatsIncluded";
import { NumberedFeatures } from "./components/NumberedFeatures";
import { HowItWorks } from "./components/HowItWorks";
import { AppShowcase } from "./components/AppShowcase";
import { NewProductsPromo } from "./components/NewProductsPromo";
import { Pricing } from "./components/Pricing";
import { FinalCTA } from "./components/FinalCTA";
import { ContactCard } from "./components/ContactCard";
import { Footer } from "./components/Footer";
import { QuoteDialog } from "./components/common/QuoteDialog";
import { GahanaGuide } from "./components/common/GahanaGuide";

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quotePrefillNote, setQuotePrefillNote] = useState("");
  const reducedMotion = useReducedMotion();

  useLenis(reducedMotion);

  const openQuoteModal = (note) => {
    setQuotePrefillNote(typeof note === "string" ? note : "");
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar onOpenQuote={() => openQuoteModal("")} />

      <main>
        <Hero onOpenQuote={() => openQuoteModal("")} />
        <WhatsIncluded />
        <NumberedFeatures />
        <HowItWorks />
        <AppShowcase />
        <NewProductsPromo onOpenQuote={openQuoteModal} />
        <Pricing onOpenQuote={openQuoteModal} />
        <FinalCTA onOpenQuote={() => openQuoteModal("")} />
        <ContactCard />
      </main>

      <Footer />

      <GahanaGuide onOpenQuote={() => openQuoteModal("")} />

      <QuoteDialog
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
        prefillNote={quotePrefillNote}
      />
    </div>
  );
}
