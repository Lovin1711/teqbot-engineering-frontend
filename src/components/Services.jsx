import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { Flame, Shield, Layers, Grid, Maximize, Layout, Settings, ArrowRight, Check } from 'lucide-react';

export default function Services({ onSelectServiceForQuote }) {
  const iconMap = {
    Flame: Flame,
    Shield: Shield,
    Layers: Layers,
    Grid: Grid,
    Maximize: Maximize,
    Layout: Layout,
    Settings: Settings,
  };

  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 text-red-600" />
            <span>Official Service Listing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Our CNC Laser & Router Cutting Services
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            High-precision metal laser cutting, architectural jali design, 3D door carving, and CNC router solutions.
          </p>
        </div>

        {/* Service Cards Grid (8 Official Services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service) => {
            const IconComponent = iconMap[service.icon] || Flame;
            return (
              <div
                key={service.id}
                className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/80 shadow-card-hover flex flex-col justify-between group"
              >
                <div>
                  {/* Card Image */}
                  <div className="relative h-44 overflow-hidden bg-slate-200">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                    <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-white/95 backdrop-blur-sm text-red-600 flex items-center justify-center shadow-md">
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 font-heading group-hover:text-red-600 transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <div className="pt-2 space-y-1.5 border-t border-slate-200/70">
                      {service.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center text-[11px] font-semibold text-slate-700">
                          <Check className="w-3.5 h-3.5 text-red-600 mr-1.5 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="px-5 pb-5 pt-2">
                  <button
                    onClick={() => onSelectServiceForQuote(service.title)}
                    className="w-full inline-flex items-center justify-center px-3 py-2 rounded-lg bg-slate-900 hover:bg-red-600 text-white font-semibold text-[11px] tracking-wider uppercase transition-all duration-200 group-hover:shadow-md"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
