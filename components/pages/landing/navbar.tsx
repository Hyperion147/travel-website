import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Destinations", href: "" },
    { name: "Packages", href: "/packages" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/#cta" },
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

  // Prevent scrolling when mobile menu is open
  if (typeof window !== "undefined") {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 md:px-24 transition-colors duration-300"
        onMouseLeave={() => setIsDestinationsOpen(false)}
      >
        {/* Left: Logo */}
        <a
          className={`text-2xl font-bold tracking-tighter transition-colors duration-300 z-50 relative ${
            isDestinationsOpen || isMobileMenuOpen
              ? "text-primary"
              : "text-foreground"
          }`}
          href="/"
        >
          Travel
        </a>

        {/* Right: Navigation & CTA (Desktop) */}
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

          <Link
            href="/#calendar"
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 inline-block ${
              isDestinationsOpen
                ? "bg-primary text-accent-foreground hover:shadow-[0_0_5px_rgba(255,248,212,0.8)]"
                : "bg-foreground text-background hover:bg-primary"
            }`}
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-foreground z-50 relative p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span
              className={`w-full h-0.5 bg-current transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-45 translate-y-2.5" : ""
              }`}
            />
            <span
              className={`w-full h-0.5 bg-current transition-all duration-300 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-full h-0.5 bg-current transition-all duration-300 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-background z-40 transition-all duration-500 flex flex-col items-center justify-center gap-8 md:hidden ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="w-full max-h-[80vh] overflow-y-auto px-6">
          <ul className="flex flex-col items-center gap-6 text-center w-full">
            {navLinks.map((link) => (
              <li key={link.name} className="w-full">
                {link.name === "Destinations" ? (
                  <div className="flex flex-col items-center w-full">
                    <button
                      onClick={() => setIsDestinationsOpen(!isDestinationsOpen)}
                      className="text-3xl font-bold text-foreground hover:text-primary transition-colors flex items-center gap-2"
                    >
                      {link.name}
                      <span
                        className={`text-sm transition-transform duration-300 ${
                          isDestinationsOpen ? "rotate-180" : ""
                        }`}
                      >
                        ▼
                      </span>
                    </button>
                    {/* Cloud/Mobile Dropdown */}
                    <div
                      className={`overflow-hidden transition-all duration-500 w-full ${
                        isDestinationsOpen
                          ? "max-h-[1000px] opacity-100 mt-4"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="flex flex-col gap-6 pb-4">
                        {regions.map((region) => (
                          <div
                            key={region.name}
                            className="flex flex-col gap-2"
                          >
                            <h4 className="text-primary text-xs font-bold uppercase tracking-widest opacity-70">
                              {region.name}
                            </h4>
                            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
                              {region.cities.map((city) => (
                                <Link
                                  key={city}
                                  href={`/destinations/${city
                                    .toLowerCase()
                                    .replace(/ /g, "-")}`}
                                  className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors"
                                  onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    setIsDestinationsOpen(false);
                                  }}
                                >
                                  {city}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    className="text-3xl font-bold text-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex justify-center w-full">
            <Link
              href="/#calendar"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-8 py-3 rounded-full text-lg font-bold bg-primary text-accent-foreground hover:shadow-[0_0_10px_rgba(255,248,212,0.8)] transition-all"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>

      {/* Mega Menu Dropdown (Desktop) */}
      <div
        className={`fixed top-0 left-0 w-full bg-background z-40 transition-all duration-500 ease-in-out overflow-hidden hidden md:block ${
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
                        href={`/destinations/${city
                          .toLowerCase()
                          .replace(/ /g, "-")}`}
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
