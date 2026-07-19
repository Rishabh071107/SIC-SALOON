import {
  Scissors, Sparkles, User, Crown, Baby, Heart,
} from "lucide-react";

export type ServiceCategory = "hair" | "skin" | "grooming" | "bridal" | "kids" | "senior";
export type GalleryTab = "interior" | "team" | "transformations";

export const whyChooseUs = [
  { title: "Transparent Pricing", desc: "No hidden charges. Every service is priced upfront — what you see is what you pay.", icon: "💰" },
  { title: "Premium Hygiene", desc: "100% sterilized equipment, disposable towels, and hospital-grade sanitization after every client.", icon: "🧼" },
  { title: "Certified Professionals", desc: "Our stylists hold certifications and bring 5+ years of family grooming experience.", icon: "🎓" },
  { title: "Family Friendly", desc: "A calm, welcoming space designed for every family member — from toddlers to senior citizens.", icon: "👨‍👩‍👧‍👦" },
];

export const featuredServices = [
  { name: "Hair", desc: "Cuts, colour, spa & styling for all hair types", icon: Scissors, image: "photo-1560066984-138dadb4c035", category: "hair" as ServiceCategory },
  { name: "Skin", desc: "Facials, cleanups & advanced skin treatments", icon: Sparkles, image: "photo-1570172619644-dfd03ed5d881", category: "skin" as ServiceCategory },
  { name: "Grooming", desc: "Beard styling, shaving & men's grooming packages", icon: User, image: "photo-1503951914875-452162b0f3f1", category: "grooming" as ServiceCategory },
  { name: "Bridal", desc: "Complete bridal packages for your most special day", icon: Crown, image: "photo-1519741497674-611481863552", category: "bridal" as ServiceCategory },
  { name: "Kids", desc: "Gentle cuts with child-safe products by trained stylists", icon: Baby, image: "photo-1560869713-da86bd3b8c49", category: "kids" as ServiceCategory },
  { name: "Senior Care", desc: "Priority service with extra comfort for senior citizens", icon: Heart, image: "photo-1573497701240-345a300b8d36", category: "senior" as ServiceCategory },
];

export const testimonials = [
  { name: "Priya Sharma", location: "Koramangala", rating: 5, text: "Binary Brains is our family's go-to salon. The hygiene standards are exceptional and the stylists really listen. My kids actually look forward to haircuts now!", avatar: "photo-1494790108377-be9c29b29330" },
  { name: "Rahul Mehta", location: "HSR Layout", rating: 5, text: "Transparent pricing and zero pushy upsells — exactly what I needed. My beard has never looked better. The ambience is genuinely calming.", avatar: "photo-1500648767791-00dcc994a43e" },
  { name: "Ananya Krishnan", location: "Indiranagar", rating: 5, text: "Got my bridal package done here and I was blown away. The team was so patient and professional. Worth every rupee!", avatar: "photo-1438761681033-6461ffad8d80" },
  { name: "Vikram Nair", location: "Whitefield", rating: 5, text: "As a senior citizen, I appreciate how comfortable and welcoming they made me feel. Priority seating and such gentle service. Highly recommend.", avatar: "photo-1499996860823-5214fcc65f8f" },
];

export const hairServices = [
  { name: "Hair Cut", duration: "45 min", price: "₹299", benefits: ["Precision cut", "Style consultation", "Blow dry finish"], image: "photo-1560066984-138dadb4c035" },
  { name: "Hair Spa", duration: "60 min", price: "₹599", benefits: ["Deep conditioning", "Scalp massage", "Protein treatment"], image: "photo-1522337360788-8b13dee7a37e" },
  { name: "Hair Colour", duration: "90 min", price: "₹999", benefits: ["Premium colour brands", "Patch test included", "Style finish"], image: "photo-1492106087820-71f1a00d2b11" },
  { name: "Smoothening", duration: "120 min", price: "₹2,499", benefits: ["Frizz-free result", "Keratin treatment", "Long-lasting"], image: "photo-1562322140-8baeececf3df" },
  { name: "Hair Styling", duration: "30 min", price: "₹399", benefits: ["Occasion styling", "Product included", "Expert finish"], image: "photo-1605497788044-5a32c7078486" },
];

export const skinServices = [
  { name: "Classic Facial", duration: "60 min", price: "₹799", benefits: ["Deep cleansing", "Hydration boost", "Glow finish"], image: "photo-1570172619644-dfd03ed5d881" },
  { name: "Cleanup", duration: "30 min", price: "₹349", benefits: ["Pore cleansing", "Blackhead removal", "Skin brightening"], image: "photo-1616394584738-fc6e612e71b9" },
  { name: "De-tan Treatment", duration: "45 min", price: "₹499", benefits: ["Tan removal", "Even skin tone", "Nourishing mask"], image: "photo-1596755389378-c31d21fd1273" },
  { name: "Skin Care Therapy", duration: "75 min", price: "₹1,199", benefits: ["Customised treatment", "Anti-aging", "Vitamin infusion"], image: "photo-1535914254981-b5012eebbd15" },
  { name: "Hydration Therapy", duration: "60 min", price: "₹899", benefits: ["Moisture lock", "Plumping effect", "Sensitive-skin safe"], image: "photo-1540555700478-4be289fbecef" },
];

export const groomingServices = [
  { name: "Beard Styling", duration: "30 min", price: "₹199", benefits: ["Shape & define", "Beard oil treatment", "Clean edges"], image: "photo-1503951914875-452162b0f3f1" },
  { name: "Clean Shave", duration: "20 min", price: "₹149", benefits: ["Hot towel prep", "Precision blade", "Aftercare lotion"], image: "photo-1621605815971-fbc98d665033" },
  { name: "Hair Wash & Style", duration: "30 min", price: "₹249", benefits: ["Premium shampoo", "Scalp massage", "Style finish"], image: "photo-1605497788044-5a32c7078486" },
  { name: "Grooming Package", duration: "90 min", price: "₹799", benefits: ["Cut + Beard + Facial", "Best value", "Complete grooming"], image: "photo-1599351431202-1e0f0137899a" },
];

export const bridalServices = [
  { name: "Bridal Makeup", duration: "180 min", price: "₹8,999", benefits: ["HD makeup", "Trial session included", "All-day lasting"], image: "photo-1519741497674-611481863552" },
  { name: "Reception Look", duration: "120 min", price: "₹5,999", benefits: ["Glamour finish", "Draping assistance", "Touch-up kit"], image: "photo-1537633552985-df8429e8048b" },
  { name: "Engagement Look", duration: "90 min", price: "₹3,999", benefits: ["Natural glow", "Hairstyling included", "HD finish"], image: "photo-1606216794074-735e91aa2c92" },
  { name: "Party Makeup", duration: "60 min", price: "₹1,999", benefits: ["Festive look", "Saree draping", "Premium products"], image: "photo-1522337360788-8b13dee7a37e" },
];

export const kidsServices = [
  { name: "Kids Haircut", duration: "30 min", price: "₹199", benefits: ["Child-safe products", "Fun environment", "Patient stylists"], image: "photo-1560869713-da86bd3b8c49" },
  { name: "Kids Styling", duration: "20 min", price: "₹149", benefits: ["Gentle products", "Safe tools", "Happy experience"], image: "photo-1502086223501-7ea6ecd79368" },
];

export const seniorServices = [
  { name: "Senior Haircut", duration: "45 min", price: "₹249", benefits: ["Comfort seating", "Gentle handling", "Priority service"], image: "photo-1573497701240-345a300b8d36" },
  { name: "Senior Skin Care", duration: "60 min", price: "₹599", benefits: ["Age-appropriate care", "Sensitive products", "Relaxing experience"], image: "photo-1570172619644-dfd03ed5d881" },
];

export const serviceMap: Record<ServiceCategory, typeof hairServices> = {
  hair: hairServices,
  skin: skinServices,
  grooming: groomingServices,
  bridal: bridalServices,
  kids: kidsServices,
  senior: seniorServices,
};

export const galleryInterior = [
  { id: "photo-1582095133179-bfd08e2fb6b7", label: "Main Salon Floor", h: 280 },
  { id: "photo-1521590832167-7bcbfaa6381f", label: "Styling Stations", h: 360 },
  { id: "photo-1633681926022-84c23e8cb2d6", label: "Wash Stations", h: 320 },
  { id: "photo-1604654894610-df63bc536371", label: "Reception Area", h: 260 },
  { id: "photo-1600948836101-f9ffda59d250", label: "Kids Corner", h: 340 },
  { id: "photo-1595476108010-b4d1f102b1b1", label: "Private Suite", h: 300 },
];

export const galleryTeam = [
  { id: "photo-1494790108377-be9c29b29330", name: "Preethi K", role: "Senior Stylist · 8 yrs", spec: "Hair Colouring & Bridal" },
  { id: "photo-1500648767791-00dcc994a43e", name: "Arjun M", role: "Grooming Expert · 6 yrs", spec: "Beard & Men's Grooming" },
  { id: "photo-1438761681033-6461ffad8d80", name: "Sneha R", role: "Skincare Specialist · 5 yrs", spec: "Facials & Skin Therapy" },
  { id: "photo-1499996860823-5214fcc65f8f", name: "Karthik S", role: "Beard Artist · 7 yrs", spec: "Men's Precision Cuts" },
];

export const galleryTransformations = [
  { before: "photo-1584308666744-24d5c474f2ae", after: "photo-1560066984-138dadb4c035", label: "Hair Transformation" },
  { before: "photo-1537633552985-df8429e8048b", after: "photo-1519741497674-611481863552", label: "Bridal Makeover" },
  { before: "photo-1503951914875-452162b0f3f1", after: "photo-1621605815971-fbc98d665033", label: "Grooming Transform" },
];

export const stylists = [
  { name: "Preethi K", specialty: "Hair Colouring & Bridal", exp: "8 years", avatar: "photo-1494790108377-be9c29b29330" },
  { name: "Arjun M", specialty: "Grooming & Hair Cuts", exp: "6 years", avatar: "photo-1500648767791-00dcc994a43e" },
  { name: "Sneha R", specialty: "Skincare & Facials", exp: "5 years", avatar: "photo-1438761681033-6461ffad8d80" },
  { name: "Karthik S", specialty: "Beard & Men's Grooming", exp: "7 years", avatar: "photo-1499996860823-5214fcc65f8f" },
];

export const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"];

export const customerTypes = ["Adult Male", "Adult Female", "Kids", "Senior"];

export const serviceOptions: Record<string, string[]> = {
  "Adult Male": ["Hair Cut", "Beard Styling", "Clean Shave", "Grooming Package", "Hair Spa", "Classic Facial"],
  "Adult Female": ["Hair Cut", "Hair Colour", "Hair Spa", "Hair Smoothening", "Classic Facial", "De-tan Treatment", "Bridal Makeup"],
  "Kids": ["Kids Haircut", "Kids Styling"],
  "Senior": ["Senior Haircut", "Senior Skin Care"],
};

export const faqs = [
  { q: "Do I need to book in advance?", a: "We recommend booking at least 24 hours in advance, especially for weekends and bridal packages. Walk-ins are welcome for regular haircuts subject to availability." },
  { q: "Are your prices fixed or do they vary?", a: "All prices are fixed and displayed upfront with no hidden charges. What you see is what you pay." },
  { q: "Is it safe to bring my kids?", a: "Absolutely! We have a dedicated kids corner with child-safe products and specially trained stylists experienced with children of all ages." },
  { q: "What hygiene practices do you follow?", a: "We sterilize all equipment after every use, use disposable towels, maintain hospital-grade sanitation, and require all staff to follow strict hygiene protocols." },
  { q: "What payment methods do you accept?", a: "We accept cash, all UPI apps (GPay, PhonePe, Paytm), debit/credit cards, and net banking." },
  { q: "Can I cancel or reschedule my appointment?", a: "Yes, you can cancel or reschedule up to 2 hours before your appointment at no charge. Late cancellations may incur a small fee." },
  { q: "Do you offer senior citizen discounts?", a: "Yes! Senior citizens (60+) receive a flat 15% discount on all services and enjoy priority seating." },
  { q: "Is there parking available?", a: "Yes, we have dedicated parking for up to 20 vehicles right outside the salon." },
];
