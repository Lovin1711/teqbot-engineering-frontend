import React, { useState } from 'react';
import { submitQuoteRequestApi } from '../services/api';
import { X, Send, Upload, CheckCircle2, FileText, FileCheck2 } from 'lucide-react';

export default function QuickQuoteModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    material: 'Mild Steel & Iron',
    thickness: '1mm-3mm',
    quantity: '10',
    notes: '',
  });

  const [uploadedFile, setUploadedFile] = useState(null);
  const [rawFileObject, setRawFileObject] = useState(null);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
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
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setIsSubmitting(true);

    try {
      const quoteData = {
        name: formData.name,
        company: '',
        phone: formData.phone,
        email: formData.email,
        material: formData.material,
        thickness: formData.thickness,
        quantity: parseInt(formData.quantity, 10) || 1,
        notes: formData.notes,
      };

      const result = await submitQuoteRequestApi(quoteData, rawFileObject);

      if (result && result.success && result.data) {
        setSuccess(`TEQ-${result.data.id}`);
      } else {
        throw new Error(result.message || 'Failed to submit quote request.');
      }
    } catch (err) {
      setApiError(err.message || 'Failed to submit quote request to backend server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              Quote Request Saved in MySQL!
            </h3>
            <p className="text-xs text-slate-600">
              Database Reference ID: <strong className="text-red-600 font-mono text-sm">{success}</strong>. Our engineering team will examine your CAD drawing and revert back quickly.
            </p>
            <button
              onClick={() => {
                setSuccess(null);
                onClose();
              }}
              className="px-5 py-2.5 rounded-lg bg-orange-600 text-white font-semibold text-xs uppercase tracking-wider hover:bg-orange-700 transition-colors"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {apiError && (
              <div className="p-3 text-xs bg-red-100 text-red-700 rounded-lg border border-red-200">
                {apiError}
              </div>
            )}

            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-lg bg-orange-100 text-orange-600">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-heading">
                  Quick Quotation Request
                </h3>
                <p className="text-xs text-slate-500">Teqbot Engineering Works</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-red-500/30 focus:border-red-500 outline-none"
                />
                {errors.name && <p className="text-[11px] text-red-500 mt-0.5">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 99173 81455"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-red-500/30 focus:border-red-500 outline-none"
                />
                {errors.phone && <p className="text-[11px] text-red-500 mt-0.5">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Lovinkhan1711@gmail.com"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-red-500/30 focus:border-red-500 outline-none"
              />
              {errors.email && <p className="text-[11px] text-red-500 mt-0.5">{errors.email}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Material
                </label>
                <select
                  name="material"
                  value={formData.material}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs outline-none focus:border-red-500"
                >
                  <option value="Mild Steel & Iron">Mild Steel & Iron</option>
                  <option value="Stainless Steel (SS)">Stainless Steel (SS)</option>
                  <option value="Aluminium">Aluminium</option>
                  <option value="Wood & MDF">Wood & MDF</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Thickness
                </label>
                <select
                  name="thickness"
                  value={formData.thickness}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs outline-none focus:border-red-500"
                >
                  <option value="1mm-3mm">1mm–3mm</option>
                  <option value="3mm-6mm">3mm–6mm</option>
                  <option value="6mm-10mm">6mm–10mm</option>
                  <option value="> 10mm">&gt; 10mm</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Vector File (.DXF / .DWG / .PDF)
              </label>
              <div className="border border-dashed border-slate-300 bg-slate-50 rounded-lg p-3 text-center relative cursor-pointer hover:border-red-500">
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {uploadedFile ? (
                  <span className="text-xs font-bold text-emerald-600 flex items-center justify-center">
                    <FileCheck2 className="w-4 h-4 mr-1" /> {uploadedFile.name}
                  </span>
                ) : (
                  <span className="text-xs text-slate-500 flex items-center justify-center">
                    <Upload className="w-4 h-4 mr-1 text-slate-400" /> Upload DXF/DWG file
                  </span>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-colors"
            >
              {isSubmitting ? 'Saving to Database...' : 'Submit Quote Inquiry'}
            </button>

          </form>
        )}

      </div>
    </div>
  );
}
