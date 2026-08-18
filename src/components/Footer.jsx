import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { Flame, Phone, Mail, MapPin, MessageSquare, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Intro */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="flex items-center">
              <img
                src="/images/logo.png"
                alt="Teqbot Engineering Works Official Logo"
                className="h-12 w-auto object-contain"
              />
            </a>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              High-precision CNC Fiber Laser Cutting, Steel & Iron Jali Cutting, MDF Jali Cutting, 3D Door & Wall Panel Carving, and CNC Router Services.
            </p>

            <div className="pt-2">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Drawing Review: {siteConfig.contact.primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-red-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-red-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-red-400 transition-colors">Services</a></li>
              <li><a href="#materials" className="hover:text-red-400 transition-colors">Materials</a></li>
              <li><a href="#why-us" className="hover:text-red-400 transition-colors">Why Choose Us</a></li>
              <li><a href="#process" className="hover:text-red-400 transition-colors">5-Step Process</a></li>
              <li><a href="#gallery" className="hover:text-red-400 transition-colors">Our Work</a></li>
              <li><a href="#quote" className="hover:text-red-400 transition-colors">Get a Quote</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs">
              {siteConfig.services.map(s => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-red-400 transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Factory & Contact
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`tel:${siteConfig.contact.primaryPhone}`} className="hover:text-white transition-colors">{siteConfig.contact.primaryPhoneDisplay}</a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`tel:${siteConfig.contact.secondaryPhone}`} className="hover:text-white transition-colors">{siteConfig.contact.secondaryPhoneDisplay}</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</p>

          <div className="flex items-center space-x-6">
            <span>CNC Fiber Laser Cutting & Sheet Metal Solutions</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
