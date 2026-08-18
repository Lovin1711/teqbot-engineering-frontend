import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { FileUp, Layers, Calculator, Flame, PackageCheck, ArrowRight } from 'lucide-react';

export default function WorkProcess() {
  const stepIcons = [FileUp, Layers, Calculator, Flame, PackageCheck];

  return (
    <section id="process" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-slate-800 text-amber-400 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <span>Simple 5-Step Order Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
            How We Execute Your CNC & Laser Project
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From design drawing submission to precision cutting and final pickup.
          </p>
        </div>

        {/* Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {siteConfig.processSteps.map((item, index) => {
            const IconComp = stepIcons[index % stepIcons.length];
            return (
              <div
                key={item.step}
                className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/80 hover:border-red-500 transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-black font-heading text-red-500">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-slate-700 text-slate-300 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 font-heading">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {index < siteConfig.processSteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-slate-600">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
