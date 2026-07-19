"use client";

import { useState } from "react";
import Image from "next/image";
import { Instagram } from "lucide-react";
import {
  galleryInterior, galleryTeam, galleryTransformations, GalleryTab,
} from "@/lib/data";

export default function GalleryPage() {
  const [galleryTab, setGalleryTab] = useState<GalleryTab>("interior");

  return (
    <div className="pt-20 min-h-screen bg-[#F7F5F2]">
      <div className="bg-white border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 pt-8 pb-0">
          <span className="text-[#5F8D6D] text-xs font-semibold uppercase tracking-[0.15em] font-sans">Gallery</span>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#2B2B2B] mt-2 mb-1 font-poppins">See for Yourself</h1>
          <p className="text-[#6B7280] text-sm mb-6 font-sans">Visual proof of our hygiene, skill, and welcoming environment.</p>
          <div className="flex gap-1">
            {(["interior", "team", "transformations"] as GalleryTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setGalleryTab(tab)}
                className={`px-6 py-3 text-sm font-medium capitalize border-b-2 transition-all rounded-t-xl font-sans ${galleryTab === tab ? "border-[#5F8D6D] text-[#5F8D6D] bg-[#EEF5F1]" : "border-transparent text-[#6B7280] hover:text-[#2B2B2B] hover:bg-[#F7F5F2]"}`}
              >
                {tab === "interior" ? "Salon Interior" : tab === "team" ? "Our Team" : "Transformations"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {galleryTab === "interior" && (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {galleryInterior.map((img, i) => (
              <div key={i} className="break-inside-avoid group relative overflow-hidden rounded-3xl bg-[#D8C4B6]/30 cursor-pointer">
                <Image
                  src={`https://images.unsplash.com/${img.id}?w=500&h=${img.h}&fit=crop&auto=format`}
                  alt={img.label}
                  width={500}
                  height={img.h}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <span className="text-white text-sm font-medium font-sans">{img.label}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {galleryTab === "team" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {galleryTeam.map((member, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="h-72 bg-[#D8C4B6]/30 relative">
                  <Image
                    src={`https://images.unsplash.com/${member.id}?w=400&h=320&fit=crop&auto=format`}
                    alt={member.name}
                    width={400}
                    height={320}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                </div>
                <div className="p-5">
                  <div className="font-bold text-[#2B2B2B] mb-1 font-poppins">{member.name}</div>
                  <div className="text-xs text-[#6B7280] mb-2 font-sans">{member.role}</div>
                  <div className="inline-block bg-[#EEF5F1] text-[#5F8D6D] text-xs font-medium px-3 py-1 rounded-full font-sans">{member.spec}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {galleryTab === "transformations" && (
          <div className="space-y-6">
            {galleryTransformations.map((trans, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 shadow-sm">
                <h3 className="font-bold text-[#2B2B2B] text-lg mb-5 font-poppins">{trans.label}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative rounded-2xl overflow-hidden bg-[#D8C4B6]/30 h-52">
                    <Image
                      src={`https://images.unsplash.com/${trans.before}?w=500&h=320&fit=crop&auto=format`}
                      alt="Before"
                      width={500}
                      height={320}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                    <span className="absolute top-3 left-3 bg-white/90 text-[#2B2B2B] text-xs font-bold px-3 py-1 rounded-full font-sans">Before</span>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden bg-[#D8C4B6]/30 h-52">
                    <Image
                      src={`https://images.unsplash.com/${trans.after}?w=500&h=320&fit=crop&auto=format`}
                      alt="After"
                      width={500}
                      height={320}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                    <span className="absolute top-3 left-3 bg-[#5F8D6D] text-white text-xs font-bold px-3 py-1 rounded-full font-sans">After</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-gradient-to-r from-[#5F8D6D] to-[#4a7057] rounded-3xl p-10 text-center text-white">
          <Instagram className="w-10 h-10 mx-auto mb-4 opacity-75" />
          <h3 className="text-2xl font-bold mb-2 font-poppins">Follow Us on Instagram</h3>
          <p className="text-white/70 mb-6 text-sm font-sans">@binarybrainssalon — Daily transformations, tips, and offers</p>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-[#5F8D6D] px-8 py-3 rounded-xl font-semibold hover:bg-white/90 transition-colors text-sm font-sans">
            Follow @binarybrainssalon
          </a>
        </div>
      </div>
    </div>
  );
}
