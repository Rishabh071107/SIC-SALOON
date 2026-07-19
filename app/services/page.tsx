import { Suspense } from "react";
import ServicesContent from "./ServicesContent";

export default function ServicesPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 min-h-screen bg-[#F7F5F2] flex items-center justify-center font-sans">
        <div className="text-[#6B7280]">Loading services...</div>
      </div>
    }>
      <ServicesContent />
    </Suspense>
  );
}
