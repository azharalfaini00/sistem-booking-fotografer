/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Package, Review, PhotographyCategory } from './types';

export const PACKAGES: Package[] = [
  // Wedding Category
  {
    id: 'w-prewedding',
    title: 'Eternity Pre-Wedding',
    category: 'wedding',
    price: 3500000,
    dpAmount: 1000000,
    description: 'Sesi foto pranikah yang romantis dan intim dengan konsep personal di lokasi pilihan Anda.',
    duration: '4 Jam Sesi',
    features: [
      '4 Jam sesi pemotretan outdoor/indoor',
      '2 Fotografer profesional',
      '50 Foto edit kualitas premium',
      'Semua file mentah (RAW) via Google Drive',
      '1 Cetak canvas ukuran 40x60cm + bingkai mewah'
    ],
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600'
  },
  {
    id: 'w-weddingday',
    title: 'Sacred Wedding Day',
    category: 'wedding',
    price: 7500000,
    dpAmount: 2000000,
    description: 'Dokumentasi lengkap momen sakral pernikahan Anda dari persiapan hingga resepsi.',
    duration: 'Full Day Service (Max 10 Jam)',
    features: [
      'Hingga 10 Jam liputan acara pernikahan',
      '3 Fotografer & videografer profesional',
      'Cinematic Wedding Video Highlight (3-4 menit)',
      '150 Foto edit kualitas premium',
      'Exclusive Wedding Album (Hardcover, 40 halaman)',
      'Seluruh file mentah (RAW) + edit dikirim via Flashdisk kayu eksklusif'
    ],
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600'
  },

  // Sport Category
  {
    id: 's-training',
    title: 'Athlete Action Portrait',
    category: 'sport',
    price: 1200000,
    dpAmount: 400000,
    description: 'Abadikan performa atletik Anda saat latihan atau tanding dengan detail ketajaman aksi tinggi.',
    duration: '2 Jam Sesi',
    features: [
      '2 Jam pemotretan di lapangan/arena',
      '1 Fotografer spesialis aksi cepat (high-shutter)',
      '25 Foto aksi terbaik dengan editing tajam & dramatis',
      'Pengiriman file cepat (max 48 jam) via cloud link',
      'Sangat cocok untuk portofolio atlet maupun konten sosial media'
    ],
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=600'
  },
  {
    id: 's-tournament',
    title: 'Championship Coverage',
    category: 'sport',
    price: 2800000,
    dpAmount: 800000,
    description: 'Liputan aksi penuh untuk tim olahraga atau turnamen komunitas Anda.',
    duration: 'Hingga 5 Jam Sesi',
    features: [
      'Liputan kompetisi hingga 5 jam beruntun',
      '2 Fotografer olahraga berpengalaman',
      'Foto aksi perorangan & tim (team lineup)',
      '75+ Foto terpilih dengan editing dinamis',
      'Social media highlight reels (Foto kolase dalam format video pendek)'
    ],
    image: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?q=80&w=600'
  },

  // Product Category
  {
    id: 'p-basic',
    title: 'Studio Catalog',
    category: 'product',
    price: 1500000,
    dpAmount: 500000,
    description: 'Foto produk katalog dengan latar belakang putih/solid, ideal untuk e-commerce profesional.',
    duration: 'Hingga 15 Produk',
    features: [
      'Pemotretan produk di studio kami',
      'Hingga 15 jenis produk berbeda',
      '3 Sudut pandang (angle) per produk',
      'Latar belakang putih bersih atau warna solid sesuai request',
      'Sentuhan akhir retouching profesional (color matching & debusting)'
    ],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600'
  },
  {
    id: 'p-creative',
    title: 'Creative Lifestyle Product',
    category: 'product',
    price: 3200000,
    dpAmount: 1000000,
    description: 'Konsep foto produk tematik dengan properti dan penataan artistik untuk iklan premium.',
    duration: 'Hingga 8 Produk Utama',
    features: [
      'Pemotretan bergaya lifestyle/konseptual',
      'Penyusunan dekorasi properti studio yang elegan',
      'Model lokal profesional dapat disediakan (biaya tambahan)',
      '20 Foto super premium beresolusi tinggi untuk billboard/iklan',
      'Free konsultasi moodboard & konsep sebelum hari pemotretan'
    ],
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600'
  }
];

export interface PortfolioItem {
  id: string;
  category: PhotographyCategory;
  title: string;
  client: string;
  image: string;
  date: string;
}

export const PORTFOLIO: PortfolioItem[] = [
  // Wedding
  {
    id: 'port-w1',
    category: 'wedding',
    title: 'The Golden Hour Love',
    client: 'Rian & Amanda',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc35953?q=80&w=600',
    date: 'Mei 2026'
  },
  {
    id: 'port-w2',
    category: 'wedding',
    title: 'Tradisi Menyatukan Jiwa',
    client: 'Aditya & Sekar',
    image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=600',
    date: 'April 2026'
  },
  {
    id: 'port-w3',
    category: 'wedding',
    title: 'Langkah Awal Bersama',
    client: 'Kevin & Fiona',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600',
    date: 'Maret 2026'
  },

  // Sport
  {
    id: 'port-s1',
    category: 'sport',
    title: 'Menembus Batas Kecepatan',
    client: 'Pelari Nasional / PASI',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=600',
    date: 'Juni 2026'
  },
  {
    id: 'port-s2',
    category: 'sport',
    title: 'Slam Dunk Melayang',
    client: 'Jakarta Basketball Club',
    image: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?q=80&w=600',
    date: 'Mei 2026'
  },
  {
    id: 'port-s3',
    category: 'sport',
    title: 'Tanjakan Terjal Merapi',
    client: 'Cycling Community ID',
    image: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=600',
    date: 'Maret 2026'
  },

  // Product
  {
    id: 'port-p1',
    category: 'product',
    title: 'Kemewahan Waktu Minimalis',
    client: 'Chronos Watch Co.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600',
    date: 'Juni 2026'
  },
  {
    id: 'port-p2',
    category: 'product',
    title: 'Suara dalam Sunyi',
    client: 'AeroSound Headphone',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600',
    date: 'April 2026'
  },
  {
    id: 'port-p3',
    category: 'product',
    title: 'Energi Merah Terang',
    client: 'Strider Footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600',
    date: 'Februari 2026'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    clientName: 'Amanda Riski',
    rating: 5,
    comment: 'Sangat puas dengan paket Eternity Pre-wedding! Fotografernya sangat ramah, sabar mengarahkan gaya kami yang kaku, dan hasil fotonya sangat romantis. Pembayaran DP murah banget cuma 1 Juta, sisa bayar di lokasi sangat memudahkan kami mengatur budget.',
    category: 'wedding',
    packageTitle: 'Eternity Pre-Wedding',
    date: '12 Mei 2026',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100',
    isVerified: true
  },
  {
    id: 'rev-2',
    clientName: 'Coach Hendra',
    rating: 5,
    comment: 'Memilih Championship Coverage untuk kompetisi tim basket kami adalah keputusan terbaik. Setiap momen penting, dunks, dan emosi bangku cadangan terekam sempurna. Begitu booking langsung dapet notifikasi WhatsApp otomatis, profesional sekali!',
    category: 'sport',
    packageTitle: 'Championship Coverage',
    date: '28 Mei 2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100',
    isVerified: true
  },
  {
    id: 'rev-3',
    clientName: 'Daniel Sanjaya (Owner WatchCo)',
    rating: 5,
    comment: 'Detail pada foto produk watch katalog kami sangat menakjubkan. Latar belakang putih bersih dan pencahayaan yang pas membuat jam tangan kami terlihat jauh lebih mewah di e-commerce. Layanan yang cepat dan profesional!',
    category: 'product',
    packageTitle: 'Studio Catalog',
    date: '05 Juni 2026',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100',
    isVerified: true
  },
  {
    id: 'rev-4',
    clientName: 'Siti Sarah',
    rating: 4,
    comment: 'Kamera dan tim videonya keren pas hari resepsi. Mengikuti instruksi rundown dengan baik. Pengiriman edit foto agak sedikit telat 2 hari dari estimasi karena ramai, tapi begitu lihat hasil Wedding Album-nya yang sangat eksklusif kami langsung maklum. Recommended!',
    category: 'wedding',
    packageTitle: 'Sacred Wedding Day',
    date: '20 April 2026',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100',
    isVerified: true
  }
];

export const AVAILABLE_SLOTS = [
  '08:00 - 11:00',
  '09:00 - 12:00',
  '13:00 - 16:00',
  '14:00 - 17:00',
  '18:30 - 21:30'
];
