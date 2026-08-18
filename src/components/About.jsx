import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { CheckCircle, HardHat, Phone, MapPin } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Company Vision & Overview */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider">
              <HardHat className="w-3.5 h-3.5 text-red-600" />
              <span>About Teqbot Engineering Works</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight font-heading">
              Premier CNC Laser Cutting & CNC Router Center in Rampur
            </h2>

            <p className="text-slate-600 leading-relaxed text-base">
              <strong className="text-slate-900 font-semibold">{siteConfig.companyName}</strong> (located near Photo Chungi, CRPF Gate No. 1, Rampur, U.P.) is a specialized manufacturing & cutting facility equipped with high-precision CNC Fiber Laser Cutting and heavy-duty CNC Router machinery.
            </p>

            <p className="text-slate-600 leading-relaxed text-base">
              We specialize in custom Steel Jali Cutting, Iron Jali Cutting, MDF Jali Cutting, 3D Door Carving, 3D Bed Carving, 3D Wall Panel Cutting, and high-precision CNC Router profile routing for homes, commercial interior projects, and architectural fabrications.
            </p>

            {/* Core Capability Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start space-x-3 p-3.5 rounded-lg bg-white border border-slate-200/80">
                <CheckCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">CNC Fiber Laser</h4>
                  <p className="text-xs text-slate-500 mt-0.5">High precision sheet metal & jali cutting</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3.5 rounded-lg bg-white border border-slate-200/80">
                <CheckCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Heavy CNC Router</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Wood, MDF, WPC & 3D Door carving</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3.5 rounded-lg bg-white border border-slate-200/80">
                <CheckCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Steel & Iron Jali</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Custom balcony, gate & window screens</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3.5 rounded-lg bg-white border border-slate-200/80">
                <CheckCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">3D Door & Wall Panel</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Deep relief carving & decorative patterns</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column - Visual Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white p-2">
              <img
                src="/images/jali-cutting.jpg"
                alt="Steel Jali & CNC Cutting at Teqbot Engineering Works"
                className="w-full h-80 sm:h-96 object-cover rounded-xl"
              />

              <div className="p-6 bg-slate-900 text-white rounded-xl mt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-red-600/20 text-red-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Visit Our Rampur Workshop</h4>
                    <p className="text-xs text-slate-400">Near Photo Chungi, CRPF Gate No. 1, Rampur</p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-xs transition-colors shrink-0"
                >
                  Contact Us
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
