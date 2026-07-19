"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check, ChevronRight, ChevronDown, CheckCircle2, MapPin, Phone, MessageCircle, Shield,
} from "lucide-react";
import {
  customerTypes, serviceOptions, stylists, timeSlots, faqs,
} from "@/lib/data";

export default function BookingPage() {
  const stepLabels = ["Who", "Service", "Stylist", "Date", "Time", "Review"];

  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    customerType: "",
    service: "",
    stylist: "",
    date: "",
    time: "",
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bookingDone = bookingStep > 6;

  return (
    <div className="pt-20 min-h-screen bg-[#F7F5F2]">
      {bookingDone ? (
        <div className="max-w-lg mx-auto px-6 py-20 text-center">
          <div className="w-24 h-24 rounded-full bg-[#EEF5F1] flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-[#5F8D6D]" />
          </div>
          <h1 className="text-3xl font-bold text-[#2B2B2B] mb-3 font-poppins">Booking Confirmed!</h1>
          <p className="text-[#6B7280] mb-7 text-sm leading-relaxed font-sans">
            Your appointment has been booked. A confirmation will be sent to your WhatsApp shortly.
          </p>
          <div className="bg-white rounded-3xl p-6 shadow-sm mb-8 text-left space-y-3.5">
            {[
              { label: "Customer Type", value: bookingData.customerType },
              { label: "Service", value: bookingData.service },
              { label: "Stylist", value: bookingData.stylist },
              { label: "Date", value: bookingData.date },
              { label: "Time", value: bookingData.time },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between text-sm">
                <span className="text-[#6B7280] font-sans">{item.label}</span>
                <span className="font-medium text-[#2B2B2B] font-sans">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => {
                setBookingStep(1);
                setBookingData({ customerType: "", service: "", stylist: "", date: "", time: "" });
              }}
              className="bg-[#5F8D6D] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#4a7057] transition-colors font-sans"
            >
              Book Another
            </button>
            <Link
              href="/"
              className="border border-black/[0.08] text-[#2B2B2B] px-6 py-3 rounded-xl font-semibold text-sm hover:bg-white transition-colors font-sans flex items-center justify-center"
            >
              Back to Home
            </Link>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto px-6 py-10">
          {/* Progress bar */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              {stepLabels.map((label, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all font-sans ${i + 1 < bookingStep ? "bg-[#5F8D6D] text-white" : i + 1 === bookingStep ? "bg-[#C97C5D] text-white" : "bg-white text-[#6B7280] border border-black/10"}`}
                  >
                    {i + 1 < bookingStep ? <Check className="w-4 h-4" /> : i + 1}
                  </div>
                  <span className={`text-[10px] hidden sm:block font-medium font-sans ${i + 1 === bookingStep ? "text-[#C97C5D]" : "text-[#6B7280]"}`}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-1.5 bg-white rounded-full overflow-hidden">
              <div
                className="h-full bg-[#5F8D6D] rounded-full transition-all duration-500"
                style={{ width: `${((bookingStep - 1) / 5) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm">
            {/* Step 1 — Customer type */}
            {bookingStep === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-[#2B2B2B] mb-1.5 font-poppins">Who is this appointment for?</h2>
                <p className="text-[#6B7280] text-sm mb-8 font-sans">Select to personalise your experience</p>
                <div className="grid grid-cols-2 gap-4">
                  {customerTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        setBookingData({ ...bookingData, customerType: type, service: "" });
                        setBookingStep(2);
                      }}
                      className={`p-6 rounded-2xl border-2 text-left transition-all hover:border-[#5F8D6D] ${bookingData.customerType === type ? "border-[#5F8D6D] bg-[#EEF5F1]" : "border-black/[0.08]"}`}
                    >
                      <div className="text-4xl mb-3">{type === "Adult Male" ? "👨" : type === "Adult Female" ? "👩" : type === "Kids" ? "🧒" : "👴"}</div>
                      <div className="font-semibold text-[#2B2B2B] font-poppins">{type}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2 — Service */}
            {bookingStep === 2 && (
              <div>
                <h2 className="text-2xl font-bold text-[#2B2B2B] mb-1.5 font-poppins">Choose a Service</h2>
                <p className="text-[#6B7280] text-sm mb-8 font-sans">For {bookingData.customerType}</p>
                <div className="space-y-2.5">
                  {(serviceOptions[bookingData.customerType] || []).map((svc) => (
                    <button
                      key={svc}
                      onClick={() => {
                        setBookingData({ ...bookingData, service: svc });
                        setBookingStep(3);
                      }}
                      className={`w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all hover:border-[#5F8D6D] ${bookingData.service === svc ? "border-[#5F8D6D] bg-[#EEF5F1]" : "border-black/[0.08]"}`}
                    >
                      <span className="font-medium text-[#2B2B2B] text-sm font-sans">{svc}</span>
                      <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                    </button>
                  ))}
                </div>
                <button onClick={() => setBookingStep(1)} className="mt-6 text-sm text-[#6B7280] hover:text-[#2B2B2B] transition-colors font-sans">
                  ← Back
                </button>
              </div>
            )}

            {/* Step 3 — Stylist */}
            {bookingStep === 3 && (
              <div>
                <h2 className="text-2xl font-bold text-[#2B2B2B] mb-1.5 font-poppins">Choose Your Stylist</h2>
                <p className="text-[#6B7280] text-sm mb-8 font-sans">Or we will assign the best match for you</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {stylists.map((s) => (
                    <button
                      key={s.name}
                      onClick={() => {
                        setBookingData({ ...bookingData, stylist: s.name });
                        setBookingStep(4);
                      }}
                      className={`p-5 rounded-2xl border-2 text-left transition-all hover:border-[#5F8D6D] ${bookingData.stylist === s.name ? "border-[#5F8D6D] bg-[#EEF5F1]" : "border-black/[0.08]"}`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <Image
                          src={`https://images.unsplash.com/${s.avatar}?w=80&h=80&fit=crop&auto=format`}
                          alt={s.name}
                          width={80}
                          height={80}
                          className="w-12 h-12 rounded-full object-cover bg-[#D8C4B6]"
                          unoptimized
                        />
                        <div>
                          <div className="font-semibold text-[#2B2B2B] text-sm font-poppins">{s.name}</div>
                          <div className="text-xs text-[#6B7280] font-sans">{s.exp}</div>
                        </div>
                      </div>
                      <span className="text-xs text-[#5F8D6D] font-medium font-sans">{s.specialty}</span>
                    </button>
                  ))}
                </div>
                <button onClick={() => setBookingStep(2)} className="mt-6 text-sm text-[#6B7280] hover:text-[#2B2B2B] transition-colors font-sans">
                  ← Back
                </button>
              </div>
            )}

            {/* Step 4 — Date */}
            {bookingStep === 4 && (
              <div>
                <h2 className="text-2xl font-bold text-[#2B2B2B] mb-1.5 font-poppins">Choose a Date</h2>
                <p className="text-[#6B7280] text-sm mb-8 font-sans">Select your preferred appointment date</p>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5 mb-8">
                  {Array.from({ length: 14 }, (_, i) => {
                    const d = new Date();
                    d.setDate(d.getDate() + i + 1);
                    const dateStr = d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
                    const selected = bookingData.date === dateStr;
                    const weekend = d.getDay() === 0 || d.getDay() === 6;
                    return (
                      <button
                        key={i}
                        onClick={() => setBookingData({ ...bookingData, date: dateStr })}
                        className={`p-2.5 rounded-2xl border-2 text-center transition-all ${selected ? "border-[#5F8D6D] bg-[#EEF5F1] text-[#5F8D6D]" : weekend ? "border-[#FAF0EC] bg-[#FAF0EC] text-[#C97C5D]" : "border-black/[0.08] hover:border-[#5F8D6D]"}`}
                      >
                        <div className="text-[10px] font-medium font-sans">{d.toLocaleDateString("en-IN", { weekday: "short" })}</div>
                        <div className="text-base font-bold mt-0.5 font-poppins">{d.getDate()}</div>
                        <div className="text-[10px] font-sans">{d.toLocaleDateString("en-IN", { month: "short" })}</div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between">
                  <button onClick={() => setBookingStep(3)} className="text-sm text-[#6B7280] hover:text-[#2B2B2B] transition-colors font-sans">
                    ← Back
                  </button>
                  <button
                    onClick={() => setBookingStep(5)}
                    disabled={!bookingData.date}
                    className="bg-[#C97C5D] text-white px-6 py-3 rounded-xl font-semibold text-sm disabled:opacity-40 hover:bg-[#b86b4c] transition-colors font-sans"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 5 — Time */}
            {bookingStep === 5 && (
              <div>
                <h2 className="text-2xl font-bold text-[#2B2B2B] mb-1.5 font-poppins">Choose a Time</h2>
                <p className="text-[#6B7280] text-sm mb-8 font-sans">{bookingData.date}</p>
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setBookingData({ ...bookingData, time })}
                      className={`p-3.5 rounded-2xl border-2 text-sm font-medium transition-all font-sans ${bookingData.time === time ? "border-[#5F8D6D] bg-[#EEF5F1] text-[#5F8D6D]" : "border-black/[0.08] text-[#2B2B2B] hover:border-[#5F8D6D]"}`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <button onClick={() => setBookingStep(4)} className="text-sm text-[#6B7280] hover:text-[#2B2B2B] transition-colors font-sans">
                    ← Back
                  </button>
                  <button
                    onClick={() => setBookingStep(6)}
                    disabled={!bookingData.time}
                    className="bg-[#C97C5D] text-white px-6 py-3 rounded-xl font-semibold text-sm disabled:opacity-40 hover:bg-[#b86b4c] transition-colors font-sans"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 6 — Review */}
            {bookingStep === 6 && (
              <div>
                <h2 className="text-2xl font-bold text-[#2B2B2B] mb-1.5 font-poppins">Review & Confirm</h2>
                <p className="text-[#6B7280] text-sm mb-8 font-sans">Here is a summary of your appointment</p>
                <div className="space-y-3 mb-7">
                  {[
                    { label: "Customer", value: bookingData.customerType, emoji: "👤" },
                    { label: "Service", value: bookingData.service, emoji: "✂️" },
                    { label: "Stylist", value: bookingData.stylist, emoji: "💆" },
                    { label: "Date", value: bookingData.date, emoji: "📅" },
                    { label: "Time", value: bookingData.time, emoji: "⏰" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F5F2]">
                      <span className="text-xl">{item.emoji}</span>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-0.5 font-sans">{item.label}</div>
                        <div className="font-semibold text-[#2B2B2B] text-sm font-sans">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-[#EEF5F1] rounded-2xl p-4 mb-6 flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#5F8D6D] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#5F8D6D] font-sans">Free cancellation up to 2 hours before your appointment. No hidden charges.</p>
                </div>
                <div className="flex items-center justify-between">
                  <button onClick={() => setBookingStep(5)} className="text-sm text-[#6B7280] hover:text-[#2B2B2B] transition-colors font-sans">
                    ← Back
                  </button>
                  <button
                    onClick={() => setBookingStep(7)}
                    className="bg-[#C97C5D] text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-[#b86b4c] transition-colors font-sans"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Contact row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            {[
              { href: "https://maps.google.com", icon: MapPin, label: "Find Us", sub: "Get Directions", bg: "#EEF5F1", color: "#5F8D6D" },
              { href: "tel:+919876543210", icon: Phone, label: "Call Us", sub: "+91 98765 43210", bg: "#FAF0EC", color: "#C97C5D" },
              { href: "https://wa.me/919876543210", icon: MessageCircle, label: "WhatsApp", sub: "Chat with Us", bg: "#E8F8EF", color: "#25D366" },
            ].map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: c.bg }}>
                  <c.icon className="w-5 h-5" style={{ color: c.color }} />
                </div>
                <div>
                  <div className="text-xs text-[#6B7280] font-sans">{c.label}</div>
                  <div className="text-sm font-medium text-[#2B2B2B] font-sans">{c.sub}</div>
                </div>
              </a>
            ))}
          </div>

          {/* FAQ */}
          <div className="mt-10">
            <h2 className="text-xl font-bold text-[#2B2B2B] mb-5 font-poppins">Frequently Asked Questions</h2>
            <div className="space-y-2.5">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full p-5 flex items-center justify-between text-left"
                  >
                    <span className="font-medium text-[#2B2B2B] text-sm pr-4 font-sans">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-[#6B7280] flex-shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5">
                      <p className="text-sm text-[#6B7280] leading-relaxed font-sans">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
