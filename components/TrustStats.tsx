"use client";

import { useEffect, useRef, useState } from "react";

export default function TrustStats() {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setStatsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const stats = [
    { value: "4.9★", label: "Google Rating", sub: "Based on 2,400+ reviews", bg: "#FEF9EC", color: "#D97706" },
    { value: "5000+", label: "Happy Customers", sub: "And growing every day", bg: "#EEF5F1", color: "#5F8D6D" },
    { value: "100%", label: "Sterilized Equipment", sub: "Hospital-grade hygiene", bg: "#FAF0EC", color: "#C97C5D" },
    { value: "15+", label: "Years Experience", sub: "Trusted since 2009", bg: "#EEF5F1", color: "#5F8D6D" },
  ];

  return (
    <section ref={statsRef} className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`rounded-3xl p-6 text-center transition-all duration-700 ${statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ background: stat.bg, transitionDelay: `${i * 120}ms` }}
            >
              <div className="text-3xl lg:text-4xl font-bold mb-1.5 font-poppins" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="font-semibold text-[#2B2B2B] text-sm mb-1 font-poppins">
                {stat.label}
              </div>
              <div className="text-xs text-[#6B7280] font-sans">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
