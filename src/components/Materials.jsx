import React, { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { Layers, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export default function Materials({ onSelectMaterialForQuote }) {
  const [activeTab, setActiveTab] = useState(siteConfig.materials[0].id);

  const selectedMaterial = siteConfig.materials.find(m => m.id === activeTab) || siteConfig.materials[0];

  return (
    <section id="materials" className="py-20 bg-slate-50 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-red-600" />
            <span>Material Versatility</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Supported Materials & Cutting Options
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            We cut and carve a wide range of metals, timber, MDF, and composite sheets.
          </p>
        </div>

        {/* Material Selection Tabs */}
        <div className="flex justify-center mb-10 overflow-x-auto pb-2">
          <div className="inline-flex p-1.5 rounded-xl bg-slate-200/80 space-x-2 max-w-full">
            {siteConfig.materials.map((mat) => (
              <button
                key={mat.id}
                onClick={() => setActiveTab(mat.id)}
                className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === mat.id
                    ? 'bg-red-600 text-white shadow-md'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-300/60'
                }`}
              >
                {mat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Material Detail Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-lg max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-mono font-bold text-red-600 tracking-wider uppercase px-2.5 py-1 rounded bg-red-50 inline-block mb-2">
                  Types: {selectedMaterial.code}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-heading">
                  {selectedMaterial.name}
                </h3>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {selectedMaterial.description}
              </p>

              {/* Key Benefits */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Key Advantages</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedMaterial.benefits.map((b, i) => (
                    <div key={i} className="flex items-center text-xs font-semibold text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-red-600 mr-2 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Typical Applications */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Common Applications</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedMaterial.applications.map((app, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-medium border border-slate-200">
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onSelectMaterialForQuote(selectedMaterial.name)}
                  className="inline-flex items-center px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-red-600 text-white font-semibold text-xs tracking-wider uppercase transition-colors"
                >
                  <span>Inquire for {selectedMaterial.name}</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>

            </div>

            {/* Right Side Visual Highlight */}
            <div className="md:col-span-5 flex flex-col justify-center items-center bg-slate-50 p-6 rounded-xl border border-slate-200/80">
              <div className="w-full text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 text-red-600 mx-auto flex items-center justify-center">
                  <Layers className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-slate-900 text-lg">{selectedMaterial.name}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Precision CNC laser cutting and router carving calibrated for clean edges and sharp geometric fidelity.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Capability Note */}
        <div className="mt-8 max-w-4xl mx-auto p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {siteConfig.materialCapabilityNote}
          </p>
        </div>

      </div>
    </section>
  );
}
