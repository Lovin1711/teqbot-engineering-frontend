import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { MessageSquare, Send, FileCode2, ArrowRight } from 'lucide-react';

export default function WhatsappCTA() {
  return (
    <section className="py-16 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      
      {/* Laser glow accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-emerald-500 to-orange-500"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-8 sm:p-12 backdrop-blur-sm flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="space-y-3 text-center md:text-left max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Instant WhatsApp Drawing Review</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Have a drawing ready?
            </h3>

            <p className="text-slate-300 text-base sm:text-lg">
              Send your DXF / DWG vector drawings and requirements directly on WhatsApp for an immediate quotation review.
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-base shadow-lg shadow-emerald-900/30 transition-all hover:scale-105"
            >
              <MessageSquare className="w-5 h-5 mr-3" />
              <span>Send on WhatsApp</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
