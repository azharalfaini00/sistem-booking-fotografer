/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, Sparkles, Check, Info, FileText } from 'lucide-react';
import { Package, Booking } from '../types';

interface PaymentModalProps {
  selectedPackage: Package;
  selectedDate: string;
  selectedSlot: string;
  onClose: () => void;
  onSubmitBooking: (booking: Booking) => void;
}

export default function PaymentModal({
  selectedPackage,
  selectedDate,
  selectedSlot,
  onClose,
  onSubmitBooking
}: PaymentModalProps) {
  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bca' | 'mandiri' | 'gopay' | 'qris'>('qris');
  const [paymentType, setPaymentType] = useState<'dp' | 'lunas'>('dp');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Calculations
  const totalPrice = selectedPackage.price;
  const dpAmount = selectedPackage.dpAmount;
  const remainingOnSite = totalPrice - dpAmount;

  const toRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!name.trim()) errors.name = 'Nama lengkap wajib diisi';
    if (!phone.trim()) {
      errors.phone = 'Nomor WhatsApp wajib diisi';
    } else if (!/^[0-9+]{9,15}$/.test(phone.replace(/\s+/g, ''))) {
      errors.phone = 'Nomor WhatsApp tidak valid (minimal 9-15 digit)';
    }
    if (!email.trim()) {
      errors.email = 'Alamat email wajib diisi';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Alamat email tidak valid';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate online gateway processing delay
    setTimeout(() => {
      // Create final booking object
      const refCode = `KL-${Math.floor(100000 + Math.random() * 900000)}`;
      const newBooking: Booking = {
        id: `book-${Date.now()}`,
        clientName: name,
        clientPhone: phone,
        clientEmail: email,
        category: selectedPackage.category,
        packageId: selectedPackage.id,
        packageTitle: selectedPackage.title,
        price: totalPrice,
        dpAmount: dpAmount,
        date: selectedDate,
        timeSlot: selectedSlot,
        dpPaid: true,
        paymentMethod: paymentMethod,
        status: 'confirmed',
        notes: notes,
        referenceCode: refCode,
        createdAt: new Date().toISOString()
      };

      onSubmitBooking(newBooking);
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-950/65 backdrop-blur-sm flex items-center justify-center p-4" id="checkout-modal-backdrop">
      <div 
        className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[92vh]"
        id="checkout-modal-content"
      >
        {/* Left Side: Summary & Pricing Details */}
        <div className="w-full md:w-5/12 bg-gray-50 border-r border-gray-100 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-xs font-mono font-bold tracking-widest text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase">
                Ringkasan Booking
              </span>
            </div>

            {/* Package Header */}
            <div className="mb-6">
              <h3 className="font-display font-bold text-xl text-gray-950">{selectedPackage.title}</h3>
              <p className="text-xs font-sans text-gray-500 mt-1">{selectedPackage.description}</p>
            </div>

            {/* Booking Details List */}
            <div className="space-y-3.5 mb-6">
              <div className="flex justify-between items-center py-2.5 border-b border-gray-200/60 text-sm font-sans">
                <span className="text-gray-400 font-medium">Kategori</span>
                <span className="font-semibold text-gray-800 capitalize">{selectedPackage.category} photography</span>
              </div>
              <div className="flex justify-between items-center py-2.5 border-b border-gray-200/60 text-sm font-sans">
                <span className="text-gray-400 font-medium">Tanggal Sesi</span>
                <span className="font-semibold text-indigo-600">{selectedDate}</span>
              </div>
              <div className="flex justify-between items-center py-2.5 border-b border-gray-200/60 text-sm font-sans">
                <span className="text-gray-400 font-medium">Slot Waktu</span>
                <span className="font-semibold text-gray-800">{selectedSlot}</span>
              </div>
              <div className="flex justify-between items-center py-2.5 border-b border-gray-200/60 text-sm font-sans">
                <span className="text-gray-400 font-medium">Durasi</span>
                <span className="font-semibold text-gray-800">{selectedPackage.duration}</span>
              </div>
            </div>

            {/* Detailed Pricing Breakdown */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-sm space-y-2.5 mb-6">
              <div className="flex justify-between items-center text-sm font-sans">
                <span className="text-gray-500">Harga Total Layanan</span>
                <span className="font-semibold text-gray-800">{toRupiah(totalPrice)}</span>
              </div>
              
              <div className="flex justify-between items-center text-sm font-sans text-emerald-600 py-1.5 border-t border-dashed border-gray-100">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  DP Tanda Jadi (Bayar Sekarang)
                </span>
                <span className="font-bold">{toRupiah(dpAmount)}</span>
              </div>

              <div className="flex justify-between items-center text-sm font-sans text-amber-600 pt-1.5 border-t border-gray-100">
                <span className="flex items-center gap-1.5 font-medium">
                  <Info className="w-4 h-4" />
                  Sisa Pelunasan (Di Tempat)
                </span>
                <span className="font-bold">{toRupiah(remainingOnSite)}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200/80">
            <div className="flex items-center gap-2.5 text-[11px] text-gray-500 font-sans leading-relaxed">
              <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" />
              <span>
                Pembayaran DP aman secara online. Pelunasan dapat dilakukan langsung di tempat saat hari pemotretan (Cash/QRIS/Transfer).
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Booking Form & Simulated Payment */}
        <form onSubmit={handlePay} className="flex-1 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[92vh] md:max-h-none">
          <div>
            {/* Header with Close Button */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="font-display font-bold text-2xl text-gray-950">Isi Form & Selesaikan DP</h2>
                <p className="text-sm text-gray-500 mt-1">Lengkapi data diri Anda untuk booking tanggal ini.</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
                id="close-checkout-btn"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Client Inputs */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 font-sans">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Amanda Riski"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formErrors.name) setFormErrors({ ...formErrors, name: '' });
                  }}
                  className={`w-full px-4 py-3 rounded-xl border font-sans text-sm outline-none transition-all ${
                    formErrors.name ? 'border-red-400 focus:ring-2 focus:ring-red-100 bg-red-50/10' : 'border-gray-200 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100'
                  }`}
                  id="checkout-input-name"
                />
                {formErrors.name && <p className="text-xs text-red-500 mt-1 font-medium">{formErrors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 font-sans">
                    Nomor WhatsApp *
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 08123456789"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (formErrors.phone) setFormErrors({ ...formErrors, phone: '' });
                    }}
                    className={`w-full px-4 py-3 rounded-xl border font-sans text-sm outline-none transition-all ${
                      formErrors.phone ? 'border-red-400 focus:ring-2 focus:ring-red-100 bg-red-50/10' : 'border-gray-200 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100'
                    }`}
                    id="checkout-input-phone"
                  />
                  {formErrors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{formErrors.phone}</p>}
                  <span className="text-[10px] font-sans text-gray-400 mt-0.5 block">Notifikasi booking otomatis akan dikirim ke nomor ini</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 font-sans">
                    Alamat Email *
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. amanda@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formErrors.email) setFormErrors({ ...formErrors, email: '' });
                    }}
                    className={`w-full px-4 py-3 rounded-xl border font-sans text-sm outline-none transition-all ${
                      formErrors.email ? 'border-red-400 focus:ring-2 focus:ring-red-100 bg-red-50/10' : 'border-gray-200 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100'
                    }`}
                    id="checkout-input-email"
                  />
                  {formErrors.email && <p className="text-xs text-red-500 mt-1 font-medium">{formErrors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 font-sans">
                  Catatan Khusus / Permintaan Konsep (Opsional)
                </label>
                <textarea
                  placeholder="Tuliskan jika ada kebutuhan kostum, tema warna, atau lokasi outdoor spesifik yang diinginkan..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 font-sans text-sm outline-none focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100 resize-none transition-all"
                  id="checkout-input-notes"
                ></textarea>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2.5 font-sans">
                Pilih Channel Pembayaran Online (Untuk DP)
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" id="checkout-payment-grid">
                {[
                  { id: 'qris', name: 'QRIS', desc: 'Semua E-Wallet' },
                  { id: 'gopay', name: 'GoPay', desc: 'Instant App' },
                  { id: 'bca', name: 'BCA', desc: 'Transfer Bank' },
                  { id: 'mandiri', name: 'Mandiri', desc: 'Transfer Bank' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPaymentMethod(item.id as any)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      paymentMethod === item.id
                        ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-500 ring-offset-1'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    id={`pay-method-${item.id}`}
                  >
                    <span className="block font-bold text-sm text-gray-900 leading-none">{item.name}</span>
                    <span className="block text-[9px] font-medium text-gray-400 mt-1">{item.desc}</span>
                  </button>
                ))}
              </div>

              {/* Dynamic Simulated Payment Info */}
              <div className="mt-3.5 p-3.5 bg-gray-50 rounded-2xl border border-gray-200/60 flex items-center gap-4">
                {paymentMethod === 'qris' && (
                  <>
                    <div className="h-14 w-14 bg-white border border-gray-200 rounded-lg flex items-center justify-center font-mono text-[9px] font-bold shrink-0 text-center text-gray-700 leading-none p-1 shadow-xs">
                      [QRIS CODE]
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-800 block">QRIS GPN Bersatu</span>
                      <span className="text-[10px] text-gray-400 block mt-0.5 font-sans">Scan kode QRIS ini menggunakan aplikasi ShopeePay, GoPay, OVO, Dana, LinkAja atau M-Banking Anda.</span>
                    </div>
                  </>
                )}
                {paymentMethod === 'gopay' && (
                  <>
                    <div className="h-10 px-2.5 bg-indigo-50 text-indigo-700 rounded-lg font-display font-bold text-sm flex items-center justify-center shrink-0">
                      GoPay
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-800 block">Sistem GoPay Click & Pay</span>
                      <span className="text-[10px] text-gray-400 block mt-0.5 font-sans">Aplikasi Gojek akan otomatis terbuka untuk menyelesaikan pembayaran secara instan setelah konfirmasi.</span>
                    </div>
                  </>
                )}
                {paymentMethod === 'bca' && (
                  <div>
                    <span className="text-xs font-bold text-gray-800 block">Virtual Account BCA: <span className="text-indigo-600 font-mono">8160 8123 4567 89</span></span>
                    <span className="text-[10px] text-gray-400 block mt-0.5 font-sans">An. Karsa Lensa Studio. Transfer sesuai nominal DP hingga 3 digit terakhir. Verifikasi instan otomatis.</span>
                  </div>
                )}
                {paymentMethod === 'mandiri' && (
                  <div>
                    <span className="text-xs font-bold text-gray-800 block">Mandiri VA: <span className="text-indigo-600 font-mono">1370 0012 34567</span></span>
                    <span className="text-[10px] text-gray-400 block mt-0.5 font-sans">An. Karsa Lensa Studio. Transfer dari Livin atau ATM Mandiri Anda. Verifikasi instan otomatis.</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="flex flex-col text-left w-full sm:w-auto">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest leading-none mb-1">Jumlah Dibayar Sekarang</span>
              <span className="text-2xl font-display font-black text-indigo-600 leading-none">{toRupiah(dpAmount)}</span>
              <span className="text-[10px] font-sans text-gray-500 mt-1">Sisa Pelunasan {toRupiah(remainingOnSite)} dibayar di tempat</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-100 cursor-pointer ${
                isSubmitting ? 'opacity-80 cursor-wait' : ''
              }`}
              id="confirm-checkout-submit"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Memproses Pembayaran...</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5" />
                  <span>Bayar DP & Konfirmasi Booking</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
