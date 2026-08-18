import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { FileText, MessageSquare, ArrowRight, Zap, CheckCircle2, Phone, MapPin } from 'lucide-react';

export default function Hero({ onOpenQuoteModal }) {
  const handleScrollToQuote = (e) => {
    e.preventDefault();
    const element = document.querySelector('#quote');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      onOpenQuoteModal();
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-tech-grid bg-gradient-industrial overflow-hidden">
      {/* Subtle background red ambient light glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Location & Brand Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-red-600" />
              <span>Rampur, Uttar Pradesh — Precision CNC & Laser Center</span>
            </div>

            {/* Official Requested Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.12] tracking-tight font-heading">
              Precision CNC Laser Cutting for <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-amber-500 to-red-700">Every Requirement</span>
            </h1>

            {/* Supporting Text tailored to Teqbot's actual services */}
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal max-w-2xl">
              Teqbot Engineering Works provides high-precision CNC Fiber Laser Cutting, Steel & Iron Jali Cutting, MDF Jali Cutting, 3D Door & Wall Panel Carving, and heavy CNC Router Services.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto pt-2">
              <button
                onClick={handleScrollToQuote}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-base shadow-lg shadow-red-600/25 active:scale-[0.99] transition-all"
              >
                <FileText className="w-5 h-5 mr-2" />
                Get a Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>

              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-slate-900 text-white font-bold text-base shadow-md hover:bg-slate-800 transition-all border border-slate-800"
              >
                <MessageSquare className="w-5 h-5 mr-2 text-emerald-400" />
                Talk on WhatsApp
              </a>
            </div>

            {/* Quick Phone Links Bar */}
            <div className="pt-6 border-t border-slate-200/80 w-full flex flex-wrap gap-6 items-center">
              <a
                href={`tel:${siteConfig.contact.primaryPhone}`}
                className="flex items-center space-x-2 text-sm font-bold text-slate-800 hover:text-red-600 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-500" />
                <span>Call: {siteConfig.contact.primaryPhoneDisplay}</span>
              </a>

              <a
                href={`tel:${siteConfig.contact.secondaryPhone}`}
                className="flex items-center space-x-2 text-sm font-bold text-slate-800 hover:text-red-600 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-500" />
                <span>Call: {siteConfig.contact.secondaryPhoneDisplay}</span>
              </a>
            </div>

          </div>

          {/* Right Visual Image Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 group">
              <img
                src="/images/hero-laser.jpg"
                alt="CNC Fiber Laser Cutting Machine at Teqbot Engineering Works"
                className="w-full h-[360px] sm:h-[440px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay Badge */}
              <div className="absolute top-4 right-4 bg-slate-900/85 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-700 flex items-center space-x-1.5 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                <span>Active CNC Operations</span>
              </div>

              {/* Bottom Feature Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 overflow-hidden flex items-center justify-center p-1">
                    <img src="/images/logo.png" alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Teqbot Engineering</h4>
                    <p className="text-xs text-slate-500">Laser & Router Cutting</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-red-600 uppercase tracking-wider block">Rampur, U.P.</span>
                  <span className="text-[11px] text-slate-500">CRPF Colony</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
