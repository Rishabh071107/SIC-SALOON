"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Shield } from "lucide-react";
import { ServiceCategory, serviceMap } from "@/lib/data";
import ServiceCard from "@/components/ServiceCard";

export default function ServicesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoryParam = searchParams.get("category");

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("hair");

  useEffect(() => {
    if (categoryParam && categoryParam in serviceMap) {
      setActiveCategory(categoryParam as ServiceCategory);
    }
  }, [categoryParam]);

  const categories: { id: ServiceCategory; label: string; emoji: string }[] = [
    { id: "hair", label: "Hair", emoji: "✂️" },
    { id: "skin", label: "Skin", emoji: "✨" },
    { id: "grooming", label: "Grooming", emoji: "🪒" },
    { id: "bridal", label: "Bridal", emoji: "👰" },
    { id: "kids", label: "Kids", emoji: "🧒" },
    { id: "senior", label: "Senior Care", emoji: "👴" },
  ];

  const handleCategoryChange = (catId: ServiceCategory) => {
    setActiveCategory(catId);
    router.replace(`/services?category=${catId}`, { scroll: false });
  };

  const handleBook = () => {
    router.push("/booking");
  };

  const offers = [
    { title: "Student Offer", desc: "20% off on all hair services with a valid student ID.", badge: "Students", color: "#5F8D6D" },
    { title: "Family Package", desc: "Book 3+ services together and get 15% off the total.", badge: "Family", color: "#C97C5D" },
    { title: "Festival Special", desc: "Premium bridal and party look packages this festive season.", badge: "Festival", color: "#D8C4B6" },
    { title: "Membership Plan", desc: "Monthly plan — unlimited haircuts + 2 premium services.", badge: "Members", color: "#5F8D6D" },
    { title: "Referral Rewards", desc: "Refer a friend and both get ₹200 off your next visit.", badge: "Referral", color: "#C97C5D" },
    { title: "Senior Discount", desc: "Flat 15% off for all senior citizens. Always.", badge: "Seniors", color: "#5F8D6D" },
  ];

  return (
    <div className="pt-20 min-h-screen bg-[#F7F5F2]">
      <div className="bg-white border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 pt-8 pb-0">
          <span className="text-[#5F8D6D] text-xs font-semibold uppercase tracking-[0.15em] font-sans">Our Services</span>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#2B2B2B] mt-2 mb-1 font-poppins">Explore All Services</h1>
          <p className="text-[#6B7280] text-sm mb-6 font-sans">Transparent pricing. No hidden charges. Book directly from here.</p>
          <div className="flex gap-1 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all rounded-t-xl font-sans ${activeCategory === cat.id ? "border-[#5F8D6D] text-[#5F8D6D] bg-[#EEF5F1]" : "border-transparent text-[#6B7280] hover:text-[#2B2B2B] hover:bg-[#F7F5F2]"}`}
              >
                <span>{cat.emoji}</span>{cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {serviceMap[activeCategory].map((svc, i) => (
            <ServiceCard key={i} service={svc} onBook={handleBook} />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-10">
        <div className="bg-[#EEF5F1] rounded-3xl p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-[#5F8D6D] flex items-center justify-center flex-shrink-0">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <div className="text-center sm:text-left flex-grow">
            <h3 className="font-bold text-[#2B2B2B] text-xl mb-1.5 font-poppins">No Hidden Charges — Ever</h3>
            <p className="text-[#6B7280] text-sm font-sans">All prices listed are final. No service charge, no GST surprise, no add-on pressure. What you see is exactly what you pay.</p>
          </div>
          <Link
            href="/booking"
            className="bg-[#C97C5D] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#b86b4c] transition-colors flex-shrink-0 font-sans"
          >
            Book Now
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-2xl font-bold text-[#2B2B2B] mb-7 font-poppins">Special Offers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {offers.map((offer, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 font-sans"
                style={{
                  background: offer.color,
                  color: offer.color === "#D8C4B6" ? "#2B2B2B" : "white",
                }}
              >
                {offer.badge}
              </span>
              <h3 className="font-bold text-[#2B2B2B] text-base mb-2 font-poppins">{offer.title}</h3>
              <p className="text-sm text-[#6B7280] font-sans">{offer.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
