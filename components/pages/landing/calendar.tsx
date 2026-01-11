"use client";
import { useState, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const globeRef = useRef<HTMLDivElement>(null);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const prevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const handleDateClick = (day: number) => {
    setSelectedDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    );
  };

  // No Globe Animation needed anymore

  return (
    <section
      id="calendar"
      className="w-full mx-auto py-12 px-4 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
    >
      {/* Left Column: Trip Preview (Boarding Pass) */}
      <div className="w-full flex items-center justify-center perspective-[1000px]">
        <div className="relative w-full max-w-[380px] bg-secondary/20 backdrop-blur-2xl border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.02] group">
          {/* Top Image Section */}
          <div className="relative h-40 w-full overflow-hidden">
            <div className="absolute inset-0 bg-secondary/50 z-10"></div>
            {/* Decorative circles */}
            <div className="absolute top-4 left-4 w-12 h-12 rounded-full border-2 border-white/20 z-20"></div>
            <div className="absolute top-4 left-8 w-12 h-12 rounded-full border-2 border-white/20 z-20"></div>

            <div className="absolute bottom-4 left-6 z-20">
              <span className="text-white/60 text-xs font-mono uppercase tracking-widest">
                Destination
              </span>
              <h3 className="text-white text-3xl font-bold tracking-tight">
                Tokyo
              </h3>
            </div>

            <div className="absolute top-6 right-6 z-20 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
              <span className="text-white text-xs font-bold">First Class</span>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="p-6 relative">
            {/* Cutout Circles for Ticket effect */}
            <div className="absolute -top-3 -left-3 w-6 h-6 bg-background rounded-full z-20"></div>
            <div className="absolute -top-3 -right-3 w-6 h-6 bg-background rounded-full z-20"></div>

            {/* Dashed Separator */}
            <div className="absolute top-0 left-4 right-4 border-t-2 border-dashed border-foreground/10"></div>

            <div className="flex justify-between items-center mb-6 mt-4">
              <div className="text-center">
                <span className="text-3xl md:text-4xl font-black text-foreground block">
                  JFK
                </span>
                <span className="text-xs text-foreground/40 uppercase tracking-wider">
                  New York
                </span>
              </div>
              <div className="flex-1 px-4 flex flex-col items-center">
                <div className="w-full h-[2px] bg-primary/30 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <span className="text-xs text-primary font-bold mt-2">
                  14h 30m
                </span>
              </div>
              <div className="text-center">
                <span className="text-3xl md:text-4xl font-black text-foreground block">
                  HND
                </span>
                <span className="text-xs text-foreground/40 uppercase tracking-wider">
                  Haneda
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <span className="text-xs text-foreground/40 uppercase tracking-widest block mb-1">
                  Date
                </span>
                <span className="text-foreground font-bold font-mono">
                  {selectedDate
                    ? selectedDate.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })
                    : "--/--"}
                </span>
              </div>
              <div>
                <span className="text-xs text-foreground/40 uppercase tracking-widest block mb-1">
                  Time
                </span>
                <span className="text-foreground font-bold font-mono">
                  10:45 AM
                </span>
              </div>
              <div>
                <span className="text-xs text-foreground/40 uppercase tracking-widest block mb-1">
                  Flight
                </span>
                <span className="text-foreground font-bold font-mono">
                  JL 005
                </span>
              </div>
              <div>
                <span className="text-xs text-foreground/40 uppercase tracking-widest block mb-1">
                  Gate
                </span>
                <span className="text-foreground font-bold font-mono">A12</span>
              </div>
            </div>

            {/* Barcode Section */}
            <div className="relative h-14 w-full flex items-center justify-center opacity-60">
              <div className="w-full h-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Code_128_barcode_sample_2.svg/1200px-Code_128_barcode_sample_2.svg.png')] bg-cover bg-center grayscale opacity-50"></div>
              {/* Scanning Line Animation */}
              <div className="absolute top-0 bottom-0 w-[2px] bg-primary h-full animate-[scan_2s_ease-in-out_infinite] shadow-[0_0_10px_rgba(163,176,135,0.8)]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Calendar */}
      <div className="w-full max-w-xl mx-auto">
        <div className="bg-secondary/30 backdrop-blur-xl border border-foreground/10 p-6 rounded-[2rem] shadow-2xl relative overflow-hidden">
          {/* Decorative blurred blobs */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-[50px] pointer-events-none"></div>
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-foreground/5 rounded-full blur-[50px] pointer-events-none"></div>

          {/* Header */}
          <div className="flex justify-between items-center mb-6 relative z-10">
            <div>
              <span className="text-primary text-sm font-bold uppercase tracking-widest block mb-1">
                Plan Your Trip
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                {months[currentDate.getMonth()]}{" "}
                <span className="text-foreground/50">
                  {currentDate.getFullYear()}
                </span>
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={prevMonth}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-foreground/10 hover:bg-primary hover:text-background hover:border-primary transition-colors text-foreground"
              >
                <FaChevronLeft />
              </button>
              <button
                onClick={nextMonth}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-foreground/10 hover:bg-primary hover:text-background hover:border-primary transition-colors text-foreground"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-y-4 gap-x-2 text-center relative z-10">
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className="text-foreground/40 text-xs font-bold uppercase tracking-wider py-2"
              >
                {day}
              </div>
            ))}

            {/* Empty cells for start of month */}
            {[...Array(getFirstDayOfMonth(currentDate))].map((_, i) => (
              <div key={`empty-${i}`} className="p-2"></div>
            ))}

            {/* Dates */}
            {[...Array(getDaysInMonth(currentDate))].map((_, i) => {
              const date = i + 1;
              const isSelected =
                selectedDate?.getDate() === date &&
                selectedDate?.getMonth() === currentDate.getMonth() &&
                selectedDate?.getFullYear() === currentDate.getFullYear();
              const isToday =
                new Date().getDate() === date &&
                new Date().getMonth() === currentDate.getMonth() &&
                new Date().getFullYear() === currentDate.getFullYear();

              return (
                <button
                  key={date}
                  onClick={() => handleDateClick(date)}
                  className={`
                                        aspect-square flex items-center justify-center rounded-full text-sm font-bold transition-all duration-300 relative group
                                        ${
                                          isSelected
                                            ? "bg-primary text-background shadow-[0_0_15px_rgba(163,176,135,0.5)] scale-105 z-10"
                                            : "text-foreground hover:bg-foreground/5 hover:scale-105"
                                        }
                                        ${
                                          isToday && !isSelected
                                            ? "border border-primary text-primary"
                                            : ""
                                        }
                                    `}
                >
                  {date}
                </button>
              );
            })}
          </div>

          {/* Selected Date Summary */}
          <div className="mt-8 pt-6 border-t border-foreground/10 flex justify-between items-center relative z-10">
            <div className="text-foreground/60 text-sm">Selected Date</div>
            <div className="text-foreground font-bold font-mono">
              {selectedDate
                ? selectedDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })
                : "Select a date"}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calendar;
