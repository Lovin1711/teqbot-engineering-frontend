import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { Phone, Mail, MapPin, Clock, Navigation, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider">
            <Phone className="w-3.5 h-3.5 text-red-600" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Contact Teqbot Engineering Works
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Reach out to our engineering team for queries, workshop visits, or technical file evaluations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            
            {/* Phone */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone Support</h4>
                <div className="flex flex-col space-y-1">
                  <a
                    href={`tel:${siteConfig.contact.primaryPhone}`}
                    className="font-bold text-slate-900 hover:text-red-600 transition-colors text-base sm:text-lg block"
                  >
                    {siteConfig.contact.primaryPhoneDisplay}
                  </a>
                  <a
                    href={`tel:${siteConfig.contact.secondaryPhone}`}
                    className="font-bold text-slate-900 hover:text-red-600 transition-colors text-base sm:text-lg block"
                  >
                    {siteConfig.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Email Inquiry</h4>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-bold text-slate-900 hover:text-red-600 transition-colors text-base sm:text-lg break-all block"
                >
                  {siteConfig.contact.email}
                </a>
                <p className="text-xs text-slate-500">Send an email for custom quotes</p>
              </div>
            </div>

            {/* Address */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Factory / Workshop Location</h4>
                <p className="font-bold text-slate-900 text-sm leading-relaxed">{siteConfig.contact.address}</p>
                <p className="text-xs text-slate-500">Rampur, Uttar Pradesh</p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Operating Hours</h4>
                <p className="font-bold text-slate-900 text-sm">{siteConfig.contact.workingHours}</p>
              </div>
            </div>

          </div>

          {/* Map Frame */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-3 shadow-md flex flex-col justify-between overflow-hidden">
            <div className="relative w-full h-[340px] sm:h-[400px] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
              <iframe
                title="Teqbot Engineering Works Location Map"
                src={siteConfig.contact.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600">
                <Navigation className="w-4 h-4 text-red-600" />
                <span>Visit our Rampur CNC & Laser Workshop</span>
              </div>
              <a
                href={siteConfig.contact.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-bold text-red-600 hover:text-red-700 space-x-1"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
