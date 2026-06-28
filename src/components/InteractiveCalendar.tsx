/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, AlertCircle } from 'lucide-react';
import { AVAILABLE_SLOTS } from '../data';

interface InteractiveCalendarProps {
  selectedDate: string; // YYYY-MM-DD
  selectedSlot: string;
  onSelectDate: (date: string) => void;
  onSelectSlot: (slot: string) => void;
  bookedSlotsByDate: { [date: string]: string[] }; // tracks already booked slots
}

export default function InteractiveCalendar({
  selectedDate,
  selectedSlot,
  onSelectDate,
  onSelectSlot,
  bookedSlotsByDate
}: InteractiveCalendarProps) {
  // Today's date configuration (fixed to current local time in Indonesian context: 2026-06-28)
  const todayStr = '2026-06-28';
  const today = new Date(todayStr);

  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(5); // June is 5 (0-indexed)

  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const daysOfWeek = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  // Helper: Get number of days in current month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Helper: Get starting day of the week (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handlePrevMonth = () => {
    if (currentYear === today.getFullYear() && currentMonth === today.getMonth()) {
      return; // Can't go before current month
    }
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const selectDay = (day: number) => {
    const formattedMonth = String(currentMonth + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    const dateString = `${currentYear}-${formattedMonth}-${formattedDay}`;
    onSelectDate(dateString);
    onSelectSlot(''); // Reset selected slot when date changes
  };

  // Render Calendar Cells
  const renderDays = () => {
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    const cells = [];

    // Empty cells for alignment before first day of month
    for (let i = 0; i < firstDay; i++) {
      cells.push(<div key={`empty-${i}`} className="h-10 sm:h-12"></div>);
    }

    // Days in current month
    for (let day = 1; day <= daysInMonth; day++) {
      const formattedMonth = String(currentMonth + 1).padStart(2, '0');
      const formattedDay = String(day).padStart(2, '0');
      const dateString = `${currentYear}-${formattedMonth}-${formattedDay}`;
      
      const isPast = new Date(dateString) < new Date(todayStr);
      const isToday = dateString === todayStr;
      
      const isSelected = selectedDate === dateString;
      
      // Determine if date has any booked slots
      const bookedSlots = bookedSlotsByDate[dateString] || [];
      const isFullyBooked = bookedSlots.length >= AVAILABLE_SLOTS.length;

      let btnClass = "h-10 sm:h-12 w-full rounded-xl flex items-center justify-center text-sm font-medium transition-all relative cursor-pointer ";
      
      if (isPast) {
        btnClass += "text-slate-300 cursor-not-allowed bg-slate-50/50";
      } else if (isSelected) {
        btnClass += "bg-blue-600 text-white shadow-md shadow-blue-100 ring-2 ring-blue-600 ring-offset-2";
      } else if (isFullyBooked) {
        btnClass += "bg-red-50 text-red-500 hover:bg-red-100 border border-red-200";
      } else if (isToday) {
        btnClass += "border-2 border-blue-500 text-blue-600 hover:bg-blue-50";
      } else {
        btnClass += "text-slate-700 hover:bg-slate-50 border border-slate-200/60";
      }

      cells.push(
        <button
          key={`day-${day}`}
          type="button"
          disabled={isPast}
          onClick={() => selectDay(day)}
          className={btnClass}
          id={`cal-day-${dateString}`}
        >
          <span>{day}</span>
          {/* Indicators */}
          {!isPast && bookedSlots.length > 0 && !isFullyBooked && !isSelected && (
            <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-amber-500"></span>
          )}
          {isFullyBooked && !isSelected && (
            <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 text-[8px] font-bold text-red-500 uppercase leading-none">Penuh</span>
          )}
        </button>
      );
    }

    return cells;
  };

  // Helper: Format date for display (e.g. "Minggu, 28 Juni 2026")
  const formatFullDateStr = (dateStr: string) => {
    if (!dateStr) return 'Pilih Tanggal';
    const d = new Date(dateStr);
    const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const dayName = dayNames[d.getDay()];
    const dateNum = d.getDate();
    const monthName = monthNames[d.getMonth()];
    const yearNum = d.getFullYear();
    return `${dayName}, ${dateNum} ${monthName} ${yearNum}`;
  };

  // Get list of booked slots for the chosen date
  const currentlyBookedSlots = bookedSlotsByDate[selectedDate] || [];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-50/50 p-6" id="interactive-calendar-card">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side: Calendar Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
              <span>{monthNames[currentMonth]} {currentYear}</span>
            </h3>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={handlePrevMonth}
                disabled={currentYear === today.getFullYear() && currentMonth === today.getMonth()}
                className={`p-2 rounded-xl border border-slate-200/60 transition-colors ${
                  currentYear === today.getFullYear() && currentMonth === today.getMonth()
                    ? 'text-slate-300 bg-slate-50/50 cursor-not-allowed'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
                id="cal-prev-month"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                className="p-2 rounded-xl border border-slate-200/60 text-slate-600 hover:bg-slate-50 transition-colors"
                id="cal-next-month"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2 text-center">
            {daysOfWeek.map((day) => (
              <div key={day} className="text-xs font-semibold text-gray-400 font-sans py-1.5">
                {day}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2" id="cal-days-grid">
            {renderDays()}
          </div>

          {/* Color legends */}
          <div className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 font-sans">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-white border border-slate-200/60"></span>
              <span>Tersedia</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-blue-600"></span>
              <span>Dipilih</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-red-50 border border-red-200"></span>
              <span>Penuh</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-full border-2 border-blue-500"></span>
              <span>Hari Ini</span>
            </div>
          </div>
        </div>

        {/* Right Side: Slot Selector */}
        <div className="w-full lg:w-80 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-100 pt-6 lg:pt-0 lg:pl-8">
          <div>
            <h4 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider mb-2">
              PILIH JAM PEMOTRETAN
            </h4>
            <p className="text-xs font-sans text-slate-500 mb-5 leading-relaxed">
              Silakan pilih slot waktu yang tersedia pada tanggal terpilih di samping.
            </p>

            <div className="p-3.5 bg-blue-50/55 rounded-2xl border border-blue-100 mb-5">
              <span className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-wider block mb-0.5">
                Tanggal Terpilih
              </span>
              <span className="text-sm font-sans font-semibold text-slate-900 block">
                {formatFullDateStr(selectedDate)}
              </span>
            </div>

            {selectedDate ? (
              <div className="space-y-2.5" id="cal-slots-container">
                {AVAILABLE_SLOTS.map((slot) => {
                  const isBooked = currentlyBookedSlots.includes(slot);
                  const isSelected = selectedSlot === slot;

                  let slotBtnClass = "w-full p-3.5 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ";
                  if (isBooked) {
                    slotBtnClass += "bg-slate-50 border-slate-100 text-slate-400 cursor-not-allowed";
                  } else if (isSelected) {
                    slotBtnClass += "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100 ring-2 ring-blue-600 ring-offset-1";
                  } else {
                    slotBtnClass += "bg-white border-slate-200/60 text-slate-700 hover:border-blue-400 hover:bg-blue-50/50";
                  }

                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isBooked}
                      onClick={() => onSelectSlot(slot)}
                      className={slotBtnClass}
                      id={`cal-slot-${slot.replace(/\s+/g, '')}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Clock className={`w-4.5 h-4.5 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                        <span className="text-sm font-semibold tracking-tight">{slot}</span>
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20">
                        {isBooked ? 'Terisi' : isSelected ? 'Dipilih' : 'Tersedia'}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-gray-400 flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-2xl">
                <AlertCircle className="w-8 h-8 text-gray-300 mb-2.5 animate-pulse" />
                <span className="text-sm font-sans font-medium">Pilih tanggal terlebih dahulu</span>
              </div>
            )}
          </div>

          {selectedDate && selectedSlot && (
            <div className="mt-6 pt-5 border-t border-slate-100 bg-white" id="cal-selected-summary">
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Konfirmasi Waktu</span>
                  <span className="text-xs font-semibold text-slate-700">{selectedSlot}</span>
                </div>
                <div className="px-3.5 py-1.5 bg-emerald-50 rounded-lg text-emerald-600 text-xs font-bold font-sans">
                  Sesi Siap Dibooking
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
