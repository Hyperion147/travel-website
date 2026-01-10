import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false);

  const navLinks = [
    { name: "Destinations", href: "/destinations" },
    { name: "Packages", href: "/packages" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const regions = [
    {
      name: "Europe",
      cities: ["Paris", "Rome", "London", "Berlin", "Santorini"],
    },
    {
      name: "Asia",
      cities: ["Tokyo", "Bali", "Dubai", "Kyoto", "Singapore"],
    },
    {
      name: "Americas",
      cities: ["New York", "Los Angeles", "Cancun", "Rio de Janeiro"],
    },
    {
      name: "Oceania",
      cities: ["Sydney", "Melbourne", "Auckland", "Bora Bora"],
    },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 md:px-24 transition-colors duration-300"
        onMouseLeave={() => setIsDestinationsOpen(false)}
      >
        {/* Left: Logo */}
        <div
          className={`text-2xl font-bold tracking-tighter transition-colors duration-300 ${
            isDestinationsOpen ? "text-primary" : "text-foreground"
          }`}
        >
          Travel
        </div>

        {/* Right: Navigation & CTA */}
        <div
          className={`hidden md:flex items-center gap-8 px-6 pl-12 py-2 rounded-full transition-all duration-300 ${
            isDestinationsOpen
              ? "bg-transparent text-primary"
              : "bg-white/80 backdrop-blur-sm text-black"
          }`}
        >
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li
                key={link.name}
                onMouseEnter={() =>
                  link.name === "Destinations" && setIsDestinationsOpen(true)
                }
              >
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative group ${
                    isDestinationsOpen
                      ? "text-primary hover:text-foreground"
                      : "text-background"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full ${
                      isDestinationsOpen ? "bg-foreground" : "bg-background"
                    }`}
                  ></span>
                </Link>
              </li>
            ))}
          </ul>

          <button
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
              isDestinationsOpen
                ? "bg-primary text-accent-foreground hover:shadow-[0_0_5px_rgba(255,248,212,0.8)]"
                : "bg-foreground text-background hover:bg-primary"
            }`}
          >
            Book Now
          </button>
        </div>

        {/* Mobile Menu Toggle (Simplified placeholder) */}
        <button className="md:hidden text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </nav>

      {/* Mega Menu Dropdown */}
      <div
        className={`fixed top-0 left-0 w-full bg-background z-40 transition-all duration-500 ease-in-out overflow-hidden ${
          isDestinationsOpen ? "h-[50vh] opacity-100" : "h-0 opacity-0"
        }`}
        onMouseEnter={() => setIsDestinationsOpen(true)}
        onMouseLeave={() => setIsDestinationsOpen(false)}
      >
        <div className="h-full w-full flex items-center justify-start px-16">
          <div className="max-w-7xl w-full h-full">
            <div className="grid grid-cols-4 w-full h-full">
              {regions.map((region, i) => (
                <div
                  key={region.name}
                  className={`h-full pt-32 px-8 ${
                    i !== regions.length - 1
                      ? "border-r border-foreground/10"
                      : ""
                  }`}
                >
                  <h3 className="text-primary text-sm font-bold uppercase tracking-widest mb-8">
                    {region.name}
                  </h3>
                  <div className="flex flex-col gap-4">
                    {region.cities.map((city) => (
                      <Link
                        href={`/destinations/${city.toLowerCase()}`}
                        key={city}
                        className="text-2xl text-foreground font-bold hover:text-primary transition-colors cursor-pointer w-fit relative group"
                      >
                        {city}
                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
