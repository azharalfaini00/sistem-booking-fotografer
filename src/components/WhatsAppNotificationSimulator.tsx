/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Smartphone, Send, ShieldCheck, X, CheckCheck, Phone, Video, MoreVertical, Paperclip, Smile } from 'lucide-react';
import { Booking } from '../types';

interface WhatsAppNotificationSimulatorProps {
  latestBooking: Booking | null;
  onClose: () => void;
}

export default function WhatsAppNotificationSimulator({
  latestBooking,
  onClose
}: WhatsAppNotificationSimulatorProps) {
  const [messages, setMessages] = useState<Array<{ id: string; text: string; sender: 'client' | 'system'; time: string }>>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [hasNewNotification, setHasNewNotification] = useState(false);

  // Sound/Vibrate effects can be simulated visually
  useEffect(() => {
    if (!latestBooking) {
      setMessages([]);
      setHasNewNotification(false);
      return;
    }

    setHasNewNotification(true);
    setIsTyping(true);

    const toRupiah = (val: number) => {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
      }).format(val);
    };

    const formattedDate = () => {
      const d = new Date(latestBooking.date);
      const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
    };

    // Simulated message pipeline:
    // 1. "Typing..." for 2 seconds
    // 2. Deliver the professional automated template
    const timer = setTimeout(() => {
      setIsTyping(false);
      const waMessage = `*KONFIRMASI BOOKING BERHASIL!* 🎉

Halo Kak *${latestBooking.clientName}*, terima kasih telah melakukan booking layanan fotografi profesional di *Karsa Lensa Studio*. 

Berikut adalah rincian reservasi Anda:
━━━━━━━━━━━━━━━━━━━━
📌 *Kode Referensi:* ${latestBooking.referenceCode}
📸 *Paket Layanan:* ${latestBooking.packageTitle}
📅 *Hari/Tanggal:* ${formattedDate()}
🕒 *Slot Waktu:* ${latestBooking.timeSlot}
💵 *Total Biaya:* ${toRupiah(latestBooking.price)}
━━━━━━━━━━━━━━━━━━━━

💳 *Status Pembayaran DP:*
✅ *LUNAS (DP ${toRupiah(latestBooking.dpAmount)})* via ${latestBooking.paymentMethod.toUpperCase()}

⚠️ *Informasi Penting:*
• Sisa pembayaran sebesar *${toRupiah(latestBooking.price - latestBooking.dpAmount)}* dapat dilunasi di lokasi pemotretan (Cash / Transfer).
• Tim fotografer kami akan menghubungi Kak ${latestBooking.clientName} kembali H-3 sebelum sesi untuk koordinasi konsep & busana.

Ada pertanyaan? Balas pesan ini atau hubungi Hotline kami. Sampai jumpa di lokasi pemotretan! 📸✨`;

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      setMessages([
        {
          id: 'msg-wa-1',
          text: waMessage,
          sender: 'system',
          time: timeStr
        }
      ]);
    }, 2500);

    return () => clearTimeout(timer);
  }, [latestBooking]);

  if (!latestBooking) return null;

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 w-full max-w-[340px] md:max-w-[360px] animate-slide-in font-sans"
      id="whatsapp-simulator"
    >
      {/* Small top warning banner */}
      {hasNewNotification && (
        <div className="bg-emerald-500 text-white text-[11px] font-semibold text-center py-1.5 rounded-t-2xl shadow-md flex items-center justify-center gap-1.5 animate-pulse">
          <Smartphone className="w-3.5 h-3.5" />
          <span>WhatsApp Notifikasi Otomatis Terkirim!</span>
        </div>
      )}

      {/* Main Smartphone Shell */}
      <div className="bg-gray-900 rounded-3xl p-3 shadow-2xl border-4 border-gray-800">
        {/* Screen Content */}
        <div className="bg-[#efeae2] rounded-2xl overflow-hidden h-[480px] flex flex-col justify-between relative">
          
          {/* WhatsApp Header */}
          <div className="bg-[#008069] text-white px-3.5 py-3 flex items-center justify-between shadow-md shrink-0">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#008069] font-bold shadow-sm">
                  KL
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-[#008069] rounded-full"></div>
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bold text-sm tracking-tight flex items-center gap-1">
                  Karsa Lensa Support
                  <ShieldCheck className="w-3.5 h-3.5 fill-sky-400 text-[#008069]" />
                </span>
                <span className="text-[10px] opacity-90 leading-none">
                  {isTyping ? 'Sedang mengetik...' : 'Online'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-white/90">
              <Phone className="w-4 h-4 cursor-pointer hover:text-white" />
              <Video className="w-4 h-4 cursor-pointer hover:text-white" />
              <button 
                onClick={onClose}
                className="p-1 hover:bg-black/10 rounded-full transition-colors cursor-pointer"
                id="close-wa-simulator-btn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Body Background pattern overlay */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 relative flex flex-col justify-end">
            
            {/* System Info Bubble */}
            <div className="self-center bg-[#ffeec4] text-[#524424] text-[10px] font-medium px-2.5 py-1 rounded-lg text-center max-w-[90%] shadow-xs leading-relaxed border border-[#ffdca1]/50">
              🔒 Pesan ini dienkripsi secara end-to-end. Karsa Lensa menggunakan sistem bot otomatis untuk kenyamanan Anda.
            </div>

            {/* Messages Container */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="self-start bg-white text-gray-800 text-xs px-3 py-2.5 rounded-2xl rounded-tl-none max-w-[90%] shadow-sm border border-gray-100 flex flex-col"
              >
                {/* Format Text nicely */}
                <div className="whitespace-pre-line leading-relaxed font-sans text-[11px] md:text-[12px]">
                  {msg.text}
                </div>
                <div className="flex items-center justify-end gap-1 mt-1.5 text-[9px] text-gray-400 self-end">
                  <span>{msg.time}</span>
                  <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="self-start bg-white text-gray-800 text-xs px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1 font-medium font-sans">
                <span className="text-[10px] text-gray-500">Karsa Lensa sedang mengetik</span>
                <span className="flex gap-1 items-center ml-1">
                  <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </span>
              </div>
            )}
          </div>

          {/* WhatsApp Footer Keyboard */}
          <div className="bg-[#f0f2f5] px-3 py-2 flex items-center gap-2 shrink-0 border-t border-gray-200">
            <Smile className="w-5.5 h-5.5 text-gray-500 cursor-pointer" />
            <Paperclip className="w-5 h-5 text-gray-500 rotate-45 cursor-pointer" />
            
            <div className="flex-1 bg-white rounded-full px-4 py-1.5 text-[11px] text-gray-400 border border-gray-100 cursor-not-allowed">
              Pesan balasan di sini...
            </div>

            <div className="p-2 bg-[#00a884] rounded-full text-white cursor-not-allowed shrink-0">
              <Send className="w-4 h-4" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
