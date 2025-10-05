import Navigation from "../components/Navigation.jsx";
import Footer from "../components/Footer.jsx";
import ContactIntroSection from "../components/ContactIntroSection.jsx";
import ContactInfoSection from "../components/ContactInfoSection.jsx";
import ContactHighlightsSection from "../components/ContactHighlightsSection.jsx";
import ContactCTASection from "../components/ContactCTASection.jsx";

function Contact() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <main className="flex flex-col">
        <ContactIntroSection />
        <div className="space-y-24">
          <ContactInfoSection />
          <ContactHighlightsSection />
        </div>
        <ContactCTASection />
      </main>
      <Footer />
    </div>
  );
}

export default Contact;
