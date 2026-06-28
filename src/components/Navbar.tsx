/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Camera, Menu, X, Calendar } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenMyBookings: () => void;
  bookingCount: number;
}

export default function Navbar({ onNavigate, onOpenMyBookings, bookingCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Beranda', id: 'beranda' },
    { label: 'Portofolio', id: 'portofolio' },
    { label: 'Layanan & Harga', id: 'layanan' },
    { label: 'Ulasan', id: 'ulasan' },
    { label: 'FAQ', id: 'faq' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-18 items-center">
          {/* Logo */}
          <div 
            onClick={() => handleItemClick('beranda')}
            className="flex items-center gap-2.5 cursor-pointer group"
            id="nav-logo"
          >
            <div className="p-2 bg-blue-600 rounded-xl text-white shadow-md shadow-blue-100 group-hover:bg-blue-700 transition-colors duration-300">
              <Camera className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-slate-900 leading-none">
                Karsa <span className="text-blue-600">Lensa</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-0.5">
                Studio Fotografi
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className="font-sans text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200 cursor-pointer"
                id={`nav-link-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenMyBookings}
              className="relative px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50/70 rounded-xl transition-all cursor-pointer flex items-center gap-2"
              id="nav-my-bookings-btn"
            >
              Pesanan Saya
              {bookingCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-medium text-white animate-pulse">
                  {bookingCount}
                </span>
              )}
            </button>
            <button
              onClick={() => handleItemClick('layanan')}
              className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 hover:scale-[1.02] active:scale-95 shadow-md shadow-slate-200/50 transition-all cursor-pointer flex items-center gap-2"
              id="nav-cta-booking"
            >
              <Calendar className="w-4 h-4" />
              Booking Sekarang
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            {bookingCount > 0 && (
              <button
                onClick={onOpenMyBookings}
                className="relative p-2 text-slate-600 hover:text-blue-600"
                id="nav-mobile-bookings-indicator"
              >
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[9px] font-medium text-white">
                  {bookingCount}
                </span>
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-50 focus:outline-none"
              id="nav-mobile-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200/60" id="nav-mobile-menu">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className="block w-full text-left px-4 py-2.5 rounded-xl font-sans text-base font-medium text-slate-700 hover:bg-blue-50/50 hover:text-blue-600 transition-all"
                id={`nav-mobile-link-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-slate-100 px-4 space-y-2.5">
              <button
                onClick={() => {
                  onOpenMyBookings();
                  setIsOpen(false);
                }}
                className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50"
                id="nav-mobile-my-bookings"
              >
                <span>Pesanan Saya</span>
                {bookingCount > 0 && (
                  <span className="px-2.5 py-0.5 bg-blue-600 text-xs font-semibold text-white rounded-full">
                    {bookingCount} Pesanan
                  </span>
                )}
              </button>
              <button
                onClick={() => handleItemClick('layanan')}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-center shadow-lg shadow-slate-200/50 flex items-center justify-center gap-2"
                id="nav-mobile-cta"
              >
                <Calendar className="w-4 h-4" />
                Booking Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
