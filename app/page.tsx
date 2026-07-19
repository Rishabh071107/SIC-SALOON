import Link from "next/link";
import Image from "next/image";
import {
  Star, Scissors, Shield, ArrowRight, ChevronRight, ChevronDown, Check, MessageCircle,
} from "lucide-react";
import { whyChooseUs, featuredServices, testimonials } from "@/lib/data";
import StarRow from "@/components/StarRow";
import TrustStats from "@/components/TrustStats";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1600&h=900&fit=crop&auto=format"
            alt="Binary Brains Salon"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F5F2]/97 via-[#F7F5F2]/80 to-[#F7F5F2]/20" />
        </div>
        <div className="absolute top-24 right-16 w-80 h-80 bg-[#5F8D6D]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-24 right-48 w-96 h-96 bg-[#D8C4B6]/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#5F8D6D]/10 text-[#5F8D6D] px-4 py-2 rounded-full text-sm font-medium mb-7 font-sans">
              <Star className="w-4 h-4 fill-current" />
              4.9 ★ — Bangalore's Most Trusted Family Salon
            </div>
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-[#2B2B2B] leading-[1.1] mb-6 font-poppins">
              Your Family's<br />
              <span className="text-[#5F8D6D]">Trusted Grooming</span><br />
              Destination
            </h1>
            <p className="text-lg text-[#6B7280] leading-relaxed mb-10 max-w-lg font-sans">
              Professional grooming with transparent pricing, hygienic practices, and experienced stylists. A calm space where every family member feels at home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/booking"
                className="bg-[#C97C5D] text-white px-8 py-4 rounded-2xl text-base font-semibold hover:bg-[#b86b4c] transition-all hover:shadow-xl hover:shadow-[#C97C5D]/25 flex items-center justify-center gap-2 font-sans"
              >
                Book Appointment <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="bg-white text-[#2B2B2B] px-8 py-4 rounded-2xl text-base font-semibold hover:bg-[#F7F5F2] transition-colors border border-black/8 flex items-center justify-center gap-2 font-sans"
              >
                Explore Services <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#6B7280]">
          <span className="text-xs font-sans">Scroll to explore</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </section>

      {/* Trust Stats */}
      <TrustStats />

      {/* Why Choose Us */}
      <section className="py-20 bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-[#5F8D6D] text-xs font-semibold uppercase tracking-[0.15em] font-sans">Why Us</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2B2B2B] mt-3 mb-4 font-poppins">Why Families Choose Binary Brains</h2>
            <p className="text-[#6B7280] max-w-xl mx-auto text-sm leading-relaxed font-sans">
              We built this salon around one question: What would make a family feel completely safe and at ease?
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseUs.map((item, i) => (
              <div key={i} className="bg-white rounded-3xl p-7 hover:shadow-md transition-shadow duration-300 group">
                <div className="text-4xl mb-5">{item.icon}</div>
                <h3 className="font-semibold text-[#2B2B2B] text-base mb-3 group-hover:text-[#5F8D6D] transition-colors font-poppins">{item.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed font-sans">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-[#5F8D6D] text-xs font-semibold uppercase tracking-[0.15em] font-sans">Services</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2B2B2B] mt-3 mb-4 font-poppins">Everything Your Family Needs</h2>
            <p className="text-[#6B7280] max-w-xl mx-auto text-sm leading-relaxed font-sans">
              From haircuts to bridal packages — every grooming need under one hygienic roof.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredServices.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-3xl cursor-pointer h-64 bg-[#D8C4B6]/30"
                >
                  <Image
                    src={`https://images.unsplash.com/${svc.image}?w=600&h=340&fit=crop&auto=format`}
                    alt={svc.name}
                    width={600}
                    height={340}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B]/85 via-[#2B2B2B]/20 to-transparent" />
                  
                  <div className="absolute top-4 left-4 z-20">
                    <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  <Link href={`/services?category=${svc.category}`} className="absolute inset-0 z-10" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <h3 className="text-xl font-bold text-white mb-1 font-poppins">{svc.name}</h3>
                    <p className="text-white/75 text-sm mb-4 leading-snug font-sans">{svc.desc}</p>
                    <div className="flex gap-2 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <Link
                        href="/booking"
                        className="bg-[#C97C5D] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-[#b86b4c] transition-colors font-sans"
                      >
                        Book Now
                      </Link>
                      <Link
                        href={`/services?category=${svc.category}`}
                        className="bg-white/15 backdrop-blur-sm text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-white/25 transition-colors font-sans"
                      >
                        Explore
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-[#5F8D6D] text-xs font-semibold uppercase tracking-[0.15em] font-sans">Reviews</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#2B2B2B] mt-3 mb-3 font-poppins">What Our Customers Say</h2>
            <div className="flex items-center justify-center gap-1 mb-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-2 font-semibold text-[#2B2B2B] font-sans">4.9 / 5</span>
            </div>
            <span className="text-[#6B7280] text-sm font-sans">Based on 2,400+ Google Reviews</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <StarRow />
                <p className="text-sm text-[#2B2B2B] leading-relaxed my-4 italic font-sans">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <Image
                    src={`https://images.unsplash.com/${t.avatar}?w=60&h=60&fit=crop&auto=format`}
                    alt={t.name}
                    width={60}
                    height={60}
                    className="w-10 h-10 rounded-full object-cover bg-[#D8C4B6]"
                    unoptimized
                  />
                  <div>
                    <div className="font-semibold text-sm text-[#2B2B2B] font-poppins">{t.name}</div>
                    <div className="text-xs text-[#6B7280] font-sans">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button className="border border-[#5F8D6D] text-[#5F8D6D] px-8 py-3 rounded-xl font-semibold hover:bg-[#5F8D6D] hover:text-white transition-colors text-sm font-sans">
              View All Reviews
            </button>
          </div>
        </div>
      </section>

      {/* Hygiene Promise */}
      <section className="py-20 bg-[#EEF5F1]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#5F8D6D] text-xs font-semibold uppercase tracking-[0.15em] font-sans">Hygiene Promise</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#2B2B2B] mt-3 mb-5 font-poppins">Cleanliness is Our<br />Core Promise</h2>
              <p className="text-[#6B7280] mb-8 leading-relaxed text-sm font-sans">
                Every tool is sterilized. Every surface is sanitized. Every towel is disposable. We follow protocols stricter than most clinics so you can sit back and relax completely.
              </p>
              <div className="space-y-3.5">
                {[
                  "Autoclave sterilization for all metal tools",
                  "Disposable towels — never reused",
                  "Hospital-grade disinfectant sprays",
                  "All stylists certified in hygiene protocols",
                  "Daily deep cleaning of all surfaces",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#5F8D6D] flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm text-[#2B2B2B] font-sans">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1582095133179-bfd08e2fb6b7?w=700&h=520&fit=crop&auto=format"
                  alt="Clean salon environment"
                  width={700}
                  height={520}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-5 py-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF5F1] flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[#5F8D6D]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#2B2B2B] text-sm font-poppins">100% Certified</div>
                    <div className="text-xs text-[#6B7280] font-sans">Hygiene Standards</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-[#5F8D6D]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-6">
            <Scissors className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 font-poppins">Ready for Your Next Makeover?</h2>
          <p className="text-white/75 text-lg mb-8 max-w-xl mx-auto font-sans">
            Book your appointment today. No queues, no surprises — just great grooming.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="bg-[#C97C5D] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#b86b4c] transition-colors font-sans"
            >
              Book Appointment
            </Link>
            <a
              href="https://wa.me/919876543210"
              className="bg-white/15 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/25 transition-colors flex items-center justify-center gap-2 font-sans"
            >
              <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919876543210"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}
