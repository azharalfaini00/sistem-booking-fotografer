/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PhotographyCategory = 'wedding' | 'sport' | 'product';

export interface Package {
  id: string;
  title: string;
  category: PhotographyCategory;
  price: number;
  dpAmount: number;
  description: string;
  features: string[];
  duration: string;
  image: string;
}

export interface Booking {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  category: PhotographyCategory;
  packageId: string;
  packageTitle: string;
  price: number;
  dpAmount: number;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "09:00 - 12:00"
  dpPaid: boolean;
  paymentMethod: 'bca' | 'mandiri' | 'gopay' | 'qris';
  status: 'pending_dp' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  referenceCode: string;
  createdAt: string;
}

export interface Review {
  id: string;
  clientName: string;
  rating: number; // 1-5
  comment: string;
  category: PhotographyCategory;
  packageTitle: string;
  date: string;
  avatar: string;
  isVerified: boolean;
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}
