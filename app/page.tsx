"use client";
import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const heroTextByWord = "Explore the Unseen";

  useGSAP(
    () => {
      // Hero Animation
      gsap.from(".hero-text-char", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.02,
        ease: "power4.out",
        delay: 0.5,
      });

      gsap.from(".hero-sub", {
        y: 20,
        opacity: 0,
        duration: 1,
        delay: 1.2,
        ease: "power2.out",
      });

      gsap.to(".hero-btn", {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        delay: 1.5,
        ease: "power2.out",
      });

      // Destination Heading Animation
      gsap.from(".destination", {
        scrollTrigger: {
          trigger: ".destination",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y: -20,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1,
        ease: "power3.out",
      });

      // Cards Animation
      gsap.utils.toArray(".destination-card").forEach((card: any, i) => {
        const title = card.querySelector("h3");
        const desc = card.querySelector("p");
        const link = card.querySelector(".card-link");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        tl.from(card, {
          y: -280,
          filter: "blur(4px)",
          duration: 1,
          ease: "power3.out",
        });

        tl.from(
          [title, desc, link],
          {
            y: -20,
            opacity: 0,
            filter: "blur(20px)",
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.6"
        );
      });
    },
    { scope: container }
  );

  const destinations = [
    {
      title: "Tropical Paradise",
      image: "/beach.png",
      desc: "Relax in overwater bungalows.",
    },
    {
      title: "Neon Nights",
      image: "/city.png",
      desc: "Experience the cyberpunk future.",
    },
    {
      title: "Ancient Mysteries",
      image: "/ruins.png",
      desc: "Discover lost civilizations.",
    },
  ];

  return (
    <div
      ref={container}
      className="bg-black min-h-screen font-sans text-white overflow-x-hidden selection:bg-cyan-500 selection:text-black"
    >
      {/* Navigation - Absolute */}
      <nav className="absolute top-0 left-0 w-full z-50 flex justify-between items-center p-6 md:p-10">
        <div className="text-2xl font-bold tracking-tighter">TRAVEL</div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
          <a href="#" className="hover:text-cyan-400 transition-colors">
            DESTINATIONS
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors">
            JOURNALS
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors">
            ABOUT
          </a>
        </div>
        <button className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-cyan-400 hover:text-black transition-colors">
          BOOK NOW
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center text-center px-4">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Hero Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <h1 className="text-6xl md:text-9xl font-bold uppercase tracking-tighter mb-4 overflow-hidden">
            {heroTextByWord.split("").map((char, i) => (
              <span key={i} className="hero-text-char inline-block">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>
          <p className="hero-sub text-lg md:text-xl text-gray-200 max-w-lg mb-8 tracking-wide">
            Journey beyond the map. Discover places that tell a story.
          </p>
          <button className="hero-btn mt-4 px-8 py-4 border backdrop-blur-sm text-lg font-bold uppercase tracking-wider rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all duration-300 scale-90 opacity-0">
            Start Your Trip
          </button>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 destination">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2">
              Popular Destinations
            </h2>
            <p className="text-gray-400">
              Curated experiences for the modern explorer.
            </p>
          </div>
          <button className="text-cyan-400 hover:text-white mt-4 md:mt-0 transition-colors decoration-cyan-400 underline underline-offset-4">
            View all locations
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((dest, i) => (
            <div
              key={i}
              className="destination-card group relative h-[500px] w-full bg-zinc-900 rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image
                src={dest.image}
                alt={dest.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 transition-opacity duration-300"></div>

              <div className="absolute bottom-0 left-0 p-8 w-full z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-3xl font-bold mb-2">{dest.title}</h3>
                <p className="text-gray-300 text-sm mb-2">{dest.desc}</p>
                <div className="card-link flex items-center gap-2 text-cyan-400 text-sm font-bold uppercase tracking-widest">
                  Explore <span className="text-lg">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA / Footer Section */}
      <section className="py-32 bg-zinc-950 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"></div>
        <div className="relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">
            Ready to Go?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            The world is waiting. Book your next adventure with us and get 20%
            off your first trip.
          </p>
          <form className="flex flex-col md:flex-row justify-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 rounded-full bg-zinc-900 border border-zinc-800 focus:outline-none focus:border-cyan-500 text-white w-full"
            />
            <button className="px-8 py-3 rounded-full bg-white text-black font-bold hover:bg-cyan-400 transition-colors whitespace-nowrap">
              Sign Up
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
