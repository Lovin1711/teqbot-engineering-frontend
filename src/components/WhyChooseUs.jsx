import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { Target, Grid, Cpu, Sliders, DollarSign, ShieldCheck, CheckCircle } from 'lucide-react';

export default function WhyChooseUs() {
  const icons = [Target, Grid, Cpu, Sliders, DollarSign, ShieldCheck];

  return (
    <section id="why-us" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider">
            <CheckCircle className="w-3.5 h-3.5 text-red-600" />
            <span>Industrial Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Why Choose Teqbot Engineering Works
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            We focus on cutting precision, jali design fidelity, 3D relief quality, and reliable execution.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.whyChooseUs.map((item, index) => {
            const IconComponent = icons[index % icons.length];
            return (
              <div
                key={index}
                className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-red-300 transition-all duration-300 shadow-card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 font-heading">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
