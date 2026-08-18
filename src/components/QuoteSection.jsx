import React, { useState, useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';
import { submitQuoteRequestApi } from '../services/api';
import { FileText, Upload, CheckCircle2, AlertCircle, Send, FileCheck2, ArrowRight } from 'lucide-react';

export default function QuoteSection({ preselectedMaterial, preselectedService }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    material: 'Mild Steel (MS)',
    thickness: '1.0 mm - 3.0 mm',
    quantity: '10',
    notes: '',
  });

  const [uploadedFile, setUploadedFile] = useState(null);
  const [rawFileObject, setRawFileObject] = useState(null);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(null);

  useEffect(() => {
    if (preselectedMaterial) {
      setFormData(prev => ({ ...prev, material: preselectedMaterial }));
    }
  }, [preselectedMaterial]);

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, notes: `Inquiry for Service: ${preselectedService}` }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setRawFileObject(file);
      setUploadedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone Number is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const quoteData = {
        name: formData.name,
        company: formData.company,
        phone: formData.phone,
        email: formData.email,
        material: formData.material,
        thickness: formData.thickness,
        quantity: parseInt(formData.quantity, 10) || 1,
        notes: formData.notes,
      };

      const result = await submitQuoteRequestApi(quoteData, rawFileObject);
      
      if (result && result.success && result.data) {
        const refId = `TEQ-${result.data.id}`;
        setSubmitSuccess({
          refId,
          name: formData.name,
          material: formData.material,
          thickness: formData.thickness,
        });

        // Reset form
        setFormData({
          name: '',
          company: '',
          phone: '',
          email: '',
          material: 'Mild Steel (MS)',
          thickness: '1.0 mm - 3.0 mm',
          quantity: '10',
          notes: '',
        });
        setUploadedFile(null);
        setRawFileObject(null);
      } else {
        throw new Error(result.message || 'Failed to submit quote request.');
      }
    } catch (err) {
      setApiError(err.message || 'Failed to connect to backend server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="quote" className="py-20 bg-white relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Instructions & Benefits */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5 text-orange-600" />
              <span>Instant Drawing Quotation</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
              Request a Custom Laser Cutting Quote
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              Submit your CAD vector drawing (DXF, DWG, STEP, or PDF) along with your material and quantity requirements. Our engineering team will calculate optimal nesting and send a transparent quote.
            </p>

            {/* Supported Vector Formats */}
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Supported Vector & CAD Formats</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white border border-slate-200 rounded font-mono text-xs font-bold text-slate-800">.DXF</span>
                <span className="px-3 py-1 bg-white border border-slate-200 rounded font-mono text-xs font-bold text-slate-800">.DWG</span>
                <span className="px-3 py-1 bg-white border border-slate-200 rounded font-mono text-xs font-bold text-slate-800">.STEP</span>
                <span className="px-3 py-1 bg-white border border-slate-200 rounded font-mono text-xs font-bold text-slate-800">.IGES</span>
                <span className="px-3 py-1 bg-white border border-slate-200 rounded font-mono text-xs font-bold text-slate-800">.PDF</span>
              </div>
            </div>

            {/* Fast Quote Highlights */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">1:1 Scale Vector Drawing Verification</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">Material Yield Optimization & Scrap Reduction</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">Clear Itemized Cost per Component</span>
              </div>
            </div>

          </div>

          {/* Right Column: Quote Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xl">
              
              {submitSuccess ? (
                <div className="text-center py-8 space-y-6 animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest block">
                      Database Saved Reference ID: <strong className="text-red-600 text-sm">{submitSuccess.refId}</strong>
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900 font-heading">
                      Quotation Request Saved in MySQL!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you <strong className="text-slate-900">{submitSuccess.name}</strong>. Your request has been saved in TeqBot database. Our team is reviewing your {submitSuccess.material} ({submitSuccess.thickness}) requirements.
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-slate-200 text-xs text-slate-500 max-w-md mx-auto">
                    Your inquiry is now visible in the Admin Portal under Quotations / Inbound Requests.
                  </div>

                  <button
                    onClick={() => setSubmitSuccess(null)}
                    className="inline-flex items-center px-6 py-2.5 rounded-lg bg-orange-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-orange-700 transition-colors"
                  >
                    Submit Another Quote Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {apiError && (
                    <div className="p-3 text-xs bg-red-100 text-red-700 rounded-xl border border-red-200">
                      {apiError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Rahul Sharma"
                        className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                          errors.name ? 'border-red-400 focus:ring-red-300' : 'border-slate-300 focus:ring-orange-500/30 focus:border-orange-500'
                        }`}
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    {/* Company Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Apex Engineering Ltd."
                        className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Phone / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 99173 81455"
                        className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                          errors.phone ? 'border-red-400 focus:ring-red-300' : 'border-slate-300 focus:ring-red-500/30 focus:border-red-500'
                        }`}
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Lovinkhan1711@gmail.com"
                        className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                          errors.email ? 'border-red-400 focus:ring-red-300' : 'border-slate-300 focus:ring-red-500/30 focus:border-red-500'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {/* Material */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Material
                      </label>
                      <select
                        name="material"
                        value={formData.material}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-all"
                      >
                        <option value="Mild Steel & Iron">Mild Steel & Iron</option>
                        <option value="Stainless Steel (SS)">Stainless Steel (SS)</option>
                        <option value="Aluminium">Aluminium</option>
                        <option value="Wood & MDF">Wood & MDF</option>
                      </select>
                    </div>

                    {/* Thickness */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Thickness (mm)
                      </label>
                      <select
                        name="thickness"
                        value={formData.thickness}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-all"
                      >
                        <option value="1mm-3mm">1mm–3mm</option>
                        <option value="3mm-6mm">3mm–6mm</option>
                        <option value="6mm-10mm">6mm–10mm</option>
                        <option value="> 10mm">&gt; 10mm</option>
                      </select>
                    </div>

                    {/* Quantity */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Quantity (Pcs)
                      </label>
                      <input
                        type="number"
                        name="quantity"
                        min="1"
                        value={formData.quantity}
                        onChange={handleChange}
                        placeholder="10"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Notes / Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Requirement Details / Dimensions
                    </label>
                    <textarea
                      name="notes"
                      rows="3"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Specify material grade, edge finish requirement, tolerances, or custom bending needs..."
                      className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-all"
                    ></textarea>
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Attach Vector CAD File (.DXF, .DWG, .PDF, .STEP)
                    </label>
                    <div className="border-2 border-dashed border-slate-300 hover:border-red-500 bg-white rounded-xl p-6 text-center cursor-pointer transition-colors relative">
                      <input
                        type="file"
                        onChange={handleFileChange}
                        accept=".dxf,.dwg,.pdf,.step,.zip,.rar,.png,.jpg"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      {uploadedFile ? (
                        <div className="flex items-center justify-center space-x-3 text-emerald-600">
                          <FileCheck2 className="w-6 h-6" />
                          <span className="text-sm font-bold">{uploadedFile.name} ({uploadedFile.size})</span>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                          <p className="text-sm font-semibold text-slate-700">
                            Click or drag drawing files here to attach
                          </p>
                          <p className="text-xs text-slate-400">
                            Supports .dxf, .dwg, .pdf, .step, .zip (Max 25MB)
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold text-base shadow-lg shadow-red-500/25 transition-all disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span>Saving Request to Database...</span>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        <span>Request a Quote</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
