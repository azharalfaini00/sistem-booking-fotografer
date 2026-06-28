/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Calendar, Clock, CreditCard, ShieldCheck, Phone, Check, Search, AlertCircle, Trash2 } from 'lucide-react';
import { Booking } from '../types';

interface MyBookingsProps {
  bookings: Booking[];
  onClose: () => void;
  onSelectBooking: (booking: Booking) => void; // Trigger simulated notification popup again
  onCancelBooking: (id: string) => void;
}

export default function MyBookings({
  bookings,
  onClose,
  onSelectBooking,
  onCancelBooking
}: MyBookingsProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const toRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <span className="px-2.5 py-1 bg-emerald-50 text-emerald-600 font-semibold text-xs rounded-full">Terkonfirmasi</span>;
      case 'completed':
        return <span className="px-2.5 py-1 bg-blue-50 text-blue-600 font-semibold text-xs rounded-full">Selesai</span>;
      case 'cancelled':
        return <span className="px-2.5 py-1 bg-red-50 text-red-500 font-semibold text-xs rounded-full">Dibatalkan</span>;
      default:
        return <span className="px-2.5 py-1 bg-amber-50 text-amber-500 font-semibold text-xs rounded-full">Menunggu DP</span>;
    }
  };

  const filteredBookings = bookings.filter(b => 
    b.referenceCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.packageTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/65 backdrop-blur-sm flex items-center justify-end" id="bookings-drawer-backdrop">
      <div 
        className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-slide-left"
        id="bookings-drawer-content"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200/60 flex items-center justify-between bg-white">
          <div className="flex flex-col text-left">
            <h2 className="font-display font-black text-xl text-slate-900">Daftar Booking Saya</h2>
            <p className="text-xs text-slate-400 mt-0.5">Pantau status reservasi & pelunasan Anda</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-50 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            id="close-bookings-drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        {bookings.length > 0 && (
          <div className="px-6 py-3 border-b border-slate-100 bg-slate-50/50">
            <div className="relative">
              <input
                type="text"
                placeholder="Cari berdasarkan nama atau kode booking..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white font-sans text-xs outline-none focus:border-blue-500 transition-all"
                id="search-booking-input"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        )}

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-slate-50/30">
          {bookings.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-16">
              <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl mb-4 shadow-sm">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-lg">Belum Ada Pemesanan</h3>
              <p className="text-xs text-slate-400 max-w-xs mt-1 leading-relaxed">
                Anda belum melakukan booking sesi fotografi. Pilih paket layanan di landing page untuk memesan jadwal.
              </p>
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="py-12 text-center text-slate-400 flex flex-col items-center justify-center">
              <AlertCircle className="w-7 h-7 text-slate-300 mb-2" />
              <p className="text-xs font-semibold">Hasil pencarian tidak ditemukan</p>
            </div>
          ) : (
            filteredBookings.map((b) => {
              const remainingAmount = b.price - b.dpAmount;
              
              return (
                <div
                  key={b.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 hover:shadow-md transition-shadow"
                  id={`booking-card-${b.referenceCode}`}
                >
                  {/* Card Header (Ref & Status) */}
                  <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">KODE BOOKING</span>
                      <span className="font-mono font-bold text-slate-900 text-sm tracking-tight">{b.referenceCode}</span>
                    </div>
                    {getStatusLabel(b.status)}
                  </div>

                  {/* Booking Package & Schedule */}
                  <div className="space-y-2 text-sm font-sans">
                    <h4 className="font-semibold text-slate-900 leading-snug">{b.packageTitle}</h4>
                    
                    <div className="flex items-center gap-2 text-slate-500 text-xs mt-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{b.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-xs mt-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{b.timeSlot}</span>
                    </div>
                  </div>

                  {/* Down Payment & Remaining Details */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5 text-xs font-sans">
                    <div className="flex justify-between items-center text-slate-500">
                      <span>Total Biaya</span>
                      <span className="font-semibold text-slate-800">{toRupiah(b.price)}</span>
                    </div>
                    <div className="flex justify-between items-center text-emerald-600 font-medium">
                      <span className="flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-500" strokeWidth={3} />
                        DP Lunas
                      </span>
                      <span>{toRupiah(b.dpAmount)}</span>
                    </div>
                    <div className="flex justify-between items-center text-amber-600 font-semibold pt-1 border-t border-dashed border-slate-200">
                      <span>Sisa Pelunasan di Tempat</span>
                      <span>{toRupiah(remainingAmount)}</span>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex gap-2 pt-2 text-xs font-sans">
                    <button
                      type="button"
                      onClick={() => onSelectBooking(b)}
                      className="flex-1 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center gap-1.5 border border-emerald-100 cursor-pointer"
                      id={`btn-simulate-wa-${b.referenceCode}`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Lihat Notif WA
                    </button>
                    {b.status !== 'cancelled' && (
                      <button
                        type="button"
                        onClick={() => onCancelBooking(b.id)}
                        className="p-2 rounded-xl border border-red-100 text-red-500 hover:bg-red-50/60 transition-colors cursor-pointer"
                        title="Batalkan Booking"
                        id={`btn-cancel-${b.referenceCode}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="p-6 border-t border-slate-100 bg-white text-center shrink-0">
          <p className="text-[10px] font-sans text-slate-400 leading-relaxed">
            Butuh bantuan terkait jadwal atau pergantian paket? Hubungi admin kami di <span className="font-bold text-blue-600">0812-3456-7890</span> (WhatsApp).
          </p>
        </div>
      </div>
    </div>
  );
}
