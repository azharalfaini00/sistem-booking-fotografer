/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PORTFOLIO, PortfolioItem } from '../data';
import { Camera, Calendar, User, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PhotographyCategory } from '../types';

export default function PortfolioGallery() {
  const [activeTab, setActiveTab] = useState<'all' | PhotographyCategory>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  // Filter items
  const filteredItems = activeTab === 'all'
    ? PORTFOLIO
    : PORTFOLIO.filter(item => item.category === activeTab);

  const tabs: Array<{ id: 'all' | PhotographyCategory; label: string }> = [
    { id: 'all', label: 'Semua Karya' },
    { id: 'wedding', label: 'Pernikahan' },
    { id: 'sport', label: 'Olahraga' },
    { id: 'product', label: 'Produk' }
  ];

  const handleNextItem = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedItem) return;
    const currentIndex = PORTFOLIO.findIndex(item => item.id === selectedItem.id);
    const nextIndex = (currentIndex + 1) % PORTFOLIO.length;
    setSelectedItem(PORTFOLIO[nextIndex]);
  };

  const handlePrevItem = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedItem) return;
    const currentIndex = PORTFOLIO.findIndex(item => item.id === selectedItem.id);
    const prevIndex = (currentIndex - 1 + PORTFOLIO.length) % PORTFOLIO.length;
    setSelectedItem(PORTFOLIO[prevIndex]);
  };

  return (
    <section className="py-20 bg-gray-50/50 border-y border-gray-100" id="portofolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            Katalog Portofolio
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-gray-950 mt-4 tracking-tight leading-tight">
            Abadikan Setiap Momen Menjadi Seni Abadi
          </h2>
          <p className="font-sans text-gray-500 mt-3 text-sm sm:text-base leading-relaxed">
            Eksplorasi karya-karya terbaik kami di berbagai bidang fotografi. Setiap bidikan memiliki cerita dan keunikan tersendiri.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" id="portfolio-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 scale-102'
                  : 'bg-white border border-gray-200/80 text-gray-600 hover:border-gray-300 hover:text-gray-900 shadow-sm'
              }`}
              id={`portfolio-tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="portfolio-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group bg-white rounded-2xl border border-gray-200/60 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              id={`portfolio-item-${item.id}`}
            >
              {/* Image & Overlay */}
              <div className="relative overflow-hidden aspect-4/3 bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-indigo-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="p-3 bg-white/95 text-indigo-950 rounded-full shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>
                {/* Category Tag */}
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-gray-900 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs border border-gray-100 capitalize">
                  {item.category}
                </span>
              </div>

              {/* Text Info */}
              <div className="p-5">
                <h3 className="font-display font-bold text-gray-900 group-hover:text-indigo-600 transition-colors text-base line-clamp-1">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between mt-3 text-xs text-gray-400 font-sans border-t border-gray-50 pt-3">
                  <span className="flex items-center gap-1.5 font-medium text-gray-500">
                    <User className="w-3.5 h-3.5 text-gray-400" />
                    {item.client}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Lightbox Modal */}
        {selectedItem && (
          <div 
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            id="portfolio-lightbox"
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              id="close-lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation buttons */}
            <button
              onClick={handlePrevItem}
              className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              id="lightbox-prev"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNextItem}
              className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              id="lightbox-next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Modal Body */}
            <div 
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-2xl max-h-[85vh]"
            >
              {/* Image side */}
              <div className="flex-1 bg-gray-950 flex items-center justify-center min-h-[300px] md:min-h-0">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full max-h-[50vh] md:max-h-[75vh] object-contain"
                />
              </div>

              {/* Info side */}
              <div className="w-full md:w-80 p-6 flex flex-col justify-between bg-white text-gray-800">
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-600 uppercase block mb-1">
                    {selectedItem.category} photography
                  </span>
                  <h3 className="font-display font-bold text-xl text-gray-900 leading-snug">
                    {selectedItem.title}
                  </h3>
                  <div className="space-y-3.5 mt-6 border-t border-gray-100 pt-5 text-sm font-sans">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 font-medium uppercase leading-none">Klien / Partner</p>
                        <p className="font-semibold text-gray-800 mt-1">{selectedItem.client}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 font-medium uppercase leading-none">Waktu Pelaksanaan</p>
                        <p className="font-semibold text-gray-800 mt-1">{selectedItem.date}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-gray-100">
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    Tertarik dengan gaya foto seperti ini? Pilih kategori <span className="font-semibold text-indigo-600 capitalize">{selectedItem.category}</span> pada bagian pemesanan di bawah.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
