import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustHighlights from './components/TrustHighlights';
import About from './components/About';
import Services from './components/Services';
import Materials from './components/Materials';
import WhyChooseUs from './components/WhyChooseUs';
import WorkProcess from './components/WorkProcess';
import OurWork from './components/OurWork';
import QuoteSection from './components/QuoteSection';
import WhatsappCTA from './components/WhatsappCTA';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import QuickQuoteModal from './components/QuickQuoteModal';
import AdminPortalModal from './components/AdminPortalModal';
import CustomerQuotationModal from './components/CustomerQuotationModal';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState(false);
  const [customerQuotationNo, setCustomerQuotationNo] = useState('');
  const [isCustomerQuotationModalOpen, setIsCustomerQuotationModalOpen] = useState(false);
  const [preselectedMaterial, setPreselectedMaterial] = useState('');
  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    const path = window.location.pathname;
    let qNum = '';
    if (path.includes('/quotation/')) {
      const parts = path.split('/quotation/');
      if (parts[1]) {
        qNum = decodeURIComponent(parts[1].split('/')[0].split('?')[0]);
      }
    }
    if (!qNum) {
      const params = new URLSearchParams(window.location.search);
      qNum = params.get('quote') || '';
    }

    if (qNum) {
      setCustomerQuotationNo(qNum);
      setIsCustomerQuotationModalOpen(true);
    }
  }, []);

  const handleSelectMaterialForQuote = (matName) => {
    setPreselectedMaterial(matName);
    const quoteElement = document.querySelector('#quote');
    if (quoteElement) {
      quoteElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsQuoteModalOpen(true);
    }
  };

  const handleSelectServiceForQuote = (serviceTitle) => {
    setPreselectedService(serviceTitle);
    const quoteElement = document.querySelector('#quote');
    if (quoteElement) {
      quoteElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsQuoteModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-orange-500 selection:text-white font-sans">
      
      {/* Header & Navigation */}
      <Navbar 
        onOpenQuoteModal={() => setIsQuoteModalOpen(true)} 
        onOpenPortal={() => setIsAdminPortalOpen(true)}
      />

      {/* Main Page Content */}
      <main>
        {/* 1. Hero Section */}
        <Hero onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />

        {/* 2. Trust Highlights */}
        <TrustHighlights />

        {/* 3. About Company */}
        <About />

        {/* 4. Services Grid */}
        <Services onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* 5. Materials Showcase */}
        <Materials onSelectMaterialForQuote={handleSelectMaterialForQuote} />

        {/* 6. Why Choose Us */}
        <WhyChooseUs />

        {/* 7. 5-Step Process */}
        <WorkProcess />

        {/* 8. Our Work Portfolio / Gallery */}
        <OurWork />

        {/* 9. Interactive Get a Quote Form */}
        <QuoteSection 
          preselectedMaterial={preselectedMaterial} 
          preselectedService={preselectedService} 
        />

        {/* 10. WhatsApp Direct Drawing CTA */}
        <WhatsappCTA />

        {/* 11. Contact & Map */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Quick Quote Modal */}
      <QuickQuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)} 
      />

      {/* Admin Portal Modal for CRM & Business Tracking */}
      <AdminPortalModal 
        isOpen={isAdminPortalOpen} 
        onClose={() => setIsAdminPortalOpen(false)} 
      />

      {/* Customer Online Quotation View & Accept/Reject Modal */}
      <CustomerQuotationModal
        quotationNumber={customerQuotationNo}
        isOpen={isCustomerQuotationModalOpen}
        onClose={() => setIsCustomerQuotationModalOpen(false)}
      />

    </div>
  );
}
