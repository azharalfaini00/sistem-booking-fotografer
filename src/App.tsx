/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Camera, Calendar, Clock, CreditCard, Sparkles, Phone, CheckCircle, 
  HelpCircle, MapPin, Mail, Instagram, ArrowRight, Star, Heart, Trophy, Box, ChevronRight, Check
} from 'lucide-react';

import Navbar from './components/Navbar';
import InteractiveCalendar from './components/InteractiveCalendar';
import PaymentModal from './components/PaymentModal';
import WhatsAppNotificationSimulator from './components/WhatsAppNotificationSimulator';
import PortfolioGallery from './components/PortfolioGallery';
import Testimonials from './components/Testimonials';
import MyBookings from './components/MyBookings';

import { PACKAGES, INITIAL_REVIEWS } from './data';
import { Package, Booking, Review, PhotographyCategory } from './types';

export default function App() {
  // State: Bookings (loaded from local storage)
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('karsa_lensa_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  // State: Reviews (loaded from local storage)
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('karsa_lensa_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // State: Active workflow selectors
  const [selectedCategory, setSelectedCategory] = useState<PhotographyCategory>('wedding');
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  // Modals & Panels toggle
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);

  // WhatsApp simulator state
  const [waLatestBooking, setWaLatestBooking] = useState<Booking | null>(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('karsa_lensa_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('karsa_lensa_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Derived state: booked slots per date
  const bookedSlotsByDate = bookings.reduce((acc, b) => {
    if (b.status !== 'cancelled') {
      if (!acc[b.date]) acc[b.date] = [];
      acc[b.date].push(b.timeSlot);
    }
    return acc;
  }, {} as { [date: string]: string[] });

  // Handle section scrolling
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Select photography category, reset selected package
  const handleSelectCategory = (category: PhotographyCategory) => {
    setSelectedCategory(category);
    setSelectedPackage(null);
    setSelectedDate('');
    setSelectedSlot('');
  };

  // Add new booking
  const handleNewBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setCheckoutOpen(false);
    
    // Auto-trigger the WhatsApp simulator
    setWaLatestBooking(newBooking);
    
    // Reset booking selector states
    setSelectedPackage(null);
    setSelectedDate('');
    setSelectedSlot('');
  };

  // Cancel booking
  const handleCancelBooking = (id: string) => {
    setBookings((prev) => 
      prev.map(b => b.id === id ? { ...b, status: 'cancelled' as const } : b)
    );
  };

  // Write new review
  const handleAddReview = (newReview: Review) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  // Currency helper
  const toRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Filter packages by current active category
  const filteredPackages = PACKAGES.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      
      {/* Navbar */}
      <Navbar 
        onNavigate={scrollToSection} 
        onOpenMyBookings={() => setMyBookingsOpen(true)}
        bookingCount={bookings.filter(b => b.status === 'confirmed').length}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-radial from-blue-50/40 via-slate-50 to-white" id="beranda">
        {/* Background light shapes */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-slate-100/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100/80 mb-6 animate-fade-in shadow-xs">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-semibold text-blue-700">Studio Fotografi Terpercaya & Profesional</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-none">
              Abadikan Momen Berharga Anda Menjadi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Seni Abadi</span>
            </h1>
            
            <p className="font-sans text-slate-500 mt-6 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Layanan pemesanan fotografer instan dan profesional untuk pernikahan (*wedding*), olahraga (*sport*), dan komersial produk. Praktis dengan kalender interaktif, bayar DP mudah, sisa pelunasan di tempat.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => scrollToSection('layanan')}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-xl shadow-blue-100/50 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                id="hero-cta-booking"
              >
                <span>Mulai Booking Sesi</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => scrollToSection('portofolio')}
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-2xl font-bold transition-all hover:border-slate-300 cursor-pointer flex items-center justify-center gap-2"
                id="hero-cta-portfolio"
              >
                <span>Lihat Portofolio</span>
              </button>
            </div>

            {/* Fast Features Grid */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-12 border-t border-slate-200 max-w-4xl mx-auto">
              {[
                { label: 'DP Mulai 400 Ribu', desc: 'Sisa bayar di lokasi' },
                { label: 'Kalender Interaktif', desc: 'Pilih slot tanggal & jam' },
                { label: 'Konfirmasi WhatsApp', desc: 'Notifikasi instan otomatis' },
                { label: 'Fotografer Berpengalaman', desc: 'Kreatif & berlisensi' }
              ].map((item, idx) => (
                <div key={idx} className="text-left bg-white p-4 rounded-2xl border border-slate-200/60 shadow-2xs">
                  <span className="block font-display font-extrabold text-sm text-slate-900">{item.label}</span>
                  <span className="block text-[11px] text-slate-400 font-medium font-sans mt-1">{item.desc}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Category Overview Cards Section */}
      <section className="py-20 bg-white border-y border-slate-200/50" id="kategori">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Spesialisasi Kami
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mt-4 tracking-tight leading-tight">
              Tiga Kategori Utama Layanan Fotografi
            </h2>
            <p className="font-sans text-slate-500 mt-3 text-sm sm:text-base leading-relaxed">
              Tim fotografer kami terspesialisasi penuh pada keahlian masing-masing untuk menjamin estetika visual berkelas dunia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Wedding Card */}
            <div className="bg-gradient-to-b from-amber-50/20 to-amber-50/60 p-8 rounded-3xl border border-amber-100 shadow-xs flex flex-col justify-between group hover:border-amber-300 transition-all duration-300">
              <div>
                <div className="p-3 bg-amber-100 text-amber-700 rounded-2xl w-12 h-12 flex items-center justify-center shadow-xs">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 mt-6">Pernikahan (Wedding)</h3>
                <p className="font-sans text-sm text-slate-500 mt-3 leading-relaxed">
                  Sentuhan romantis, estetis, dan abadi untuk momen pernikahan Anda. Meliputi sesi foto pre-wedding outdoor yang santai hingga dokumentasi lengkap upacara sakral dan resepsi megah.
                </p>
              </div>
              <button
                onClick={() => { handleSelectCategory('wedding'); scrollToSection('booking-form-anchor'); }}
                className="mt-8 text-xs font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1 cursor-pointer group-hover:translate-x-1.5 transition-transform"
              >
                <span>Pilih Paket Wedding</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Sport Card */}
            <div className="bg-gradient-to-b from-sky-50/20 to-sky-50/60 p-8 rounded-3xl border border-sky-100 shadow-xs flex flex-col justify-between group hover:border-sky-300 transition-all duration-300">
              <div>
                <div className="p-3 bg-sky-100 text-sky-700 rounded-2xl w-12 h-12 flex items-center justify-center shadow-xs">
                  <Trophy className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 mt-6">Olahraga (Sport)</h3>
                <p className="font-sans text-sm text-slate-500 mt-3 leading-relaxed">
                  Bidikan dramatis dengan kecepatan tinggi (*high shutter*). Menangkap keringat, usaha, dan momen kemenangan terbaik dari atlet perorangan maupun turnamen kompetisi seluruh tim Anda.
                </p>
              </div>
              <button
                onClick={() => { handleSelectCategory('sport'); scrollToSection('booking-form-anchor'); }}
                className="mt-8 text-xs font-bold text-sky-800 hover:text-sky-950 flex items-center gap-1 cursor-pointer group-hover:translate-x-1.5 transition-transform"
              >
                <span>Pilih Paket Sport</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Product Card */}
            <div className="bg-gradient-to-b from-blue-50/20 to-blue-50/60 p-8 rounded-3xl border border-blue-100 shadow-xs flex flex-col justify-between group hover:border-blue-300 transition-all duration-300">
              <div>
                <div className="p-3 bg-blue-100 text-blue-700 rounded-2xl w-12 h-12 flex items-center justify-center shadow-xs">
                  <Box className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 mt-6">Foto Produk (Product)</h3>
                <p className="font-sans text-sm text-slate-500 mt-3 leading-relaxed">
                  Komersial premium untuk menaikkan konversi penjualan brand Anda. Studio pencahayaan presisi tinggi, katalog bersih e-commerce latar belakang putih, hingga tema penataan artistik lifestyle.
                </p>
              </div>
              <button
                onClick={() => { handleSelectCategory('product'); scrollToSection('booking-form-anchor'); }}
                className="mt-8 text-xs font-bold text-blue-800 hover:text-blue-950 flex items-center gap-1 cursor-pointer group-hover:translate-x-1.5 transition-transform"
              >
                <span>Pilih Paket Produk</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Portfolio Grid */}
      <PortfolioGallery />

      {/* BOOKING AREA: Stepper with Packages, Interactive Calendar & Confirmation */}
      <section className="py-24 bg-white" id="layanan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="booking-form-anchor">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Form Reservasi Langsung
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mt-4 tracking-tight leading-tight">
              Pesan Fotografer Profesional Anda
            </h2>
            <p className="font-sans text-slate-500 mt-3 text-sm sm:text-base leading-relaxed">
              Ikuti 3 langkah mudah berikut untuk mengunci tanggal dan mengamankan tim fotografer spesialis untuk Anda.
            </p>
          </div>

          {/* Core Booking Stepper Board */}
          <div className="space-y-12">
            
            {/* STEP 1: SELECT CATEGORY & PACKAGE */}
            <div className="border border-slate-200 rounded-3xl p-6 sm:p-8 bg-white shadow-sm relative">
              <div className="absolute top-0 left-8 -translate-y-1/2 bg-blue-600 text-white font-mono font-bold text-xs h-8 px-4 rounded-full flex items-center justify-center shadow-md">
                LANGKAH 1
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 pt-2">
                <div className="text-left">
                  <h3 className="font-display font-black text-xl text-slate-900">Pilih Kategori & Paket Pemotretan</h3>
                  <p className="text-xs text-slate-400 mt-1">Kami menyediakan paket premium dengan harga bersahabat & rincian DP yang jelas.</p>
                </div>

                {/* Subcategory toggle pills */}
                <div className="flex gap-1.5 p-1 bg-slate-50 border border-slate-200 rounded-2xl self-start md:self-center">
                  {[
                    { id: 'wedding', label: 'Wedding' },
                    { id: 'sport', label: 'Sport' },
                    { id: 'product', label: 'Product' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleSelectCategory(cat.id as PhotographyCategory)}
                      className={`px-4.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                      id={`booking-cat-btn-${cat.id}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Package cards grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="booking-packages-grid">
                {filteredPackages.map((p) => {
                  const isSelected = selectedPackage?.id === p.id;
                  
                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        setSelectedPackage(p);
                        setSelectedDate('');
                        setSelectedSlot('');
                      }}
                      className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer group shadow-sm ${
                        isSelected 
                          ? 'border-blue-600 ring-4 ring-blue-50 bg-blue-50/5' 
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                      id={`package-card-${p.id}`}
                    >
                      {/* Image representation of package */}
                      <div className="h-44 bg-gray-100 overflow-hidden relative">
                        <img 
                          src={p.image} 
                          alt={p.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                        <span className="absolute bottom-4 left-4 bg-white/95 text-gray-950 font-display font-bold text-xs px-3.5 py-1.5 rounded-lg shadow-sm border border-gray-100">
                          {p.duration}
                        </span>
                      </div>

                      {/* Info & Content */}
                      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-4">
                            <h4 className="font-display font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">
                              {p.title}
                            </h4>
                            <div className="h-5 w-5 rounded-full border border-slate-300 flex items-center justify-center shrink-0">
                              {isSelected && <div className="h-3 w-3 rounded-full bg-blue-600"></div>}
                            </div>
                          </div>

                          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-sans">{p.description}</p>
                          
                          {/* Price & DP Block */}
                          <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex justify-between items-center text-xs text-slate-500 font-sans">
                              <span>Harga Paket</span>
                              <span className="font-bold text-slate-900 text-sm">{toRupiah(p.price)}</span>
                            </div>
                            <div className="flex justify-between items-center text-xs text-emerald-600 font-bold mt-2 pt-2 border-t border-dashed border-slate-200/60 font-sans">
                              <span>Uang Muka / DP Tanda Jadi</span>
                              <span className="text-sm">{toRupiah(p.dpAmount)}</span>
                            </div>
                          </div>

                          {/* Features list */}
                          <div className="mt-5 space-y-2.5">
                            {p.features.map((feat, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 leading-snug font-sans">
                                <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 pt-5 border-t border-slate-100">
                          <button
                            type="button"
                            className={`w-full py-3.5 rounded-xl text-xs font-bold transition-all ${
                              isSelected 
                                ? 'bg-blue-600 text-white shadow-md' 
                                : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                            }`}
                          >
                            {isSelected ? '✓ Paket Terpilih' : 'Pilih Paket Ini'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: INTERACTIVE CALENDAR & SLOTS */}
            {selectedPackage && (
              <div className="border border-slate-200 rounded-3xl p-6 sm:p-8 bg-white shadow-sm relative animate-slide-in">
                <div className="absolute top-0 left-8 -translate-y-1/2 bg-blue-600 text-white font-mono font-bold text-xs h-8 px-4 rounded-full flex items-center justify-center shadow-md">
                  LANGKAH 2
                </div>

                <div className="text-left mb-6 pt-2">
                  <h3 className="font-display font-black text-xl text-slate-900">Pilih Jadwal & Slot Jam Tersedia</h3>
                  <p className="text-xs text-slate-400 mt-1">Sistem kalender kami tersinkronisasi langsung secara real-time. Pilih tanggal berwarna putih di bawah.</p>
                </div>

                <InteractiveCalendar
                  selectedDate={selectedDate}
                  selectedSlot={selectedSlot}
                  onSelectDate={setSelectedDate}
                  onSelectSlot={setSelectedSlot}
                  bookedSlotsByDate={bookedSlotsByDate}
                />
              </div>
            )}

            {/* STEP 3: SUBMIT AND DISPATCH CHECKOUT */}
            {selectedPackage && selectedDate && selectedSlot && (
              <div className="bg-gradient-to-r from-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-950 relative animate-slide-in flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="absolute top-0 left-8 -translate-y-1/2 bg-blue-600 text-white font-mono font-bold text-xs h-8 px-4 rounded-full flex items-center justify-center shadow-md border border-blue-600">
                  LANGKAH 3
                </div>

                <div className="text-left space-y-3">
                  <span className="text-[10px] font-mono font-bold text-blue-300 uppercase tracking-widest bg-white/10 px-2.5 py-1 rounded-full">
                    Sesi Anda Siap Direservasi!
                  </span>
                  <h3 className="font-display font-black text-2xl tracking-tight leading-tight">Langkah Terakhir: Selesaikan DP Online</h3>
                  <p className="text-xs text-blue-200/80 max-w-xl leading-relaxed">
                    Jadwal untuk paket <span className="text-white font-bold">{selectedPackage.title}</span> tanggal <span className="text-white font-bold">{selectedDate}</span> pukul <span className="text-white font-bold">{selectedSlot}</span> telah berhasil diamankan sementara selama Anda melakukan pembayaran DP (*Tanda Jadi*).
                  </p>
                </div>

                <div className="text-right flex flex-col sm:flex-row items-center gap-6 shrink-0 w-full md:w-auto">
                  <div className="text-left sm:text-right w-full sm:w-auto">
                    <span className="block text-[10px] font-mono text-blue-300 uppercase leading-none mb-1">Cukup Bayar DP Sekarang</span>
                    <span className="block text-3xl font-display font-black text-white leading-none">{toRupiah(selectedPackage.dpAmount)}</span>
                    <span className="block text-[11px] text-blue-200/70 mt-1">Sisa {toRupiah(selectedPackage.price - selectedPackage.dpAmount)} dibayar di lokasi</span>
                  </div>

                  <button
                    onClick={() => setCheckoutOpen(true)}
                    className="w-full sm:w-auto px-8 py-4.5 bg-white hover:bg-slate-100 text-slate-950 rounded-2xl font-black shadow-lg shadow-black/10 hover:scale-102 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0"
                    id="submit-to-checkout-btn"
                  >
                    <CreditCard className="w-5 h-5 text-blue-600" />
                    <span>Lanjutkan ke Form Booking</span>
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* Testimonials Review Panel */}
      <Testimonials reviews={reviews} onAddReview={handleAddReview} />

      {/* Frequently Asked Questions FAQ Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/60" id="faq">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Pertanyaan Umum (FAQ)
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mt-4 tracking-tight leading-tight">
              Semua yang Perlu Anda Ketahui
            </h2>
            <p className="font-sans text-slate-500 mt-3 text-sm sm:text-base leading-relaxed">
              Berikut adalah beberapa jawaban atas pertanyaan paling sering diajukan terkait sistem booking dan layanan fotografi kami.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto" id="faq-grid">
            {[
              {
                q: 'Bagaimana sistem pembayaran DP dan pelunasan bekerja?',
                a: 'Untuk mengunci tanggal pemotretan di sistem kalender kami, Anda cukup membayar DP (Uang Muka) secara online via QRIS, GoPay, atau Transfer Bank. Sisa pembayaran paket (Pelunasan) dibayarkan langsung di tempat/lokasi pemotretan saat hari pemotretan selesai secara Cash atau Transfer.'
              },
              {
                q: 'Apakah saya bisa melakukan reschedule (ubah tanggal) jika ada kendala?',
                a: 'Bisa! Kami memberikan opsi reschedule tanggal pemotretan gratis hingga maksimal 2 kali. Koordinasikan perubahan tanggal minimal H-5 sebelum hari pemotretan melalui admin WhatsApp kami agar ketersediaan jadwal tim kami dapat disesuaikan kembali.'
              },
              {
                q: 'Berapa lama proses pengerjaan edit foto hingga dikirim?',
                a: 'Proses editing dasar untuk foto katalog produk memakan waktu 2-3 hari kerja. Untuk paket Pre-Wedding memakan waktu 5-7 hari kerja, sedangkan full dokumentasi album pernikahan Sacred Wedding Day memakan waktu sekitar 10-14 hari kerja.'
              },
              {
                q: 'Bagaimana foto-foto hasil pemotretan dikirimkan ke saya?',
                a: 'Seluruh foto mentah (RAW) dan foto yang telah diedit akan diunggah ke Google Drive dengan folder pribadi aman yang aktif selama 6 bulan. Untuk beberapa paket premium (seperti Sacred Wedding), kami juga mengirimkan album fisik hardcover eksklusif serta Flashdisk kayu elegan berisi file ke rumah Anda.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/60 shadow-xs text-left" id={`faq-card-${idx}`}>
                <div className="flex gap-3">
                  <HelpCircle className="w-5.5 h-5.5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-base leading-snug">{faq.q}</h4>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 mt-3 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FOOTER & BRAND INFO */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900" id="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-slate-900 pb-12 mb-12">
            
            {/* Col 1: Brand */}
            <div className="text-left md:col-span-1.5">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="p-2 bg-blue-600 rounded-xl text-white shadow-md">
                  <Camera className="w-5 h-5" />
                </div>
                <span className="font-display font-bold text-xl tracking-tight text-white leading-none">
                  Karsa <span className="text-blue-400">Lensa</span>
                </span>
              </div>
              <p className="text-xs leading-relaxed max-w-xs text-slate-500 font-sans">
                Karsa Lensa Studio adalah penyedia jasa fotografi dan videografi profesional di Indonesia yang berdedikasi mengabadikan momen berharga pernikahan, kejuaraan olahraga, dan visual produk brand komersial dengan kualitas kelas dunia.
              </p>
            </div>

            {/* Col 2: Services Quick Links */}
            <div className="text-left">
              <h4 className="text-white font-display font-bold text-xs uppercase tracking-widest mb-4">Layanan Utama</h4>
              <ul className="space-y-2.5 text-xs font-sans">
                <li><button onClick={() => { handleSelectCategory('wedding'); scrollToSection('layanan'); }} className="hover:text-white transition-colors cursor-pointer">Pernikahan (Wedding)</button></li>
                <li><button onClick={() => { handleSelectCategory('sport'); scrollToSection('layanan'); }} className="hover:text-white transition-colors cursor-pointer">Olahraga (Sport)</button></li>
                <li><button onClick={() => { handleSelectCategory('product'); scrollToSection('layanan'); }} className="hover:text-white transition-colors cursor-pointer">Foto Produk (Product)</button></li>
                <li><button onClick={() => scrollToSection('portofolio')} className="hover:text-white transition-colors cursor-pointer">Eksplorasi Portofolio</button></li>
              </ul>
            </div>

            {/* Col 3: Contacts */}
            <div className="text-left">
              <h4 className="text-white font-display font-bold text-xs uppercase tracking-widest mb-4">Kontak Hubung</h4>
              <ul className="space-y-3 text-xs font-sans text-slate-500">
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Jl. Kemang Raya No. 45, Jakarta Selatan, 12730</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>+62 812-3456-7890</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>hello@karsalensa.com</span>
                </li>
              </ul>
            </div>

            {/* Col 4: Social media & security */}
            <div className="text-left">
              <h4 className="text-white font-display font-bold text-xs uppercase tracking-widest mb-4">Ikuti Instagram Kami</h4>
              <div className="flex gap-3 mb-6">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-colors">
                  <Instagram className="w-4.5 h-4.5" />
                </a>
              </div>
              <div className="p-3.5 bg-slate-900 border border-slate-900 rounded-2xl flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="text-[10px] text-slate-500 font-sans leading-tight">Keamanan data transaksi dilindungi enkripsi SSL 256-bit.</span>
              </div>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-600 font-sans">
            <p>© 2026 Karsa Lensa Studio. All Rights Reserved. Hak Cipta Dilindungi.</p>
            <p className="mt-2 sm:mt-0">Sistem Booking Online v1.0.0 • Simple & Professional</p>
          </div>

        </div>
      </footer>

      {/* ========================================================================= */}
      {/* OVERLAY MODAL: CHECKOUT / FORM PAYMENT */}
      {checkoutOpen && selectedPackage && (
        <PaymentModal
          selectedPackage={selectedPackage}
          selectedDate={selectedDate}
          selectedSlot={selectedSlot}
          onClose={() => setCheckoutOpen(false)}
          onSubmitBooking={handleNewBooking}
        />
      )}

      {/* OVERLAY DRAWER: BOOKING HISTORY / Pesanan Saya */}
      {myBookingsOpen && (
        <MyBookings
          bookings={bookings}
          onClose={() => setMyBookingsOpen(false)}
          onSelectBooking={(b) => {
            setWaLatestBooking(b);
            setMyBookingsOpen(false);
          }}
          onCancelBooking={handleCancelBooking}
        />
      )}

      {/* FLOATING WHATSAPP SYSTEM NOTIFICATION SIMULATOR */}
      <WhatsAppNotificationSimulator
        latestBooking={waLatestBooking}
        onClose={() => setWaLatestBooking(null)}
      />

    </div>
  );
}
