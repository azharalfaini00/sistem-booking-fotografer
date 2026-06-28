/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, MessageSquare, ShieldCheck, PenTool, CheckCircle } from 'lucide-react';
import { Review, PhotographyCategory } from '../types';

interface TestimonialsProps {
  reviews: Review[];
  onAddReview: (review: Review) => void;
}

export default function Testimonials({ reviews, onAddReview }: TestimonialsProps) {
  const [showForm, setShowForm] = useState(false);
  const [clientName, setClientName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [category, setCategory] = useState<PhotographyCategory>('wedding');
  const [packageTitle, setPackageTitle] = useState('Eternity Pre-Wedding');

  const [formError, setFormError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Calculate average stats
  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
  const fiveStarCount = reviews.filter(r => r.rating === 5).length;
  const ratingPercent = ((fiveStarCount / reviews.length) * 100).toFixed(0);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setFormError('Nama lengkap wajib diisi');
      return;
    }
    if (!comment.trim() || comment.length < 10) {
      setFormError('Ulasan minimal berisi 10 karakter');
      return;
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      clientName: clientName,
      rating: rating,
      comment: comment,
      category: category,
      packageTitle: packageTitle,
      date: 'Hari Ini',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100', // elegant placeholder avatar
      isVerified: true
    };

    onAddReview(newReview);
    setClientName('');
    setComment('');
    setFormError('');
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      setShowForm(false);
    }, 2500);
  };

  const getCategoryLabel = (cat: PhotographyCategory) => {
    if (cat === 'wedding') return 'Wedding';
    if (cat === 'sport') return 'Sport';
    return 'Product';
  };

  return (
    <section className="py-20 bg-white" id="ulasan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl text-left">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Ulasan Klien Kami
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 mt-4 tracking-tight leading-tight">
              Cerita Sukses & Kebahagiaan dari Klien
            </h2>
            <p className="font-sans text-slate-500 mt-3 text-sm sm:text-base leading-relaxed">
              Kepercayaan adalah segalanya bagi kami. Kami bangga telah mendokumentasikan momen paling berharga bagi ratusan klien di Indonesia.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="self-start md:self-end px-5 py-3 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 shadow-md shadow-slate-100 flex items-center gap-2 transition-all cursor-pointer"
            id="write-review-btn"
          >
            <PenTool className="w-4 h-4" />
            Tulis Ulasan Baru
          </button>
        </div>

        {/* Stats Header Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 bg-slate-50 p-6 rounded-2xl border border-slate-200/60" id="reviews-stats">
          <div className="flex flex-col items-center justify-center p-4 border-b md:border-b-0 md:border-r border-slate-200/60">
            <span className="text-5xl font-display font-black text-slate-900">{averageRating}</span>
            <div className="flex items-center gap-1.5 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 fill-amber-400 text-amber-400`} />
              ))}
            </div>
            <span className="text-xs text-slate-400 mt-2 font-medium">Berdasarkan {reviews.length} ulasan terverifikasi</span>
          </div>

          <div className="flex flex-col items-center justify-center p-4 border-b md:border-b-0 md:border-r border-slate-200/60">
            <span className="text-4xl font-display font-bold text-emerald-600">{ratingPercent}%</span>
            <span className="text-sm font-semibold text-slate-800 mt-2">Klien Memberikan Bintang 5</span>
            <span className="text-xs text-slate-400 mt-1">Kepuasan luar biasa konsisten</span>
          </div>

          <div className="flex flex-col items-center justify-center p-4">
            <div className="flex -space-x-2.5">
              {reviews.slice(0, 4).map((r) => (
                <img
                  key={r.id}
                  src={r.avatar}
                  alt={r.clientName}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-slate-800 mt-3">Komunitas Karsa Lensa</span>
            <span className="text-xs text-slate-400 mt-1">Menyatukan momen romantis & profesional</span>
          </div>
        </div>

        {/* Dynamic Review Writing Form */}
        {showForm && (
          <div className="mb-12 bg-slate-50 border border-slate-200/60 p-6 sm:p-8 rounded-3xl relative animate-slide-in" id="review-submission-form">
            <h3 className="font-display font-bold text-lg text-slate-900 mb-1">Berikan Ulasan Terbaik Anda</h3>
            <p className="text-xs text-slate-400 mb-6">Ceritakan pengalaman berkesan Anda selama bekerjasama dengan tim kami.</p>

            {showSuccess ? (
              <div className="py-8 text-center text-emerald-600 flex flex-col items-center justify-center">
                <CheckCircle className="w-12 h-12 text-emerald-500 mb-3 animate-bounce" />
                <h4 className="font-bold text-lg">Ulasan Terkirim!</h4>
                <p className="text-sm text-slate-500 mt-1">Terima kasih atas masukan berharga Anda untuk Karsa Lensa Studio.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Nama Lengkap</label>
                    <input
                      type="text"
                      placeholder="e.g. Amanda Riski"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white font-sans text-sm outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100"
                      id="rev-input-name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Layanan Yang Dibooking</label>
                    <select
                      value={category}
                      onChange={(e) => {
                        const val = e.target.value as PhotographyCategory;
                        setCategory(val);
                        if (val === 'wedding') setPackageTitle('Eternity Pre-Wedding');
                        else if (val === 'sport') setPackageTitle('Athlete Action Portrait');
                        else setPackageTitle('Studio Catalog');
                      }}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white font-sans text-sm outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100"
                      id="rev-select-category"
                    >
                      <option value="wedding">Pernikahan (Wedding)</option>
                      <option value="sport">Olahraga (Sport)</option>
                      <option value="product">Produk (Product)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Rating Bintang</label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="p-1 hover:scale-110 transition-transform cursor-pointer"
                        id={`rev-star-${star}`}
                      >
                        <Star
                          className={`w-7 h-7 transition-colors ${
                            star <= (hoverRating ?? rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-200'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Ulasan & Komentar</label>
                  <textarea
                    placeholder="Ceritakan dengan detail profesionalisme tim kami..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white font-sans text-sm outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100 resize-none"
                    id="rev-input-comment"
                  ></textarea>
                </div>

                {formError && <p className="text-xs text-red-500 font-semibold">{formError}</p>}

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-sm font-medium transition-all cursor-pointer"
                    id="rev-cancel"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-slate-100 cursor-pointer"
                    id="rev-submit"
                  >
                    Kirim Ulasan
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Testimonials Review Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="reviews-grid">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-50/50 p-6 rounded-3xl border border-slate-200/60 flex flex-col justify-between hover:border-slate-300 hover:bg-slate-50 transition-all duration-300"
              id={`review-card-${rev.id}`}
            >
              <div>
                {/* Stars and Verification */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  {rev.isVerified && (
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-sans">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      Klien Terverifikasi
                    </span>
                  )}
                </div>

                {/* Comment Text */}
                <p className="font-sans text-slate-700 text-sm leading-relaxed mb-6">
                  "{rev.comment}"
                </p>
              </div>

              {/* Client Info Block */}
              <div className="flex items-center gap-3 border-t border-slate-200/60 pt-4 mt-auto">
                <img
                  src={rev.avatar}
                  alt={rev.clientName}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
                <div className="flex flex-col text-left">
                  <span className="font-display font-bold text-slate-900 text-sm leading-tight">{rev.clientName}</span>
                  <span className="text-[10px] text-slate-400 font-medium font-sans mt-0.5">
                    Paket {rev.packageTitle} • <span className="capitalize">{getCategoryLabel(rev.category)}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
