"use client";

import { useRef, useState, useMemo } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/pages/landing/navbar";
import Footer from "@/components/global/Footer";
import {
  FaHotel,
  FaMapMarkerAlt,
  FaStar,
  FaArrowRight,
  FaFilter,
  FaBus,
  FaCar,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

interface Package {
  id: number;
  title: string;
  location: string;
  region: string;
  city: string; // Added for filtering
  image: string;
  price: string;
  duration: string;
  hotel: string;
  rating: number;
  features: string[];
}

const packagesData: Package[] = [
  // North India
  {
    id: 1,
    title: "Kashmir Paradise Tour",
    location: "Srinagar & Gulmarg",
    region: "North India",
    city: "Jammu & Kashmir",
    image:
      "https://images.unsplash.com/photo-1689962722504-90a73cff0ef0?q=80&w=800&auto=format&fit=crop",
    price: "₹25,000",
    duration: "6 Days / 5 Nights",
    hotel: "The Lalit Grand Palace",
    rating: 4.9,
    features: ["Shikara Ride", "Cable Car", "Houseboat Stay", "Mughal Gardens"],
  },
  {
    id: 2,
    title: "Ladakh Bike Expedition",
    location: "Leh, Nubra, Pangong",
    region: "North India",
    city: "Ladakh",
    image:
      "https://images.unsplash.com/photo-1626444696812-fea2f5c5c11a?q=80&w=800&auto=format&fit=crop",
    price: "₹35,000",
    duration: "8 Days / 7 Nights",
    hotel: "Grand Dragon Ladakh",
    rating: 4.8,
    features: ["Bike Rental", "Camping", "Permits", "Camel Ride"],
  },
  {
    id: 3,
    title: "Himachal Scenic Drive",
    location: "Shimla & Manali",
    region: "North India",
    city: "Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1609523660193-217b488aa8f2?q=80&w=800&auto=format&fit=crop",
    price: "₹18,500",
    duration: "7 Days / 6 Nights",
    hotel: "Wildflower Hall",
    rating: 4.7,
    features: [
      "Private Cab",
      "River Rafting",
      "Exploring Mall Road",
      "Solang Valley",
    ],
  },
  {
    id: 4,
    title: "Spiritual Uttarakhand",
    location: "Rishikesh & Haridwar",
    region: "North India",
    city: "Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1650341259809-9314b0de9268?q=80&w=800&auto=format&fit=crop",
    price: "₹15,000",
    duration: "5 Days / 4 Nights",
    hotel: "Ananda in the Himalayas",
    rating: 4.8,
    features: ["Yoga Session", "Ganga Aarti", "Rafting", "Nature Walk"],
  },

  // South India
  {
    id: 5,
    title: "Kerala Backwaters & Hills",
    location: "Munnar & Alleppey",
    region: "South India",
    city: "Kerala",
    image:
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=800&auto=format&fit=crop",
    price: "₹22,000",
    duration: "6 Days / 5 Nights",
    hotel: "Spice Tree Munnar",
    rating: 4.9,
    features: [
      "Houseboat Cruise",
      "Tea Museum",
      "Ayurvedic Massage",
      "Kathakali Show",
    ],
  },
  {
    id: 6,
    title: "Royal Mysore & Coorg",
    location: "Mysore & Coorg",
    region: "South India",
    city: "Karnataka",
    image:
      "https://images.unsplash.com/photo-1657856855186-7cf4909a4f78?q=80&w=800&auto=format&fit=crop",
    price: "₹20,000",
    duration: "5 Days / 4 Nights",
    hotel: "Radisson Blu Plaza",
    rating: 4.7,
    features: [
      "Palace Tour",
      "Coffee Plantation",
      "Elephants Dubare",
      "Abbey Falls",
    ],
  },
  {
    id: 7,
    title: "Temple Trails of Tamil Nadu",
    location: "Madurai & Rameswaram",
    region: "South India",
    city: "Tamil Nadu",
    image:
      "https://images.unsplash.com/photo-1692173248120-59547c3d4653?q=80&w=800&auto=format&fit=crop",
    price: "₹16,500",
    duration: "4 Days / 3 Nights",
    hotel: "Heritage Madurai",
    rating: 4.6,
    features: [
      "Temple Dartshan",
      "Dhanushkodi",
      "Local Cuisine",
      "Beach Visit",
    ],
  },

  // West
  {
    id: 8,
    title: "Goa Beach Party & Chill",
    location: "North Goa",
    region: "West & Central",
    city: "Goa",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop",
    price: "₹28,000",
    duration: "5 Days / 4 Nights",
    hotel: "W Goa",
    rating: 4.8,
    features: ["Private Party", "Water Sports", "Casino Entry", "Fort Tour"],
  },
  {
    id: 9,
    title: "Royal Rajasthan Heritage",
    location: "Jaipur & Udaipur",
    region: "West & Central",
    city: "Rajasthan",
    image:
      "https://images.unsplash.com/photo-1534758607507-754e582adfa4?q=80&w=800&auto=format&fit=crop",
    price: "₹32,000",
    duration: "6 Days / 5 Nights",
    hotel: "Rambagh Palace",
    rating: 4.9,
    features: [
      "Amber Fort Sound & Light",
      "Lake Pichola Boat",
      "Folk Dance",
      "Vintage Car Ride",
    ],
  },

  // East
  {
    id: 10,
    title: "Darjeeling Tea & Toy Train",
    location: "Darjeeling",
    region: "East & North East",
    city: "West Bengal",
    image:
      "https://images.unsplash.com/photo-1514250609276-c577268ef8fb?q=80&w=800&auto=format&fit=crop",
    price: "₹18,000",
    duration: "5 Days / 4 Nights",
    hotel: "Windamere Hotel",
    rating: 4.7,
    features: [
      "Toy Train Ride",
      "Tea Garden Walk",
      "Tiger Hill Sunrise",
      "Monastery",
    ],
  },
  {
    id: 11,
    title: "Mystical Meghalaya",
    location: "Shillong & Cherrapunji",
    region: "East & North East",
    city: "Meghalaya",
    image:
      "https://images.unsplash.com/photo-1608884941702-37653a75a725?q=80&w=800&auto=format&fit=crop",
    price: "₹24,000",
    duration: "6 Days / 5 Nights",
    hotel: "Ri Kynjai",
    rating: 4.8,
    features: [
      "Double Decker Bridge",
      "Living Root Bridges",
      "Waterfall Hike",
      "Cave Exploration",
    ],
  },
];

const regions = [
  "All Regions",
  "North India",
  "South India",
  "West & Central",
  "East & North East",
];
// Extract unique cities based on current packages
const cities = [
  "All Locations",
  ...Array.from(new Set(packagesData.map((p) => p.city))),
];

export default function Packages() {
  const container = useRef<HTMLDivElement>(null);
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [selectedCity, setSelectedCity] = useState("All Cities");

  const filteredPackages = useMemo(() => {
    return packagesData.filter((pkg) => {
      const regionMatch =
        selectedRegion === "All Regions" || pkg.region === selectedRegion;
      const cityMatch =
        selectedCity === "All Cities" || pkg.city === selectedCity;
      return regionMatch && cityMatch;
    });
  }, [selectedRegion, selectedCity]);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.from(".page-header-item", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Simple fade in for cards as list updates
      gsap.fromTo(
        ".package-card",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          overwrite: "auto",
          ease: "power2.out",
        }
      );
    },
    { scope: container, dependencies: [filteredPackages] }
  );

  return (
    <div
      ref={container}
      className="bg-background min-h-screen font-sans text-foreground selection:bg-primary selection:text-black flex flex-col"
    >
      <Navbar />

      <main className="flex-1 pt-32 pb-12 px-6 md:px-12 max-w-8xl mx-auto w-full">
        {/* Header */}
        <header className="text-center flex flex-col items-center pb-12">
          <div className="page-header-item inline-block border border-foreground/10 bg-foreground/5 backdrop-blur-md px-6 py-2 rounded-full mb-6">
            <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">
              Curated Experiences
            </span>
          </div>
          <h1 className="page-header-item text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Our Exclusive{" "}
            <span className="text-primary italic font-serif">Packages</span>
          </h1>
          <p className="page-header-item text-foreground/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Discover our hand-picked collection of premium journeys across
            India.
          </p>
        </header>

        {/* Filters */}
        <div className="page-header-item flex flex-wrap justify-center gap-4 mb-12">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-foreground/50">
              <FaFilter />
            </div>
            <select
              value={selectedRegion}
              onChange={(e) => {
                setSelectedRegion(e.target.value);
                setSelectedCity("All Cities"); // Reset city on region change
              }}
              className="pl-10 pr-8 py-3 bg-foreground/5 border border-foreground/10 rounded-sm focus:outline-none focus:border-primary appearance-none text-sm font-bold uppercase tracking-wider cursor-pointer hover:bg-foreground/10 transition-colors min-w-[200px]"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-foreground/50">
              <FaMapMarkerAlt />
            </div>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="pl-10 pr-8 py-3 bg-foreground/5 border border-foreground/10 rounded-sm focus:outline-none focus:border-primary appearance-none text-sm font-bold uppercase tracking-wider cursor-pointer hover:bg-foreground/10 transition-colors min-w-[200px]"
            >
              {/* Filter cities to only show those in selected region if relevant, or all */}
              {cities
                .filter(
                  (c) =>
                    c === "All Cities" ||
                    selectedRegion === "All Regions" ||
                    packagesData.find(
                      (p) => p.city === c && p.region === selectedRegion
                    )
                )
                .map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPackages.length > 0 ? (
            filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="package-card group w-full bg-background border border-foreground/10 rounded-sm overflow-hidden hover:border-primary/50 transition-all duration-300 flex flex-col md:flex-row h-auto md:h-[22rem]"
              >
                {/* Image Section */}
                <div className="relative w-full md:w-2/5 h-64 md:h-full overflow-hidden">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className="object-cover transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                  <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-md px-3 py-1 rounded-sm text-xs font-bold flex items-center gap-1 shadow-sm">
                    <FaStar className="text-primary" /> {pkg.rating}
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex-1 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
                        <FaMapMarkerAlt /> {pkg.location}
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold mb-3 leading-tight group-hover:text-primary transition-colors duration-300">
                      {pkg.title}
                    </h2>

                    <div className="flex items-center gap-3 text-foreground/70 text-sm mb-6 bg-foreground/5 w-fit px-3 py-1.5 rounded-sm">
                      <FaHotel className="text-primary" />
                      <span className="font-medium">{pkg.hotel}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-6">
                      {pkg.features.map((feature, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-xs text-foreground/60"
                        >
                          <div className="w-1 h-1 rounded-full bg-primary" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-end justify-between border-t border-foreground/5 pt-6 mt-2">
                    <div>
                      <div className="text-xs text-foreground/40 mb-1 font-bold uppercase tracking-wider">
                        Starting Per/Person
                      </div>
                      <div className="text-2xl font-bold text-foreground">
                        {pkg.price}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="text-xs text-foreground/50 font-mono">
                        {pkg.duration}
                      </div>

                      <button className="px-6 py-3 rounded-sm bg-primary text-accent-foreground font-bold text-sm hover:brightness-110 active:scale-95 transition-all duration-300 flex items-center gap-2 group-hover:gap-3">
                        Book Now <FaArrowRight className="text-xs" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-foreground/50">
              <p className="text-xl">
                No packages found for the selected filters.
              </p>
              <button
                onClick={() => {
                  setSelectedRegion("All Regions");
                  setSelectedCity("All Cities");
                }}
                className="mt-4 text-accent underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
