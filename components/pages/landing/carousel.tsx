"use client";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const destinations = [
    {
      title: "Tropical Paradise",
      image: "/beach.png",
      desc: "Relax in overwater bungalows.",
      location: "Maldives",
    },
    {
      title: "Neon Nights",
      image: "/city.png",
      desc: "Experience the cyberpunk future.",
      location: "Tokyo",
    },
    {
      title: "Ancient Mysteries",
      image: "/ruins.png",
      desc: "Discover lost civilizations.",
      location: "Machu Picchu",
    },
    {
      title: "Alpine Wonders",
      image: "/hero.png",
      desc: "Ski through the clouds.",
      location: "Swiss Alps",
    },
    {
      title: "Desert Mirage",
      image: "/beach.png", // Reusing for demo, ideally a desert image
      desc: "Golden sands stretching forever.",
      location: "Dubai",
    },
    {
      title: "Urban Jungle",
      image: "/city.png", // Reusing
      desc: "Concrete dreams.",
      location: "New York",
    },
  ];

  const getVisibleItems = () => {
    const total = destinations.length;
    const prev = (currentIndex - 1 + total) % total;
    const next = (currentIndex + 1) % total;
    return { prev, current: currentIndex, next };
  };

  const { prev, current, next } = getVisibleItems();

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % destinations.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + destinations.length) % destinations.length
    );
  };

  useGSAP(
    () => {
      // Animate transition here if needed, or rely on CSS transitions for simplicity in 3-item layout
      // For complex 3D carousel, CSS transitions on the transform/width/opacity properties often feel smoothest
    },
    { scope: containerRef, dependencies: [currentIndex] }
  );

  return (
    <div
      ref={containerRef}
      className="w-full max-w-[1920px] mx-auto py-20 px-6 md:px-16 overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-col mb-8">
        <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-foreground mb-4">
          Destinations
        </h2>
        <div className="w-24 h-1 bg-primary"></div>
      </div>

      {/* 3-Item Focused Carousel */}
      <div className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center perspective-1000">
        {destinations.map((dest, i) => {
          const total = destinations.length;
          // Calculate shortest effective distance (circular)
          let diff = (i - currentIndex) % total;
          if (diff > total / 2) diff -= total;
          if (diff < -total / 2) diff += total;

          // Determine position state
          const isActive = diff === 0;
          const isLeft = diff === -1;
          const isRight = diff === 1;
          const isVisible = isActive || isLeft || isRight;

          // Base transform styles
          let transformClass = "translate-x-0 scale-50 opacity-0 z-0"; // Hidden default

          if (isActive) {
            transformClass = "translate-x-0 scale-100 opacity-100 z-30";
          } else if (isLeft) {
            transformClass =
              "-translate-x-[15%] md:-translate-x-[60%] scale-[0.9] md:scale-[0.8] opacity-60 z-20 hover:opacity-80";
          } else if (isRight) {
            transformClass =
              "translate-x-[15%] md:translate-x-[60%] scale-[0.9] md:scale-[0.8] opacity-60 z-20 hover:opacity-80";
            // Handle buffer items for smooth wrap-around entrance/exit - keep them just off-screen
          } else if (diff > 1) {
            transformClass = "translate-x-[200%] md:translate-x-[120%] scale-[0.5] opacity-0 z-10";
          } else if (diff < -1) {
            transformClass = "-translate-x-[200%] md:-translate-x-[120%] scale-[0.5] opacity-0 z-10";
          }

          return (
            <div
              key={i}
              className={`absolute w-[85%] md:w-[60%] h-full transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer ${transformClass}`}
              onClick={() => {
                if (isLeft) prevSlide();
                if (isRight) nextSlide();
              }}
            >
              <div className="relative w-full h-full overflow-hidden bg-secondary border border-foreground/10 rounded-xl shadow-2xl">
                <Image
                  src={dest.image}
                  alt={dest.title}
                  fill
                  className="object-cover"
                />
                <div
                  className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${
                    isActive ? "bg-transparent" : ""
                  }`}
                ></div>

                {/* Content - Only show full content on active slide */}
                <div
                  className={`absolute bottom-0 left-0 p-6 md:p-12 w-full transition-all duration-500 transform ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <div className="bg-background/80 backdrop-blur-sm p-4 md:p-6 rounded-xl border border-white/10 shadow-lg max-w-lg">
                    <span className="text-primary font-mono text-xs tracking-widest uppercase mb-2 block">
                      {dest.location}
                    </span>
                    <h3 className="text-2xl md:text-4xl font-bold text-foreground mb-2">
                      {dest.title}
                    </h3>
                    <p className="text-foreground/70 text-sm md:text-base">
                      {dest.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex justify-center mt-12 gap-8">
        <button
          onClick={prevSlide}
          className="w-14 h-14 flex items-center rounded-full justify-center bg-transparent border border-foreground/20 text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all duration-300 group"
        >
          <span className="text-xl group-hover:-translate-x-px transition-transform">
            <FaAngleLeft />
          </span>
        </button>
        <button
          onClick={nextSlide}
          className="w-14 h-14 flex items-center rounded-full justify-center bg-transparent border border-foreground/20 text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all duration-300 group"
        >
          <span className="text-xl group-hover:translate-x-px transition-transform">
            <FaAngleRight />
          </span>
        </button>
      </div>
    </div>
  );
};

export default Carousel;
