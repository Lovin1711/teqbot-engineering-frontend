import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { Target, Grid, Maximize2, ShieldCheck } from 'lucide-react';

export default function TrustHighlights() {
  const iconMap = {
    precision: Target,
    'jali-specialist': Grid,
    '3d-carving': Maximize2,
    quality: ShieldCheck,
  };

  return (
    <section className="py-12 bg-white border-y border-slate-200/80 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.highlights.map((highlight) => {
            const IconComponent = iconMap[highlight.id] || Target;
            return (
              <div
                key={highlight.id}
                className="bg-slate-50 p-6 rounded-xl border border-slate-200/70 hover:border-red-300 transition-all duration-300 hover:shadow-md group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-red-50 text-red-600 flex items-center justify-center mb-4 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 font-heading">
                    {highlight.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
