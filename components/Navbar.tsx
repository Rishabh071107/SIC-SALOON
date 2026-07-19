"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scissors, Phone, MessageCircle, Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const showBackground = isScrolled || !isHome;

  const navLinks = [
    { href: "/", label: "Home", active: pathname === "/" },
    { href: "/services", label: "Services", active: pathname === "/services" },
    { href: "/gallery", label: "Gallery", active: pathname === "/gallery" },
    { href: "/booking", label: "Book Appointment", active: pathname === "/booking" },
  ];

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${showBackground ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#5F8D6D] flex items-center justify-center">
            <Scissors className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-[#2B2B2B] font-poppins">
            Binary<span className="text-[#5F8D6D]">Brains</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors font-sans ${l.active ? "text-[#5F8D6D]" : "text-[#2B2B2B] hover:text-[#5F8D6D]"}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+919876543210" className="flex items-center gap-1.5 text-sm text-[#6B7280] hover:text-[#2B2B2B] transition-colors font-sans">
            <Phone className="w-4 h-4" /> Call
          </a>
          <a href="https://wa.me/919876543210" className="flex items-center gap-1.5 text-sm text-[#25D366] hover:text-[#128C7E] transition-colors font-sans">
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
          <Link href="/booking" className="bg-[#C97C5D] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#b86b4c] transition-colors font-sans">
            Book Now
          </Link>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-xl hover:bg-[#EEF5F1] transition-colors">
          {mobileOpen ? <X className="w-6 h-6 text-[#2B2B2B]" /> : <Menu className="w-6 h-6 text-[#2B2B2B]" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#F0EDE9] px-6 py-4 space-y-3">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className={`block w-full text-left text-sm font-medium py-2 hover:text-[#5F8D6D] transition-colors font-sans ${l.active ? "text-[#5F8D6D]" : "text-[#2B2B2B]"}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/booking"
            onClick={() => setMobileOpen(false)}
            className="block text-center w-full bg-[#C97C5D] text-white py-3 rounded-xl text-sm font-semibold mt-2 font-sans"
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
}
