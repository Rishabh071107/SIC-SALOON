import Image from "next/image";
import { Check } from "lucide-react";

interface Service {
  name: string;
  duration: string;
  price: string;
  benefits: string[];
  image: string;
}

export default function ServiceCard({ service, onBook }: { service: Service; onBook: () => void }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 group">
      <div className="relative h-48 bg-[#D8C4B6]/30 overflow-hidden">
        <Image
          src={`https://images.unsplash.com/${service.image}?w=480&h=220&fit=crop&auto=format`}
          alt={service.name}
          width={480}
          height={220}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-[#2B2B2B] text-xs font-semibold px-3 py-1 rounded-full font-sans">
          {service.duration}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-[#2B2B2B] text-lg font-poppins">{service.name}</h3>
          <span className="text-[#C97C5D] font-bold text-lg font-poppins">{service.price}</span>
        </div>
        <ul className="space-y-1.5 mb-4">
          {service.benefits.map((b, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-[#6B7280] font-sans">
              <Check className="w-4 h-4 text-[#5F8D6D] flex-shrink-0" />
              {b}
            </li>
          ))}
        </ul>
        <button
          onClick={onBook}
          className="w-full bg-[#C97C5D] text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-[#b86b4c] transition-colors font-sans"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
