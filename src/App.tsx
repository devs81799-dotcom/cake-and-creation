import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageCircle,
  Instagram,
  Phone,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  Check,
  ChevronRight,
  Menu,
  X,
  Heart,
  Cake,
  Calendar,
  Gift,
  Award
} from "lucide-react";
import CakeCanvas from "./components/CakeCanvas";
import CategoryCard from "./components/CategoryCard";
import AIChatBot from "./components/AIChatBot";
import { cakeCategories, businessDetails } from "./data";

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);

  // GSAP Entry Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(".hero-badge", 
        { opacity: 0, y: -25, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9 }
      )
      .fromTo(".hero-title-line", 
        { opacity: 0, y: 45, rotationX: 12, transformOrigin: "0% 50% -50px" },
        { opacity: 1, y: 0, rotationX: 0, duration: 1.1, stagger: 0.15 },
        "-=0.6"
      )
      .fromTo(".hero-desc", 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.85 },
        "-=0.65"
      )
      .fromTo(".hero-stat-badge", 
        { opacity: 0, scale: 0.8, y: 15 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.08 },
        "-=0.65"
      )
      .fromTo(".hero-cta", 
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.08 },
        "-=0.55"
      )
      .fromTo(".hero-hours", 
        { opacity: 0 },
        { opacity: 1, duration: 0.65 },
        "-=0.45"
      )
      .fromTo(".hero-cake-container", 
        { opacity: 0, scale: 0.78, rotationY: -30, y: 35 },
        { opacity: 1, scale: 1, rotationY: 0, y: 0, duration: 1.4, ease: "back.out(1.15)" },
        "-=1.15"
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Track scroll for parallax and sticky headers
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter categories if needed (all, cakes, treats)
  const filteredCategories = cakeCategories.filter((cat) => {
    if (activeTab === "all") return true;
    if (activeTab === "cakes") {
      return cat.id === "birthday" || cat.id === "wedding" || cat.id === "custom";
    }
    if (activeTab === "treats") {
      return cat.id === "cupcakes" || cat.id === "brownies" || cat.id === "cheesecakes";
    }
    return true;
  });

  return (
    <div id="app-root" className="min-h-screen bg-cream selection:bg-berry selection:text-white font-sans text-chocolate relative overflow-hidden">
      
      {/* BACKGROUND DECORATIVE ELEMENTS (With Parallax) */}
      <div 
        className="absolute top-[-100px] right-[-50px] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-gradient-to-br from-blush/60 to-gold-light/20 blur-3xl -z-10 transition-transform duration-100"
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
      />
      <div 
        className="absolute top-[400px] left-[-150px] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-gradient-to-tr from-berry/5 to-blush/80 blur-3xl -z-10 transition-transform duration-100"
        style={{ transform: `translateY(${scrollY * -0.08}px)` }}
      />
      <div 
        className="absolute top-[1200px] right-[-100px] w-[400px] h-[400px] rounded-full bg-gradient-to-bl from-gold/5 to-blush/50 blur-3xl -z-10 transition-transform duration-100"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      />

      {/* STICKY HEADER */}
      <header 
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrollY > 50 
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-blush/50" 
            : "bg-transparent"
        }`}
      >
        {/* Sticky Delivery Status Banner */}
        <div className="bg-berry text-white py-2 px-4 text-center text-[11px] sm:text-xs font-mono tracking-wider flex flex-wrap items-center justify-center gap-2 border-b border-gold/15">
          <span className="inline-block w-2 h-2 rounded-full bg-gold animate-pulse shrink-0" />
          <span className="uppercase font-extrabold text-gold-light">Takeaway Only:</span>
          <span className="text-white/90">Home delivery is not available. Please self-pickup your fresh orders from Bari, Dholpur.</span>
        </div>

        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
          scrollY > 50 ? "py-3" : "py-4"
        }`}>
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full bg-berry flex items-center justify-center text-white shadow-sm shadow-berry/20 group-hover:scale-105 transition-transform duration-300">
              <Cake className="w-5.5 h-5.5 text-gold-light" />
            </div>
            <div>
              <span className="font-serif text-xl md:text-2xl font-extrabold tracking-tight text-chocolate group-hover:text-berry transition-colors duration-200">
                Cakes <span className="text-berry font-serif">&amp;</span> Creations
              </span>
              <span className="block text-[9px] font-mono font-bold uppercase tracking-widest text-gold text-right">
                100% Eggless
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#menu" className="text-sm font-semibold text-chocolate/80 hover:text-berry transition-colors duration-200">
              Our Creations
            </a>
            <a href="#about" className="text-sm font-semibold text-chocolate/80 hover:text-berry transition-colors duration-200">
              Rajshree's Story
            </a>
            <a href="#process" className="text-sm font-semibold text-chocolate/80 hover:text-berry transition-colors duration-200">
              How To Order
            </a>
            <a href="#contact" className="text-sm font-semibold text-chocolate/80 hover:text-berry transition-colors duration-200">
              Get In Touch
            </a>
          </nav>

          {/* Social Links & CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href={businessDetails.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-blush/60 text-chocolate/70 hover:text-berry transition-all duration-200"
              title="Follow us on Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="#contact"
              className="flex items-center gap-2 bg-berry hover:bg-chocolate text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-sm shadow-berry/10 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-4 h-4 text-gold-light animate-pulse" />
              <span>Contact with me</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-blush/60 hover:bg-blush text-chocolate transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE NAV DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[60px] bg-white z-30 shadow-xl border-b border-blush p-6 flex flex-col gap-4 md:hidden rounded-b-3xl"
          >
            <a 
              href="#menu" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-semibold text-chocolate p-2 rounded-xl hover:bg-cream"
            >
              <span>Our Creations</span>
              <ChevronRight className="w-4 h-4 text-berry" />
            </a>
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-semibold text-chocolate p-2 rounded-xl hover:bg-cream"
            >
              <span>Rajshree's Story</span>
              <ChevronRight className="w-4 h-4 text-berry" />
            </a>
            <a 
              href="#process" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-semibold text-chocolate p-2 rounded-xl hover:bg-cream"
            >
              <span>How To Order</span>
              <ChevronRight className="w-4 h-4 text-berry" />
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-semibold text-chocolate p-2 rounded-xl hover:bg-cream"
            >
              <span>Get In Touch</span>
              <ChevronRight className="w-4 h-4 text-berry" />
            </a>
            
            <div className="h-[1px] bg-blush/80 my-2" />
            
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
              <a 
                href={businessDetails.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-chocolate/80 hover:text-berry p-2 w-full justify-center border border-blush rounded-xl"
              >
                <Instagram className="w-5 h-5 text-berry" />
                <span>Instagram</span>
              </a>
              <button 
                onClick={() => {
                  setIsChatOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 bg-berry text-white text-sm font-bold px-6 py-3 rounded-xl shadow-md w-full justify-center cursor-pointer"
              >
                <Sparkles className="w-4.5 h-4.5 text-gold-light animate-pulse" />
                <span>Order with AI Assistant</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section id="hero" ref={heroRef} className="relative pt-24 md:pt-32 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Premium Copy */}
            <div className="lg:col-span-6 space-y-8 text-center lg:text-left z-10">
              
              <div
                className="hero-badge opacity-0 inline-flex items-center gap-2 bg-blush px-4 py-2 rounded-full border border-berry/10 shadow-sm"
              >
                <Sparkles className="w-4.5 h-4.5 text-gold animate-bounce" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-berry">
                  Boutique Home Bakery • Bari
                </span>
              </div>

              <div className="space-y-4">
                <h1
                  className="text-4xl sm:text-5xl md:text-6xl font-serif font-extrabold tracking-tight text-chocolate leading-none"
                >
                  <span className="hero-title-line block opacity-0">
                    Purely Eggless,
                  </span>
                  <span className="hero-title-line block opacity-0 text-berry text-shadow-gold">
                    Artistically Crafted
                  </span>
                </h1>

                <p
                  className="hero-desc opacity-0 text-base sm:text-lg md:text-xl text-chocolate/80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
                >
                  Cakes n Creations brings you melt-in-your-mouth custom-built fresh eggless cakes, desserts, and celebration showstoppers, designed and baked from the heart of Bari, Dholpur by Rajshree Bakal.
                </p>
              </div>

              {/* Badges of trust */}
              <div 
                className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0 pt-2 border-t border-dashed border-blush"
              >
                <div className="hero-stat-badge opacity-0 flex flex-col items-center lg:items-start text-center lg:text-left">
                  <span className="text-lg md:text-xl font-serif font-bold text-berry">100%</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-chocolate/60">Eggless &amp; Veg</span>
                </div>
                <div className="hero-stat-badge opacity-0 flex flex-col items-center lg:items-start text-center lg:text-left border-l border-blush pl-4">
                  <span className="text-lg md:text-xl font-serif font-bold text-berry">Fresh</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-chocolate/60">Baked on Order</span>
                </div>
                <div className="hero-stat-badge opacity-0 flex flex-col items-center lg:items-start text-center lg:text-left border-l border-blush pl-4">
                  <span className="text-lg md:text-xl font-serif font-bold text-berry">Custom</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-chocolate/60">Themed Art</span>
                </div>
              </div>

              {/* WhatsApp & AI Assistant Call To Action */}
              <div
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full"
              >
                <button
                  onClick={() => setIsChatOpen(true)}
                  className="hero-cta opacity-0 w-full sm:w-auto flex items-center justify-center gap-2.5 bg-berry hover:bg-chocolate text-white text-base font-extrabold px-8 py-4 rounded-2xl shadow-lg shadow-berry/15 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 active:translate-y-0 group cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-gold-light animate-pulse" />
                  <span>Order with AI Assistant</span>
                  <ArrowRight className="w-4 h-4 text-gold-light group-hover:translate-x-1 transition-transform" />
                </button>
                
                <a
                  href="#menu"
                  className="hero-cta opacity-0 w-full sm:w-auto flex items-center justify-center gap-2 border-2 border-berry/35 hover:border-berry text-chocolate font-bold px-6 py-3.5 rounded-2xl transition-all hover:bg-blush/30 text-center text-sm"
                >
                  <span>Explore Our Catalog</span>
                </a>
              </div>

              {/* Working Hours Reminder */}
              <p
                className="hero-hours opacity-0 text-xs font-mono text-chocolate/50 flex items-center justify-center lg:justify-start gap-1.5"
              >
                <Clock className="w-3.5 h-3.5 text-gold" />
                Working Hours: {businessDetails.hours}
              </p>
            </div>

            {/* Right Column: 3D Animated Cake Canvas */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              
              {/* Backing Circular Plate Glow */}
              <div className="absolute w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] rounded-full bg-radial from-gold-light/20 to-transparent -z-10 animate-pulse" />

              <div
                className="hero-cake-container opacity-0 w-full max-w-[500px] h-[400px] md:h-[550px]"
              >
                <CakeCanvas />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* HIGHLIGHT BANNER */}
      <section className="bg-gradient-to-r from-berry to-chocolate text-white py-12 shadow-inner border-y border-gold/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-gold/10 pb-6 md:pb-0 md:pr-6">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6 text-gold-light" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg text-gold-light">100% Pure Vegetarian</h4>
                <p className="text-xs text-white/70">Eggless baking with immaculate hygiene.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-gold/10 pb-6 md:pb-0 md:pr-6">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-gold-light" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg text-gold-light">Baked On Demand</h4>
                <p className="text-xs text-white/70">Never frozen, baked fresh for your order.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-gold/10 pb-6 md:pb-0 md:pr-6">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Heart className="w-6 h-6 text-gold-light animate-pulse" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg text-gold-light">Made With Love</h4>
                <p className="text-xs text-white/70">Rajshree's personal recipe perfection.</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6 text-gold-light" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg text-gold-light">WhatsApp First</h4>
                <p className="text-xs text-white/70">Seamless chatting, no rigid signup forms.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MENU / CATEGORIES SECTION */}
      <section id="menu" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-widest font-bold">
              <div className="h-[1px] w-8 bg-gold" />
              Curated Masterpieces
              <div className="h-[1px] w-8 bg-gold" />
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-chocolate text-shadow-berry">
              Explore Our Creations
            </h2>
            
            <p className="text-sm sm:text-base text-chocolate/70 leading-relaxed">
              Every creation is made completely from scratch with premium quality ingredients. Choose a category below and let’s start discussing your dream cake design!
            </p>

            {/* Menu Tabs */}
            <div className="flex items-center justify-center gap-2 pt-6">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === "all"
                    ? "bg-berry text-white shadow-md shadow-berry/10"
                    : "bg-blush/60 hover:bg-blush text-chocolate/80"
                }`}
              >
                Full Menu
              </button>
              <button
                onClick={() => setActiveTab("cakes")}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === "cakes"
                    ? "bg-berry text-white shadow-md shadow-berry/10"
                    : "bg-blush/60 hover:bg-blush text-chocolate/80"
                }`}
              >
                Cakes
              </button>
              <button
                onClick={() => setActiveTab("treats")}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === "treats"
                    ? "bg-berry text-white shadow-md shadow-berry/10"
                    : "bg-blush/60 hover:bg-blush text-chocolate/80"
                }`}
              >
                Bites &amp; Treats
              </button>
            </div>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filteredCategories.map((category, idx) => (
              <CategoryCard 
                key={category.id} 
                category={category} 
                index={idx} 
                onOrderClick={(categoryName) => {
                  setSelectedCategory(categoryName);
                  setIsChatOpen(true);
                }}
              />
            ))}
          </div>

          {/* Eggless Assurance Footer */}
          <div className="mt-16 bg-white/40 border border-blush/80 rounded-2xl p-6 md:p-8 max-w-3xl mx-auto text-center space-y-4">
            <h4 className="font-serif font-bold text-chocolate text-xl flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-gold" />
              A Note on Eggless Baking
            </h4>
            <p className="text-sm text-chocolate/75 leading-relaxed">
              In Bari and Dholpur region, we understand that eggless is not just a preference, but a standard of faith and lifestyle. At <strong>Cakes n Creations</strong>, our kitchen is purely vegetarian. We use specialized, organic aeration methods to ensure our cakes stay incredibly moist, light, and airy without eggs.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT RAJSHREE SECTION */}
      <section id="about" className="py-20 bg-blush/30 relative overflow-hidden border-t border-blush/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Side: Illustrative Visual Grid */}
            <div className="lg:col-span-5 relative">
              <div className="relative z-10 rounded-3xl overflow-hidden aspect-4/5 shadow-xl border-4 border-white bg-cream">
                <img 
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop" 
                  alt="Rajshree Bakal Baking" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-berry/40 to-transparent" />
              </div>
              
              {/* Gold Accent badge floating */}
              <div className="absolute -bottom-6 -right-6 bg-white border border-gold/20 p-5 rounded-2xl shadow-xl z-20 flex items-center gap-3 max-w-[220px]">
                <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
                  <Award className="w-5.5 h-5.5 text-berry" />
                </div>
                <div>
                  <h5 className="font-bold text-xs text-chocolate leading-tight">Handcrafted with Pride</h5>
                  <p className="text-[10px] text-chocolate/65">Local Home Kitchen in Bari</p>
                </div>
              </div>
              
              {/* Backing design ornament */}
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-gold-light/20 rounded-full blur-xl -z-10" />
            </div>

            {/* Right Side: Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold block">
                  Meet the Maker
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-black text-chocolate leading-tight">
                  About Rajshree Bakal
                </h2>
              </div>
              
              <p className="text-chocolate/80 text-base leading-relaxed">
                Welcome to my sweet world! I am <strong>Rajshree Bakal</strong>, a passionate home baker based in the historic town of Bari, Dholpur. For me, baking is not just a profession; it is an artistic expression. 
              </p>
              
              <p className="text-chocolate/80 text-base leading-relaxed">
                At <strong>Cakes n Creations</strong>, I focus on baking <strong>100% fresh, eggless treats</strong> tailored precisely to your imagination. From delicate buttercreams and beautiful drip finishes to festive custom cupcakes, every dessert is single-handedly prepared by me in my home kitchen using premium vanilla, Belgian chocolate blends, and fresh fruit compotes.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-berry/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-berry" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-chocolate">Pure Home Kitchen</h5>
                    <p className="text-xs text-chocolate/60">Strictly hygienic and dedicated vegetarian environment.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-berry/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-berry" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-chocolate">Completely Tailored</h5>
                    <p className="text-xs text-chocolate/60">Custom shapes, tiers, flavors, and sweetness levels.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* HOW TO ORDER SECTION */}
      <section id="process" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold">
              Simple &amp; Hassle-Free
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-chocolate text-shadow-berry">
              How to Order Your Creation
            </h2>
            <p className="text-sm sm:text-base text-chocolate/70 leading-relaxed">
              We operate completely over WhatsApp. No endless forms, no logins—just simple, direct chat to finalize your dream dessert!
            </p>
          </div>

          {/* Timeline Process */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            
            {/* Connecting Line (Only on Desktop) */}
            <div className="hidden md:block absolute top-[40px] left-[12%] right-[12%] h-[2px] bg-dashed bg-gradient-to-r from-berry/10 via-berry to-berry/10 -z-10" />

            {/* Step 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl p-6 border border-blush/60 shadow-sm text-center flex flex-col items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center font-serif text-2xl font-black text-berry border border-berry/10 shadow-inner">
                1
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif font-bold text-chocolate text-lg">Pick a Category</h4>
                <p className="text-xs text-chocolate/70 leading-relaxed">
                  Browse our Birthday, Wedding, or Theme cake categories and note down average pricing.
                </p>
              </div>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-3xl p-6 border border-blush/60 shadow-sm text-center flex flex-col items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center font-serif text-2xl font-black text-berry border border-berry/10 shadow-inner">
                2
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif font-bold text-chocolate text-lg">Send a Message</h4>
                <p className="text-xs text-chocolate/70 leading-relaxed">
                  Click any "Order via WhatsApp" button on this site to start a direct chat with Rajshree.
                </p>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-3xl p-6 border border-blush/60 shadow-sm text-center flex flex-col items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center font-serif text-2xl font-black text-berry border border-berry/10 shadow-inner">
                3
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif font-bold text-chocolate text-lg">Customize Together</h4>
                <p className="text-xs text-chocolate/70 leading-relaxed">
                  Share your inspiration photos, select your size, weight, favorite flavor, and date.
                </p>
              </div>
            </motion.div>

            {/* Step 4 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-3xl p-6 border border-blush/60 shadow-sm text-center flex flex-col items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-berry flex items-center justify-center font-serif text-2xl font-black text-gold-light shadow-md shadow-berry/15">
                4
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif font-bold text-chocolate text-lg">Bake &amp; Celebrate</h4>
                <p className="text-xs text-chocolate/70 leading-relaxed">
                  Your cake is freshly baked on schedule! Collect your fresh cake via self-pickup from our home kitchen.
                </p>
              </div>
            </motion.div>

          </div>

          {/* Prompt Action Area */}
          <div className="mt-16 text-center">
            <a
              href={businessDetails.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-berry hover:bg-chocolate text-white text-base font-bold px-8 py-3.5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle className="w-5 h-5 fill-current text-gold-light animate-bounce" />
              <span>Tap to Chat &amp; Inquire</span>
            </a>
          </div>

        </div>
      </section>

      {/* CONTACT & HOURS SECTION */}
      <section id="contact" className="py-20 bg-blush/40 relative border-t border-blush/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Side: Contact details */}
            <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold block">
                  Find Cakes n Creations
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-black text-chocolate text-shadow-berry">
                  Bari’s Sweetest Address
                </h2>
                <p className="text-sm sm:text-base text-chocolate/70 leading-relaxed">
                  Have a birthday, anniversary, or celebration coming up? Contact me directly or follow me on Instagram to see my latest designs in real time!
                </p>
              </div>

              {/* Grid of contact credentials */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                <div className="bg-white rounded-2xl p-5 border border-blush/60 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-berry/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-berry" />
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold">Call or WhatsApp</h5>
                    <a href={`tel:${businessDetails.phone}`} className="font-bold text-chocolate hover:text-berry text-base">
                      {businessDetails.phone}
                    </a>
                    <p className="text-[11px] text-chocolate/50">Response within 30 mins</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-blush/60 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-berry/10 flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5 text-berry" />
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold">Instagram Feed</h5>
                    <a 
                      href={businessDetails.instagramUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-bold text-chocolate hover:text-berry text-base block"
                    >
                      {businessDetails.instagram}
                    </a>
                    <p className="text-[11px] text-chocolate/50">Follow for daily cake reels</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-blush/60 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-berry/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-berry" />
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold">Kitchen Hours</h5>
                    <p className="font-bold text-chocolate text-xs leading-normal">
                      9:00 AM–12:00 PM<br />
                      2:00 PM–8:00 PM
                    </p>
                    <p className="text-[11px] text-chocolate/50">Orders baked fresh daily</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-blush/60 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-berry/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-berry" />
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold">Bakery Location</h5>
                    <p className="font-bold text-chocolate text-xs leading-normal">
                      Bari, Dholpur
                    </p>
                    <p className="text-[11px] text-chocolate/60 leading-tight">
                      {businessDetails.fullAddress}
                    </p>
                  </div>
                </div>

              </div>

              {/* Direct Instagram Prompt banner */}
              <div className="bg-berry text-white rounded-2xl p-6 shadow-md border border-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5 text-gold-light" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-base text-gold-light">Let's Be Friends on Instagram!</h5>
                    <p className="text-xs text-white/80">I share custom topper reveals, fresh sponge reels, and order tutorials!</p>
                  </div>
                </div>
                <a 
                  href={businessDetails.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-gold-light text-berry text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 shrink-0"
                >
                  Follow Us
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Side: Visual Location Card & Aesthetic Notice */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 md:p-8 border border-blush shadow-md flex flex-col justify-between gap-8 relative overflow-hidden">
              
              {/* Backing stylized map layout */}
              <div className="absolute inset-0 bg-radial from-transparent to-blush/10 pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <h3 className="text-2xl font-serif font-bold text-chocolate">
                  Bari Self-Pickup / Takeaway
                </h3>
                
                <p className="text-sm text-chocolate/75 leading-relaxed">
                  We are based in <strong>Bari, Dholpur District (Rajasthan)</strong>. To guarantee absolute freshness and structure of our custom masterpieces, <strong>home delivery is not available</strong>. All orders are ready for self-pickup directly from our home kitchen:
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3 text-xs">
                    <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <span className="font-semibold text-chocolate/80">Self-Pickup (Always Free):</span>
                    <span className="text-chocolate/60">Collect directly from our home kitchen, fresh out of the oven!</span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-xs">
                    <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                      <X className="w-3.5 h-3.5 text-red-600 animate-pulse" />
                    </div>
                    <span className="font-semibold text-red-600">Home Delivery:</span>
                    <span className="text-chocolate/60 font-semibold">Not Available (Takeaway / Self-Pickup only).</span>
                  </div>

                  <div className="flex items-center gap-3 text-xs">
                    <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <span className="font-semibold text-chocolate/80">Advance Booking:</span>
                    <span className="text-chocolate/60">Minimum 24–48 hours for custom theme cakes requested.</span>
                  </div>
                </div>
              </div>

              {/* Interactive Map View pointing to the official Google Map Location */}
              <div className="relative rounded-2xl overflow-hidden border border-blush/80 h-[260px] group shadow-inner bg-cream">
                <iframe
                  title="Cakes & Creations Location in Bari"
                  src="https://maps.google.com/maps?q=Bari,%20Dholpur,%20Rajasthan&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500 opacity-80 group-hover:opacity-100"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                {/* Floating Map CTA overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/85 via-chocolate/20 to-transparent flex flex-col justify-end p-4 pointer-events-none">
                  <div className="flex items-end justify-between pointer-events-auto">
                    <div className="text-white max-w-[65%]">
                      <h4 className="font-serif font-bold text-sm text-gold-light flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        Our Home Kitchen
                      </h4>
                      <p className="text-[10px] text-white/80 line-clamp-1">
                        Bari, Dholpur, Rajasthan - 328021
                      </p>
                    </div>
                    <a
                      href="https://maps.app.goo.gl/aQt6WfDnr1gMMR296"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-berry hover:bg-chocolate text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1 shadow-md transition-all border border-gold/20"
                    >
                      <span>Open Map</span>
                      <ChevronRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="text-center pt-2 relative z-10 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://maps.app.goo.gl/aQt6WfDnr1gMMR296"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-chocolate hover:bg-berry text-white py-3 px-4 rounded-xl font-semibold transition-all duration-300 text-sm shadow-sm cursor-pointer"
                >
                  <MapPin className="w-4.5 h-4.5 text-gold-light" />
                  <span>Navigate with Google Maps</span>
                </a>
                
                <a
                  href={businessDetails.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 border border-chocolate/20 hover:border-berry text-chocolate hover:text-berry py-3 px-4 rounded-xl font-semibold transition-all duration-300 text-sm cursor-pointer"
                >
                  <MessageCircle className="w-4.5 h-4.5 fill-current" />
                  <span>Ask Location on WhatsApp</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-chocolate text-white/90 pt-16 pb-8 border-t border-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
            
            {/* Brand column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-berry flex items-center justify-center text-white">
                  <Cake className="w-5 h-5 text-gold-light" />
                </div>
                <span className="font-serif text-xl md:text-2xl font-black text-white">
                  Cakes <span className="text-berry font-serif">&amp;</span> Creations
                </span>
              </div>
              <p className="text-xs text-white/75 leading-relaxed max-w-sm">
                Baking pure, authentic 100% eggless celebration cakes, cupcakes, brownies, and cheesecakes in Bari, Dholpur. Custom designs, baked fresh to your order guidelines.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-3">
              <h5 className="font-mono text-xs uppercase tracking-wider text-gold-light font-bold">Catalog Quick Links</h5>
              <ul className="space-y-2 text-xs text-white/70">
                <li>
                  <a href="#category-card-birthday" className="hover:text-gold transition-colors">Birthday Cakes</a>
                </li>
                <li>
                  <a href="#category-card-wedding" className="hover:text-gold transition-colors">Wedding &amp; Anniversary Tiers</a>
                </li>
                <li>
                  <a href="#category-card-custom" className="hover:text-gold transition-colors">Custom Theme Cakes</a>
                </li>
                <li>
                  <a href="#category-card-cupcakes" className="hover:text-gold transition-colors">Designer Cupcakes</a>
                </li>
                <li>
                  <a href="#category-card-brownies" className="hover:text-gold transition-colors">Fudgy Brownies</a>
                </li>
                <li>
                  <a href="#category-card-cheesecakes" className="hover:text-gold transition-colors">Gourmet Cheesecakes</a>
                </li>
              </ul>
            </div>

            {/* Local Dholpur Pride Column */}
            <div className="md:col-span-4 space-y-3">
              <h5 className="font-mono text-xs uppercase tracking-wider text-gold-light font-bold">Local Pride</h5>
              <p className="text-xs text-white/70 leading-relaxed">
                We are proud to serve the sweet tooth of Bari, Dholpur, and nearby villages. Every cake contains zero premixes, zero artificial preservatives, and is prepared with immaculate vegetarian sanitation.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a 
                  href={businessDetails.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white hover:text-gold-light transition-colors"
                >
                  <Instagram className="w-4.5 h-4.5" />
                </a>
                <a 
                  href={businessDetails.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white hover:text-gold-light transition-colors"
                >
                  <MessageCircle className="w-4.5 h-4.5 fill-current" />
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-white/50">
            <p>
              &copy; {new Date().getFullYear()} Cakes n Creations. All rights reserved. 100% Vegetarian &amp; Eggless.
            </p>
            <p className="flex items-center gap-1">
              Baking the world a sweeter place, one eggless slice at a time <Heart className="w-3 h-3 text-berry fill-current animate-pulse" />
            </p>
          </div>
        </div>
      </footer>

      {/* AI CHAT ASSISTANT & ORDER FLOW */}
      <AIChatBot 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(!isChatOpen)} 
        selectedCategoryName={selectedCategory}
        onClearSelectedCategory={() => setSelectedCategory(null)}
      />

    </div>
  );
}
