import React, { useState, useEffect } from 'react';
import { getQuotationByTokenApi, getQuotationByNumberApi, acceptQuotationApi, rejectQuotationApi, recordAdvancePaymentApi } from '../services/api';

export default function CustomerQuotationModal({ quotationNumber, isOpen, onClose }) {
  const [quotation, setQuotation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (quotationNumber && isOpen) {
      loadQuotation();
    }
  }, [quotationNumber, isOpen]);

  const loadQuotation = async () => {
    setLoading(true);
    setError('');
    setActionSuccess('');
    try {
      let res = await getQuotationByTokenApi(quotationNumber);
      if (!res || !res.success || !res.data) {
        res = await getQuotationByNumberApi(quotationNumber);
      }
      if (res && res.success && res.data) {
        setQuotation(res.data);
      } else {
        setError('Quotation record not found.');
      }
    } catch (err) {
      setError(err.message || 'Failed to load quotation details.');
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async () => {
    if (!quotation) return;
    setIsSubmitting(true);
    setError('');
    try {
      const res = await acceptQuotationApi(quotation.id);
      if (res.success) {
        setQuotation(res.data);
        const adv = res.data.advanceAmount || 0;
        if (adv > 0 && !res.data.advancePaid) {
          setActionSuccess(`🎉 Quotation Accepted! Advance Payment Required: ₹${adv}`);
        } else {
          setActionSuccess('🎉 Quotation Accepted! Job Order generated and sent to workshop production.');
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to accept quotation.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePayAdvance = async () => {
    if (!quotation) return;
    setIsSubmitting(true);
    setError('');
    try {
      const payRef = 'PAY-ADV-' + Date.now();
      const res = await recordAdvancePaymentApi(quotation.id, payRef);
      if (res.success) {
        setQuotation(res.data);
        setActionSuccess('🎉 Advance Payment Completed & Verified! Job Order generated and sent to workshop production.');
      }
    } catch (err) {
      setError(err.message || 'Failed to process advance payment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReject = async () => {
    if (!quotation) return;
    if (!window.confirm('Are you sure you want to reject this quotation?')) return;
    setIsSubmitting(true);
    setError('');
    try {
      const res = await rejectQuotationApi(quotation.id);
      if (res.success) {
        setQuotation(res.data);
        setActionSuccess('Quotation Rejected');
      }
    } catch (err) {
      setError(err.message || 'Failed to reject quotation.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 relative shadow-2xl border border-slate-200 my-6">
        
        {/* Header */}
        <div className="flex justify-between items-start pb-4 border-b border-slate-200">
          <div>
            <span className="text-[10px] uppercase font-black tracking-widest text-red-600 bg-red-50 px-2.5 py-1 rounded">
              TEQBOT OFFICIAL QUOTATION
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-1">Quotation #{quotation?.quotationNumber || quotationNumber}</h2>
            <p className="text-xs text-slate-500">TeqBot Engineering Works | Near Photo Chungi, C.R.P.F Gate No. 1, Rampur, U.P.</p>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 font-bold text-xl p-1"
          >
            ✕
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-500 font-semibold">Loading Quotation Details...</div>
        ) : error ? (
          <div className="py-8 text-center text-xs text-red-600 bg-red-50 rounded-xl my-4 p-4 border border-red-200">
            {error}
          </div>
        ) : quotation ? (
          <div className="py-4 space-y-4 text-xs">

            {actionSuccess && (
              <div className="p-3.5 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 font-bold text-center">
                {actionSuccess}
              </div>
            )}

            {/* Status & Validity Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div>
                <span className="text-slate-500 font-semibold block text-[11px]">Quotation Status:</span>
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase mt-0.5 ${
                  quotation.status === 'ACCEPTED' ? 'bg-emerald-100 text-emerald-700' :
                  quotation.status === 'DECLINED' || quotation.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                  quotation.status === 'EXPIRED' ? 'bg-slate-200 text-slate-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  ● {quotation.status}
                </span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block text-[11px]">Validity Period:</span>
                <span className="font-bold text-slate-800">{quotation.validityDays || 15} Days</span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block text-[11px]">Delivery Timeline:</span>
                <span className="font-bold text-slate-800">{quotation.deliveryTimeline || '3-5 Working Days'}</span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block text-[11px]">Advance Required:</span>
                <span className="font-bold text-emerald-600 font-mono">₹{quotation.advanceAmount || 0}</span>
              </div>
            </div>

            {/* Customer Details */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Customer Details:</span>
              <p className="font-extrabold text-slate-900 text-sm">{quotation.customer?.fullName}</p>
              <p className="text-slate-600 font-medium">{quotation.customer?.companyName || 'Individual Customer'}</p>
              <p className="text-slate-500 font-mono">📞 {quotation.customer?.phone} | ✉️ {quotation.customer?.email}</p>
              {quotation.customer?.address && <p className="text-slate-500">📍 {quotation.customer?.address}</p>}
            </div>

            {/* Detailed Calculation Table */}
            <div className="space-y-2">
              <span className="font-extrabold text-slate-800 uppercase text-[10px] block">Itemized Cost & Calculation Breakdown:</span>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-100 font-bold text-slate-700 uppercase text-[10px]">
                    <tr>
                      <th className="p-2.5">Item Description</th>
                      <th className="p-2.5 text-center">Qty / Unit</th>
                      <th className="p-2.5 text-right">Unit Rate (₹)</th>
                      <th className="p-2.5 text-right">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y font-mono">
                    <tr>
                      <td className="p-2.5 font-sans font-bold text-slate-800">
                        {quotation.notes || 'CNC Laser Cutting Service'}
                      </td>
                      <td className="p-2.5 text-center font-bold text-slate-900">{quotation.quantity || 1} {quotation.unit || 'Pcs'}</td>
                      <td className="p-2.5 text-right text-slate-800">₹{quotation.unitRate || quotation.totalAmount}</td>
                      <td className="p-2.5 text-right font-bold text-slate-900">₹{quotation.itemAmount || (quotation.quantity * (quotation.unitRate || quotation.totalAmount))}</td>
                    </tr>
                    {quotation.materialCharges > 0 && (
                      <tr>
                        <td colSpan="3" className="p-2.5 font-sans text-slate-700">Raw Material Supply Charges</td>
                        <td className="p-2.5 text-right font-bold text-slate-900">₹{quotation.materialCharges}</td>
                      </tr>
                    )}
                    {quotation.cuttingCharges > 0 && (
                      <tr>
                        <td colSpan="3" className="p-2.5 font-sans text-slate-700">Machining & Cutting Charges</td>
                        <td className="p-2.5 text-right font-bold text-slate-900">₹{quotation.cuttingCharges}</td>
                      </tr>
                    )}
                    {quotation.additionalCharges > 0 && (
                      <tr>
                        <td colSpan="3" className="p-2.5 font-sans text-slate-700">Additional Charges (Freight/CAD/Bending)</td>
                        <td className="p-2.5 text-right font-bold text-slate-900">₹{quotation.additionalCharges}</td>
                      </tr>
                    )}
                    {quotation.discountAmount > 0 && (
                      <tr className="text-emerald-600 bg-emerald-50/50">
                        <td colSpan="3" className="p-2.5 font-sans font-bold">Special Customer Discount</td>
                        <td className="p-2.5 text-right font-bold">- ₹{quotation.discountAmount}</td>
                      </tr>
                    )}
                    {quotation.gstAmount > 0 && (
                      <tr className="text-slate-700 bg-slate-50">
                        <td colSpan="3" className="p-2.5 font-sans">GST Tax ({quotation.gstRate}%)</td>
                        <td className="p-2.5 text-right font-bold">₹{quotation.gstAmount}</td>
                      </tr>
                    )}
                    <tr className="bg-slate-900 text-white font-black text-sm">
                      <td colSpan="3" className="p-3 font-sans uppercase">Grand Total Amount</td>
                      <td className="p-3 text-right text-emerald-400">₹{quotation.totalAmount}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Payment Terms */}
            {quotation.paymentTerms && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-900">
                <span className="font-bold block text-[10px] uppercase">Payment Terms:</span>
                <p className="mt-0.5">{quotation.paymentTerms}</p>
              </div>
            )}

            {/* Customer Action Buttons */}
            <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-2 justify-end items-center">
              {quotation.status !== 'ACCEPTED' && quotation.status !== 'DECLINED' && quotation.status !== 'REJECTED' && quotation.status !== 'EXPIRED' ? (
                <>
                  <button
                    onClick={handleAccept}
                    disabled={isSubmitting}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-md text-xs disabled:opacity-50"
                  >
                    {isSubmitting ? 'Processing...' : 'ACCEPT QUOTATION'}
                  </button>
                  <button
                    onClick={handleReject}
                    disabled={isSubmitting}
                    className="px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-xl text-xs disabled:opacity-50"
                  >
                    REJECT QUOTATION
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-slate-600 font-bold text-xs">
                    Status: <span className="uppercase text-red-600 font-black">{quotation.status}</span>
                  </span>

                  {quotation.status === 'ACCEPTED' && quotation.advanceAmount > 0 && !quotation.advancePaid && (
                    <button
                      onClick={handlePayAdvance}
                      disabled={isSubmitting}
                      className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-black rounded-xl shadow-md text-xs disabled:opacity-50 animate-pulse"
                    >
                      {isSubmitting ? 'Processing Payment...' : `PROCEED TO ADVANCE PAYMENT (₹${quotation.advanceAmount})`}
                    </button>
                  )}
                </div>
              )}
              <button
                onClick={() => window.print()}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs"
              >
                🖨️ Print PDF
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs"
              >
                Close
              </button>
            </div>

          </div>
        ) : null}
      </div>
    </div>
  );
}
