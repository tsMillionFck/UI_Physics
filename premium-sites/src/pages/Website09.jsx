import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import Lenis from "lenis";
import {
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  Instagram,
  Globe,
  Award,
  Quote,
} from "lucide-react";

// ==========================================
// 🖼️ ASSET REGISTRY
// ==========================================
const ASSETS = {
  hero: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=2400&auto=format&fit=crop", // Istanbul Waterfront
  featured:
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop", // Bodrum Villa
  sold: [
    {
      id: 1,
      title: "Yalı of Zeki Paşa",
      loc: "Rumeli Hisarı",
      price: "$95M",
      quote: "Exemplary discretion.",
      client: "Private Family",
      img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "The Galata Loft",
      loc: "Beyoğlu",
      price: "$4.2M",
      quote: "Unmatched market insight.",
      client: "O. Demir",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    },
  ],
  listings: [
    {
      id: 3,
      title: "Aegean Horizon",
      loc: "Bodrum",
      price: "€12,500,000",
      img: "https://images.unsplash.com/photo-1613977257363-b9016c14cf92?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "The Nişantaşı Suite",
      loc: "Istanbul",
      price: "$8,200,000",
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    },
  ],
};

// --- NAV ---
function Navbar() {
  return (
    <nav className="absolute top-0 w-full px-6 md:px-12 py-8 z-50 flex justify-between items-center mix-blend-difference text-white">
      <div className="font-serif text-2xl font-bold tracking-tighter uppercase">
        Aleph_
      </div>
      <div className="hidden md:flex gap-12 text-[10px] font-bold uppercase tracking-widest opacity-70">
        <span>Listings</span>
        <span>Archive</span>
        <span>Intelligence</span>
      </div>
      {/* VON RESTORFF CTA */}
      <button className="bg-saffron text-obsidian px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-transform duration-300 gold-glow">
        Private Access
      </button>
    </nav>
  );
}

// --- HERO (EDITORIAL STYLE) ---
function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 300]);

  return (
    <section className="relative h-[120vh] w-full overflow-hidden bg-obsidian">
      <motion.div style={{ y }} className="absolute inset-0 opacity-60">
        <img src={ASSETS.hero} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-obsidian"></div>
      </motion.div>

      <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-12 pb-32">
        <div className="max-w-7xl w-full grid grid-cols-12 items-end">
          <div className="col-span-12 lg:col-span-8">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-saffron font-bold uppercase tracking-[0.5em] text-xs mb-6 block"
            >
              The Cover Story_01
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-7xl md:text-[12rem] text-sand leading-[0.8] mb-12"
            >
              Golden <br /> <span className="italic">Horn_</span>
            </motion.h1>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:pl-12 border-l border-sand/20 pb-4">
            <p className="text-sand/60 text-lg font-light leading-relaxed mb-8">
              The Zeki Paşa Waterfront Yalı. A baroque masterpiece standing as
              Istanbul's most prestigious private residence.
            </p>
            <div className="flex gap-12 text-sand uppercase text-[10px] font-bold tracking-widest">
              <div>
                <span className="block opacity-40 mb-2">Area</span> 2,500m²
              </div>
              <div>
                <span className="block opacity-40 mb-2">Price</span> POA
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ListingCard({ item }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[16/10] overflow-hidden mb-8">
        <img
          src={item.img}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-transparent transition-colors"></div>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-serif text-3xl mb-2">{item.title}</h3>
          <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest opacity-40">
            <MapPin size={12} /> {item.loc}
          </div>
        </div>
        <span className="font-bold text-lg text-bosphorus">{item.price}</span>
      </div>
    </motion.div>
  );
}

function SoldCard({ item }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white/50 p-6 rounded-sm group">
      <div className="aspect-square overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
        <img src={item.img} className="w-full h-full object-cover" />
      </div>
      <div>
        <div className="flex gap-1 text-saffron mb-4">
          <Award size={16} />
          <Award size={16} />
          <Award size={16} />
        </div>
        <p className="font-serif text-xl italic mb-6">"{item.quote}"</p>
        <div className="text-[10px] font-bold uppercase tracking-widest">
          <span className="block mb-1">{item.title}</span>
          <span className="opacity-40">
            {item.client} • {item.price}
          </span>
        </div>
      </div>
    </div>
  );
}

// --- PORTFOLIO (SOLD & LISTINGS) ---
function PortfolioSection() {
  return (
    <section className="py-40 bg-sand">
      <div className="max-w-7xl mx-auto px-6">
        {/* ACTIVE LISTINGS */}
        <div className="mb-40">
          <div className="flex justify-between items-end mb-20 border-b border-obsidian/10 pb-8">
            <h2 className="font-serif text-6xl uppercase italic">
              The Collection
            </h2>
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">
              Available Assets
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            {ASSETS.listings.map((item, idx) => (
              <ListingCard key={idx} item={item} />
            ))}
          </div>
        </div>

        {/* SOLD ARCHIVE */}
        <div className="pt-20 border-t border-obsidian/10">
          <h2 className="font-serif text-6xl uppercase mb-20">The Archive</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {ASSETS.sold.map((item, idx) => (
              <SoldCard key={idx} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// --- NEWSLETTER ---
function NewsletterSection() {
  return (
    <section className="py-40 bg-obsidian text-sand overflow-hidden relative">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-serif text-5xl md:text-7xl mb-12 leading-none uppercase">
          The Levant <br /> <span className="italic">Intelligence_</span>
        </h2>
        <p className="text-sand/40 mb-16 max-w-lg mx-auto uppercase text-[10px] tracking-[0.3em]">
          Quarterly insight into Turkish ultra-prime movements.
        </p>
        <div className="flex flex-col md:flex-row gap-4 border-b border-sand/20 pb-4">
          <input
            type="email"
            placeholder="Email Registry"
            className="flex-1 bg-transparent py-4 outline-none text-2xl font-serif italic text-sand placeholder:text-sand/30"
          />
          <button className="bg-sand text-obsidian px-12 py-4 font-bold uppercase text-[10px] tracking-widest hover:bg-saffron transition-colors">
            Subscribe
          </button>
        </div>
      </div>
      <div className="absolute -right-20 -bottom-20 font-serif text-[20vw] opacity-[0.02] select-none uppercase italic text-sand">
        Aleph
      </div>
    </section>
  );
}

// --- CONTACT ---
function ContactSection() {
  return (
    <section className="py-40 bg-sand">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-32">
        <div>
          <h2 className="font-serif text-7xl uppercase mb-12">
            Private
            <br />
            Consultation
          </h2>
          <div className="space-y-8">
            <p className="text-xl font-light text-obsidian/60 leading-relaxed max-w-md">
              Our firm operates with the highest level of fiduciary duty.
              Contact us for private representation in Istanbul or Bodrum.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest">
                <div className="w-12 h-12 bg-obsidian text-sand flex items-center justify-center rounded-full">
                  <Phone size={16} />
                </div>
                +90 (212) 555 0100
              </div>
              <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest">
                <div className="w-12 h-12 bg-obsidian text-sand flex items-center justify-center rounded-full">
                  <Mail size={16} />
                </div>
                office@aleph.co
              </div>
            </div>
          </div>
        </div>
        <form className="space-y-12">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">
              Principal Name
            </label>
            <input
              type="text"
              className="w-full bg-transparent border-b border-obsidian py-4 text-2xl font-serif italic outline-none text-obsidian placeholder:text-obsidian/30"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">
              Interest
            </label>
            <select className="w-full bg-transparent border-b border-obsidian py-4 text-xl outline-none appearance-none text-obsidian">
              <option>Acquisition</option>
              <option>Divestment</option>
              <option>Market Intelligence</option>
            </select>
          </div>
          <button className="w-full bg-obsidian text-sand py-8 font-bold uppercase text-[10px] tracking-widest hover:bg-saffron hover:text-obsidian transition-all">
            Submit Protocol
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-20 bg-obsidian text-sand/30 border-t border-sand/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="font-serif text-3xl font-bold tracking-tighter uppercase text-sand">
          Aleph_
        </div>
        <div className="flex gap-12 text-[10px] font-bold uppercase tracking-widest">
          <span>Instagram</span>
          <span>LinkedIn</span>
          <span>Legal</span>
        </div>
        <div className="text-[10px] uppercase tracking-widest">
          © 2025 Aleph Private Estates
        </div>
      </div>
    </footer>
  );
}

export default function Website09() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="relative bg-sand text-obsidian overflow-hidden font-sans">
      <Navbar />
      <HeroSection />
      <PortfolioSection />
      <NewsletterSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
