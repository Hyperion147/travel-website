"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/pages/landing/navbar";
import {
  FaHotel,
  FaPlane,
  FaUtensils,
  FaClock,
  FaMapMarkerAlt,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const packages = [
  {
    id: 1,
    title: "Tulum Beach Retreat",
    location: "Tulum, Mexico",
    image: "/tulum.webp",
    price: "$1,299",
    duration: "5 Days / 4 Nights",
    hotel: "Azulik Eco-Resort",
    rating: 4.8,
    features: [
      "Ocean View Suite",
      "All-Inclusive Dining",
      "Yoga Sessions",
      "Airport Transfer",
    ],
  },
  {
    id: 2,
    title: "Kyoto Cultural Dive",
    location: "Kyoto, Japan",
    image: "/kyoto.webp",
    price: "$2,450",
    duration: "7 Days / 6 Nights",
    hotel: "Ritz-Carlton Kyoto",
    rating: 4.9,
    features: [
      "Traditional Ryokan Stay",
      "Tea Ceremony",
      "Private Temple Tour",
      "Bullet Train Pass",
    ],
  },
  {
    id: 3,
    title: "Santorini Sunset Bliss",
    location: "Santorini, Greece",
    image: "/santorini.webp",
    price: "$3,100",
    duration: "6 Days / 5 Nights",
    hotel: "Canaves Oia Epitome",
    rating: 5.0,
    features: [
      "Private Infinity Pool",
      "Catamaran Cruise",
      "Wine Tasting",
      "Daily Breakfast",
    ],
  },
  {
    id: 4,
    title: "Swiss Alps Adventure",
    location: "Zermatt, Switzerland",
    image: "/swiss_alps.webp",
    price: "$4,200",
    duration: "8 Days / 7 Nights",
    hotel: "The Omnia",
    rating: 4.9,
    features: [
      "Ski-in/Ski-out",
      "Spa Access",
      "Gourmet Dinner",
      "Helicopter Tour",
    ],
  },
];

export default function Packages() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      // Title Animation
      tl.from(".page-header-item", {
        y: 30, // Subtle move up
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Cards Stagger Animation
      tl.from(
        ".package-card",
        {
          y: 100,
          opacity: 0, // Ensure it fades in
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
        },
        "-=0.5"
      ); // Overlap slightly with title animation
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      className="bg-background min-h-screen font-sans text-foreground selection:bg-primary selection:text-black"
    >
      <Navbar />

      <main className="pt-32 pb-12 px-6 md:px-12 max-w-8xl mx-auto">
        {/* Header */}
        <header className="text-center flex flex-col items-center pb-12">
          <div className="page-header-item inline-block border border-foreground/10 bg-white/5 backdrop-blur-md px-6 py-2 rounded-full mb-6">
            <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">
              Curated Experiences
            </span>
          </div>
          <h1 className="page-header-item text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Exclusive{" "}
            <span className="text-primary/80 italic font-serif">Journeys</span>
          </h1>
          <p className="page-header-item text-foreground/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Discover our hand-picked collection of premium packages. From serene
            beach retreats to cultural city dives, we offer the finest
            accommodations.
          </p>
        </header>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="package-card group w-full bg-secondary/10 border border-foreground/5 rounded-[2rem] overflow-hidden hover:border-primary/30 hover:bg-secondary/20 transition-[border-color,background-color,box-shadow] duration-500 hover:shadow-2xl hover:shadow-primary/5 cursor-pointer flex flex-col md:flex-row h-auto md:h-[22rem]"
            >
              {/* Image Section (Left/Top) */}
              <div className="relative w-full md:w-2/5 h-64 md:h-full overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  className="object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 transition-colors duration-500" />
                <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <FaStar className="text-primary" /> {pkg.rating}
                </div>
              </div>

              {/* Content Section (Right/Bottom) */}
              <div className="flex-1 p-8 flex flex-col justify-between relative">
                {/* Decorative circle */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
                      <FaMapMarkerAlt /> {pkg.location}
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold mb-3 leading-tight group-hover:text-primary transition-colors duration-300">
                    {pkg.title}
                  </h2>

                  <div className="flex items-center gap-3 text-foreground/70 text-sm mb-6 bg-white/5 w-fit px-3 py-1.5 rounded-lg border border-white/5">
                    <FaHotel className="text-primary" />
                    <span className="font-medium">{pkg.hotel}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-6">
                    {pkg.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-foreground/50 group-hover:text-foreground/70 transition-colors"
                      >
                        <div className="w-1 h-1 rounded-full bg-primary" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-end justify-between border-t border-foreground/5 pt-6 mt-2">
                  <div>
                    <div className="text-xs text-foreground/40 mb-1">
                      Starting from
                    </div>
                    <div className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {pkg.price}
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-center gap-1">
                    <div className="text-xs text-foreground/40 font-mono mb-2">
                      {pkg.duration}
                    </div>
                    <button className="px-6 py-2 rounded-full bg-primary text-accent-foreground font-bold text-sm active:scale-95 transition-transform duration-300 opacity-0 group-hover:opacity-100 cursor-pointer">
                      Book Now
                    </button>
                    {/* Button placeholder for mobile/default state if needed, but animating it in looks premium */}
                    <div className="px-arrow text-primary text-2xl group-hover:opacity-0 transition-opacity absolute right-8 bottom-8 py-2">
                      <FaArrowRight />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
