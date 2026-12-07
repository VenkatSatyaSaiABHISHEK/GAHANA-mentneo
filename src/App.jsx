import { useState } from "react";
import { useLenis } from "./hooks/useLenis";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { WhatsIncluded } from "./components/WhatsIncluded";
import { NumberedFeatures } from "./components/NumberedFeatures";
import { BrandFilm, BrandFilmModal } from "./components/BrandFilm";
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
  const [quoteHomeType, setQuoteHomeType] = useState("2BHK");
  const [quotePrefillNote, setQuotePrefillNote] = useState("");
  const [filmOpen, setFilmOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useLenis(reducedMotion);

  const openQuoteModal = (homeType = "2BHK", note = "") => {
    setQuoteHomeType(
      homeType === "3BHK" || homeType === "4BHK" ? homeType : "2BHK"
    );
    setQuotePrefillNote(typeof note === "string" ? note : "");
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar onOpenQuote={() => openQuoteModal("2BHK", "")} />

      <main>
        <Hero
          onOpenQuote={() => openQuoteModal("2BHK", "")}
          onOpenFilm={() => setFilmOpen(true)}
        />
        <WhatsIncluded />
        <NumberedFeatures />
        <BrandFilm pausedByModal={filmOpen} />
        <HowItWorks />
        <AppShowcase onOpenQuote={openQuoteModal} />
        <NewProductsPromo onOpenQuote={openQuoteModal} />
        <Pricing onOpenQuote={openQuoteModal} />
        <FinalCTA onOpenQuote={() => openQuoteModal("2BHK", "")} />
        <ContactCard />
      </main>

      <Footer />

      <GahanaGuide onOpenQuote={() => openQuoteModal("2BHK", "")} />

      <QuoteDialog
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
        prefillHomeType={quoteHomeType}
        prefillNote={quotePrefillNote}
      />

      <BrandFilmModal open={filmOpen} onOpenChange={setFilmOpen} />
    </div>
  );
}
