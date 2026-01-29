import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import Lenis from "lenis";
import { ArrowRight, MapPin, Phone, Mail, Check, Quote, X } from "lucide-react";

// =====================================================================
// 🎛️ ANIMATION CONFIG
// =====================================================================
const ACTIVE_ANIMATION = "SLASH";

// 🗡️ HEAVY CUT PHYSICS
// [0.22, 1, 0.36, 1] is a "Heavy Ease Out" -> Starts fast, ends very slow and smooth
const HEAVY_SLIDE = {
  duration: 2.0,
  ease: [0.22, 1, 0.36, 1],
  delay: 1.5, // Wait for flash line
};
// =====================================================================

// === DATA ===
const SOLD_PROPERTIES = [
  {
    id: 1,
    address: "4509 West Grand Blvd",
    city: "Detroit, MI",
    price: "$1,250,000",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    soldDate: "Dec 2024",
  },
  {
    id: 2,
    address: "88 Highland Avenue",
    city: "Birmingham, MI",
    price: "$2,800,000",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    soldDate: "Nov 2024",
  },
  {
    id: 3,
    address: "The Loft at 5th",
    city: "Royal Oak, MI",
    price: "$950,000",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop",
    soldDate: "Oct 2024",
  },
  {
    id: 4,
    address: "Lakeside Manor",
    city: "Grosse Pointe, MI",
    price: "$3,400,000",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    soldDate: "Sep 2024",
  },
];

// === INTRO ANIMATION COMPONENT ===
function IntroSlash({ onComplete }) {
  return (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      {/* THE FLASH LINE (The Cut) - White for dark mode */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{
          scaleX: [0, 2],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 1.4,
          times: [0, 0.4, 0.9, 1],
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 w-[250%] h-[2px] bg-white z-50 origin-left shadow-[0_0_30px_rgba(255,255,255,0.8)]"
        style={{ transform: "translate(-50%, -50%) rotate(-35deg)" }}
      />

      {/* TOP HALF - Pulls Up/Left - Using Void Black */}
      <motion.div
        initial={{ x: 0, y: 0 }}
        animate={{ x: "-10%", y: "-100%" }}
        transition={HEAVY_SLIDE}
        className="absolute inset-0 bg-void z-40"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 30%, 0 100%)" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 font-prata text-[20vw] leading-none select-none">
          RED
        </div>
      </motion.div>

      {/* BOTTOM HALF - Pulls Down/Right - Using Void Black */}
      <motion.div
        initial={{ x: 0, y: 0 }}
        animate={{ x: "10%", y: "100%" }}
        transition={HEAVY_SLIDE}
        onAnimationComplete={onComplete}
        className="absolute inset-0 bg-void z-40"
        style={{
          clipPath: "polygon(100% 30%, 100% 100%, 0 100%, 0 100%)",
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 font-prata text-[20vw] leading-none select-none">
          STONE
        </div>
      </motion.div>
    </div>
  );
}

// ==========================================
// SHARED: PARALLAX IMAGE
// ==========================================
function ParallaxImage({ src, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      <motion.div
        style={{ y, scale }}
        className="w-full h-[120%] relative -top-[10%]"
      >
        <img src={src} className="w-full h-full object-cover opacity-80" />
      </motion.div>
    </div>
  );
}

// ==========================================
// NAVBAR
// ==========================================
function Navbar({ setView, current }) {
  return (
    <nav className="absolute top-0 w-full z-40 bg-void/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-24 flex justify-between items-center">
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setView("home")}
        >
          <div className="w-8 h-8 bg-crimson flex items-center justify-center text-white font-prata font-bold">
            R
          </div>
          <span className="font-prata text-xl tracking-tight text-white group-hover:text-crimson transition-colors">
            Redstone.
          </span>
        </div>
        <div className="hidden md:flex gap-12 text-xs font-bold uppercase tracking-[0.2em] text-white/40">
          <button
            onClick={() => setView("about")}
            className={`hover:text-white transition-colors ${current === "about" ? "text-white" : ""}`}
          >
            Firm
          </button>
          <button
            onClick={() => setView("sold")}
            className={`hover:text-white transition-colors ${current === "sold" ? "text-white" : ""}`}
          >
            Portfolio
          </button>
          <button
            onClick={() => setView("contact")}
            className={`hover:text-white transition-colors ${current === "contact" ? "text-white" : ""}`}
          >
            Contact
          </button>
        </div>
        <button
          onClick={() => setView("contact")}
          className="border border-white/20 px-6 py-3 font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-white hover:text-void transition-all duration-300"
        >
          Inquire
        </button>
      </div>
    </nav>
  );
}

// ==========================================
// HOME VIEW
// ==========================================
function HomeView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* HERO */}
      <section className="min-h-[90vh] grid grid-cols-1 md:grid-cols-2 border-b border-white/5">
        <div className="flex flex-col justify-center px-6 md:px-24 py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
          >
            <span className="text-crimson font-bold tracking-[0.2em] text-xs uppercase mb-8 block">
              The Cooperative
            </span>
            <h1 className="text-6xl md:text-8xl font-prata text-white leading-[0.95] mb-8">
              Power in
              <br />
              the <span className="italic text-crimson">Shadows.</span>
            </h1>
            <p className="text-lg text-white/50 max-w-sm leading-relaxed mb-16 font-light">
              We move the market without a sound. Precision, privacy, and
              dominance in every transaction.
            </p>
            <div className="h-px w-24 bg-crimson mb-8"></div>
          </motion.div>
        </div>
        <div className="relative border-l border-white/5 h-[60vh] md:h-auto overflow-hidden bg-charcoal">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=1200&auto=format&fit=crop"
            className="h-full w-full grayscale contrast-125 brightness-75"
          />
        </div>
      </section>

      {/* METRICS */}
      <section className="border-b border-white/5 bg-charcoal">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {[
            { label: "Volume Sold", val: "$250M" },
            { label: "Properties Closed", val: "142" },
            { label: "Avg. Days on Market", val: "14" },
            { label: "Record Sale", val: "$12.5M" },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-16 border-r border-white/5 text-center hover:bg-white/5 transition-colors duration-500 cursor-default group"
            >
              <h3 className="text-4xl font-prata mb-2 text-white group-hover:text-crimson transition-colors">
                {stat.val}
              </h3>
              <p className="text-[10px] uppercase tracking-[0.25em] text-white/40 group-hover:text-white/80 transition-colors">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-40 px-6 md:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20">
            <h2 className="text-5xl font-prata text-white">Endorsements</h2>
            <span className="hidden md:block text-xs uppercase tracking-widest text-white/40">
              Verified Partners
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                name: "Sarah Jenkins",
                role: "Investor",
                text: "The Redstone team operates with a precision I haven't seen elsewhere. They moved my portfolio in record time.",
              },
              {
                name: "Marcus Thorne",
                role: "Developer",
                text: "Minimalist, efficient, and lethal in negotiations. Exactly what we needed for our luxury builds.",
              },
              {
                name: "The Alistairs",
                role: "Sellers",
                text: "They sold our home before it even hit the public market. The network they command is impressive.",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="bg-charcoal p-10 relative group border border-white/5 hover:border-crimson/50 transition-colors duration-500"
              >
                <Quote size={48} className="text-white/10 mb-8" />
                <p className="text-white/80 text-lg font-prata leading-relaxed mb-8">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-crimson rounded-full"></div>
                  <div>
                    <p className="font-bold text-xs uppercase tracking-widest text-white">
                      {t.name}
                    </p>
                    <p className="text-[10px] text-white/40 uppercase tracking-wider">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}

// ==========================================
// SOLD VIEW
// ==========================================
function SoldView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="py-20 px-6 md:px-12 max-w-8xl mx-auto min-h-screen">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 border-b border-white/10 pb-8">
          <h1 className="text-6xl md:text-9xl font-prata text-white leading-[0.8]">
            Sold
            <br />
            <span className="text-crimson italic text-5xl md:text-8xl">
              Inventory
            </span>
          </h1>
          <p className="text-right text-xs uppercase tracking-[0.2em] mt-8 md:mt-0 text-white/40">
            2024 - 2025 Archive
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-32">
          {SOLD_PROPERTIES.map((prop, i) => (
            <div
              key={prop.id}
              className={`group cursor-pointer ${i % 2 !== 0 ? "md:mt-32" : ""}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-charcoal mb-8 border border-white/5">
                {/* FLUID IMAGE */}
                <ParallaxImage
                  src={prop.img}
                  className="h-full w-full grayscale group-hover:grayscale-0 transition-all duration-700"
                />

                {/* SOLD STAMP */}
                <div className="absolute top-8 left-8 z-20 bg-crimson text-white px-6 py-3 flex items-center gap-3 shadow-2xl">
                  <Check size={16} />
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">
                    Closed
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-end border-t border-white/10 pt-6">
                <div>
                  <h3 className="text-3xl font-prata text-white mb-2 group-hover:text-crimson transition-colors">
                    {prop.address}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
                    <MapPin size={12} /> {prop.city}
                  </p>
                </div>
                <div className="text-right">
                  <span className="block text-xl font-bold text-white/30 line-through decoration-crimson decoration-2">
                    {prop.price}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-crimson">
                    {prop.soldDate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ==========================================
// ABOUT VIEW
// ==========================================
function AboutView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[90vh]">
        <div className="p-12 md:p-32 flex flex-col justify-center bg-crimson text-white relative overflow-hidden">
          {/* Texture Overlay */}
          <div className="absolute inset-0 texture-grain opacity-20 mix-blend-overlay"></div>

          <span className="font-mono text-xs mb-8 opacity-60 relative z-10">
            EST. 2020
          </span>
          <h1 className="text-6xl md:text-8xl font-prata mb-12 relative z-10 leading-none">
            The
            <br />
            Firm.
          </h1>
          <p className="text-xl md:text-2xl font-prata opacity-90 leading-relaxed mb-12 relative z-10">
            Redstone is not a traditional brokerage. We are a cooperative of
            independent agents who share resources, data, and a private network
            of high-net-worth individuals.
          </p>
          <p className="text-sm uppercase tracking-[0.2em] opacity-60 leading-relaxed relative z-10 max-w-sm">
            We believe in the grid. Structure, discipline, and measurable
            results. No fluff, just closings.
          </p>
        </div>
        <div className="h-[50vh] md:h-auto relative bg-charcoal">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop"
            className="h-full w-full grayscale contrast-125 brightness-50"
          />
        </div>
      </div>
    </motion.div>
  );
}

// ==========================================
// CONTACT VIEW
// ==========================================
function ContactView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center py-20 px-6 relative"
    >
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 shadow-2xl relative z-10 border border-white/5">
        <div className="bg-charcoal text-white p-12 md:p-20 flex flex-col justify-between">
          <div>
            <h2 className="text-5xl font-prata mb-6">
              Acquisition
              <br />
              Inquiry
            </h2>
            <p className="text-white/50 text-sm uppercase tracking-widest leading-relaxed">
              Our partners are currently accepting new assets for evaluation.
            </p>
          </div>
          <div className="space-y-6 mt-12 md:mt-0 text-sm tracking-widest uppercase">
            <p className="flex items-center gap-4 text-white/60 hover:text-crimson transition-colors cursor-pointer">
              <Phone size={16} /> +1 (313) 555-0123
            </p>
            <p className="flex items-center gap-4 text-white/60 hover:text-crimson transition-colors cursor-pointer">
              <Mail size={16} /> deals@redstone.co
            </p>
            <p className="flex items-center gap-4 text-white/60">
              <MapPin size={16} /> Detroit • Birmingham
            </p>
          </div>
        </div>

        <div className="bg-void p-12 md:p-20 border-l border-white/5">
          <form className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                Full Name
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-white/10 py-3 focus:border-crimson outline-none transition-colors text-lg font-prata text-white placeholder-white/20"
                placeholder="Enter name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                Email Address
              </label>
              <input
                type="email"
                className="w-full bg-transparent border-b border-white/10 py-3 focus:border-crimson outline-none transition-colors text-lg font-prata text-white placeholder-white/20"
                placeholder="Enter email"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                Inquiry Details
              </label>
              <textarea
                rows="4"
                className="w-full bg-transparent border-b border-white/10 py-3 focus:border-crimson outline-none transition-colors text-lg font-prata resize-none text-white placeholder-white/20"
                placeholder="I am interested in..."
              ></textarea>
            </div>
            <button className="w-full bg-crimson text-white py-6 font-bold uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-void transition-colors duration-500 mt-4">
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

// ==========================================
// FOOTER
// ==========================================
function Footer({ setView }) {
  return (
    <footer className="bg-charcoal text-white py-24 px-6 border-t border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end">
        <div
          onClick={() => setView("home")}
          className="cursor-pointer mb-12 md:mb-0"
        >
          <span className="font-prata text-5xl font-bold block mb-4">
            Redstone.
          </span>
          <p className="text-[10px] text-white/40 uppercase tracking-[0.3em]">
            The Cooperative © 2025
          </p>
        </div>
        <div className="flex gap-12 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
          <button className="hover:text-crimson transition-colors">
            Legal
          </button>
          <button className="hover:text-crimson transition-colors">
            Privacy
          </button>
          <button className="hover:text-crimson transition-colors">
            Instagram
          </button>
          <button className="hover:text-crimson transition-colors">
            LinkedIn
          </button>
        </div>
      </div>
    </footer>
  );
}

export default function Website10() {
  const [view, setView] = useState("home");
  const [introFinished, setIntroFinished] = useState(false); // State for intro

  useEffect(() => {
    const lenis = new Lenis({
      duration: 2.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen relative font-dm-sans bg-void text-mist-light selection:bg-crimson selection:text-white overflow-hidden">
      {/* INTRO ANIMATION */}
      <AnimatePresence>
        {!introFinished && ACTIVE_ANIMATION === "SLASH" && (
          <IntroSlash onComplete={() => setIntroFinished(true)} />
        )}
      </AnimatePresence>

      {/* Background Texture & Grid */}
      <div className="fixed inset-0 texture-grain z-[5] mix-blend-overlay pointer-events-none"></div>
      <div className="fixed inset-0 pointer-events-none z-0 max-w-7xl mx-auto border-x border-white/5">
        <div className="vertical-line left-1/3"></div>
        <div className="vertical-line left-2/3"></div>
      </div>

      {/* MAIN CONTENT - Hidden until intro is done */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introFinished ? 1 : 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-10"
      >
        <Navbar setView={setView} current={view} />
        <main className="pt-24">
          <AnimatePresence mode="wait">
            {view === "home" && <HomeView key="home" />}
            {view === "sold" && <SoldView key="sold" />}
            {view === "about" && <AboutView key="about" />}
            {view === "contact" && <ContactView key="contact" />}
          </AnimatePresence>
        </main>
        <Footer setView={setView} />
      </motion.div>
    </div>
  );
}
