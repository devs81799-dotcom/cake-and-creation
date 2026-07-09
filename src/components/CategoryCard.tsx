import React, { useRef } from "react";
import { motion } from "motion/react";
import { CakeCategory } from "../types";
import { MessageCircle, Sparkles, Scale } from "lucide-react";

interface CategoryCardProps {
  category: CakeCategory;
  index: number;
  onOrderClick: (categoryName: string) => void;
  key?: string;
}

export default function CategoryCard({ category, index, onOrderClick }: CategoryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Premium 3D tilt calculations on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Mouse coordinates relative to card center
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Normalize and limit rotation to max 8 degrees for elegant feel
    const rotateX = -(y / (rect.height / 2)) * 8;
    const rotateY = (x / (rect.width / 2)) * 8;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.shadow = "0 25px 50px -12px rgba(143, 45, 86, 0.25)";
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  // Pre-fill WhatsApp message based on category selection
  const whatsappText = encodeURIComponent(
    `Hi Rajshree, I saw your website and would like to inquire about ordering a fresh eggless ${category.name}! 🎂`
  );
  const orderUrl = `https://wa.me/919057270695?text=${whatsappText}`;

  return (
    <motion.div
      id={`category-card-${category.id}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="w-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative bg-white rounded-3xl overflow-hidden shadow-md border border-blush/80 transition-all duration-300 ease-out flex flex-col h-full bg-radial from-white to-blush/30"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Category Image Frame */}
        <div className="relative aspect-4/3 overflow-hidden bg-cream">
          <img
            src={category.image}
            alt={category.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-chocolate/80 via-chocolate/10 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
          
          {/* Accent Gold Banner */}
          <div className="absolute top-4 right-4 bg-berry text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-gold/30 shadow-md backdrop-blur-md flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-gold animate-pulse" />
            Eggless
          </div>

          {/* Pricing Tag Overlay */}
          <div className="absolute bottom-4 left-4 z-10">
            <p className="text-xs font-mono text-gold-light font-semibold uppercase tracking-wider">Starting from</p>
            <h4 className="text-xl md:text-2xl font-serif font-extrabold text-white text-shadow-berry">
              {category.price}
            </h4>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 flex flex-col flex-grow justify-between gap-6" style={{ transform: "translateZ(30px)" }}>
          <div className="space-y-3">
            <h3 className="text-2xl font-serif font-bold text-chocolate group-hover:text-berry transition-colors duration-200">
              {category.name}
            </h3>
            
            <p className="text-chocolate/70 text-sm leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Metadata Grid */}
          <div className="border-t border-dashed border-blush/80 pt-4 space-y-3">
            <div className="flex items-center gap-2 text-xs">
              <Scale className="w-3.5 h-3.5 text-berry shrink-0" />
              <span className="font-semibold text-chocolate/80">Min Order:</span>
              <span className="text-chocolate/60">{category.minOrder}</span>
            </div>
            
            <div className="bg-cream/50 rounded-xl p-3 border border-blush/30">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-berry/80 block mb-1">
                Popular Flavors:
              </span>
              <p className="text-xs text-chocolate/85 font-medium italic">
                {category.popularFlavor}
              </p>
            </div>
          </div>

          {/* Call to Action Button */}
          <button
            onClick={() => onOrderClick(category.name)}
            className="w-full flex items-center justify-center gap-2 bg-berry hover:bg-chocolate text-white py-3 px-4 rounded-xl font-semibold transition-all duration-300 shadow-sm shadow-berry/10 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-gold-light animate-pulse" />
            <span>Order with AI Assistant</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
