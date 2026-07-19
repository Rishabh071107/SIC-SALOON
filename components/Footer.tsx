import Link from "next/link";
import {
  Scissors, Instagram, Facebook, MapPin, Phone, Mail, Clock,
} from "lucide-react";

export default function Footer() {
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Book Appointment", href: "/booking" },
  ];

  return (
    <footer className="bg-[#2B2B2B] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#5F8D6D] flex items-center justify-center">
                <Scissors className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl font-poppins">Binary<span className="text-[#5F8D6D]">Brains</span></span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-sm font-sans">
              Your family's trusted grooming destination. Professional, hygienic, and welcoming — since 2009.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#5F8D6D] transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-semibold text-sm mb-5 text-white/80 font-poppins">Navigation</h4>
            <div className="space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-white/50 hover:text-white transition-colors font-sans"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-semibold text-sm mb-5 text-white/80 font-poppins">Contact</h4>
            <div className="space-y-3 text-sm text-white/50 font-sans">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/30" />
                <span>42, 1st Cross, Koramangala 4th Block, Bangalore — 560034</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 flex-shrink-0 text-white/30" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 flex-shrink-0 text-white/30" />
                <span>hello@binarybrains.in</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 flex-shrink-0 text-white/30" />
                <span>Mon–Sat: 9AM–8PM · Sun: 10AM–6PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs font-sans">© 2026 Binary Brains. All rights reserved.</p>
          <p className="text-white/30 text-xs font-sans">Made with care in Bangalore ✦</p>
        </div>
      </div>
    </footer>
  );
}
