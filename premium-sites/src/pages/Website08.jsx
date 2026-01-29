import React, { useEffect, useState, useContext } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, MapPin, Trophy } from "lucide-react";

// --- DATA SEPARATION ---
const ACTIVE_LISTINGS = [
  {
    id: 1,
    title: "Villa Noir",
    location: "Los Angeles, CA",
    price: "$12,800,000",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "The Glass Peak",
    location: "Aspen, CO",
    price: "$24,500,000",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
  },
];

const SOLD_ARCHIVE = [
  {
    id: 101,
    title: "Skyline Penthouse",
    location: "Chicago, IL",
    price: "$8.5M",
    year: "2024",
    img: "https://images.unsplash.com/photo-1600596542815-3b19ecb3a60d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 102,
    title: "The Concrete House",
    location: "Hudson Valley, NY",
    price: "$4.2M",
    year: "2024",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 103,
    title: "Dune Estate",
    location: "Hamptons, NY",
    price: "$14.1M",
    year: "2023",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 104,
    title: "Mid-Century Modern",
    location: "Palm Springs, CA",
    price: "$3.8M",
    year: "2023",
    img: "https://images.unsplash.com/photo-1598228723793-52759bba239c?q=80&w=1200&auto=format&fit=crop",
  },
];

const ScrollContext = React.createContext(null);

// --- INTRO ANIMATION ---
function IntroShutter({ onComplete }) {
  const columns = 4;
  const ANIM_DURATION = 1.5;
  const ANIM_EASE = [0.76, 0, 0.24, 1];

  return (
    <div className="fixed inset-0 z-[100] flex pointer-events-none">
      {[...Array(columns)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ height: "100%" }}
          animate={{ height: "0%" }}
          transition={{
            duration: ANIM_DURATION,
            ease: ANIM_EASE,
            delay: 0.2 + i * 0.1,
          }}
          onAnimationComplete={i === columns - 1 ? onComplete : undefined}
          className="bg-green border-r border-white/5 relative panel-fix"
          style={{ width: `${100 / columns}%` }}
        >
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-10 left-6 text-white/20 font-display text-6xl font-bold"
          >
            0{i + 1}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

// --- COMPONENTS ---

function Navigation() {
  const lenis = useContext(ScrollContext);
  const handleScroll = (target) => {
    if (lenis) lenis.scrollTo(target, { offset: -50 });
  };

  return (
    <nav className="absolute top-0 w-full px-6 md:px-12 py-6 z-50 flex justify-between items-center mix-blend-difference text-white">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 bg-white rounded-full"></div>
        <span className="font-display font-bold text-lg tracking-tight uppercase">
          S. K. Miller
        </span>
      </div>
      <div className="hidden md:flex gap-12 text-xs font-bold uppercase tracking-widest">
        <button
          onClick={() => handleScroll("#active")}
          className="hover:opacity-50 transition-opacity"
        >
          Active
        </button>
        <button
          onClick={() => handleScroll("#sold")}
          className="hover:opacity-50 transition-opacity"
        >
          Archive
        </button>
        <button
          onClick={() => handleScroll("#agent")}
          className="hover:opacity-50 transition-opacity"
        >
          Profile
        </button>
      </div>
      <button
        onClick={() => handleScroll("#contact")}
        className="bg-green text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform duration-300 shadow-[0_10px_20px_rgba(14,51,40,0.3)] border border-green"
      >
        Private Tour
      </button>
    </nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <header className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-green">
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=2400&auto=format&fit=crop"
          className="w-full h-full object-cover grayscale opacity-80 brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green/90 via-transparent to-transparent"></div>
      </motion.div>
      <div className="relative z-10 w-full max-w-7xl px-6 md:px-12 pt-24 text-white">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.0 }}
        >
          <h1 className="font-display text-7xl md:text-[10rem] leading-[0.8] tracking-tighter mb-8 mix-blend-overlay opacity-90">
            Quiet
            <br />
            <span className="italic">Luxury.</span>
          </h1>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-t border-white/20 pt-8 mt-12 max-w-3xl">
            <p className="text-lg md:text-xl font-light opacity-80 max-w-md leading-relaxed">
              Specializing in architecturally significant homes for those who
              value privacy over attention.
            </p>
            <span className="mt-8 md:mt-0 text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-white/60">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              Accepting New Clients
            </span>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

function SocialProof() {
  return (
    <section className="bg-white py-24 border-b border-ink/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h3 className="font-display text-3xl mb-2">Trusted by Founders.</h3>
          <p className="text-ink/60">We operate primarily on referral.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 border-l border-ink/10 pl-8">
          <div>
            <span className="block font-display text-4xl text-green">
              $240M
            </span>
            <span className="text-xs uppercase tracking-widest text-ink/40">
              Volume 2024
            </span>
          </div>
          <div>
            <span className="block font-display text-4xl text-green">
              14 Days
            </span>
            <span className="text-xs uppercase tracking-widest text-ink/40">
              Avg. Closing
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ActiveListings() {
  return (
    <section id="active" className="py-32 bg-paper">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20 flex justify-between items-end">
        <h2 className="font-display text-5xl md:text-6xl text-ink">
          Current Offerings
        </h2>
        <span className="text-xs font-bold uppercase tracking-widest text-green bg-green/10 px-4 py-2 rounded-full hidden md:block">
          Available Now
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-32">
        {ACTIVE_LISTINGS.map((item, index) => (
          <div
            key={item.id}
            className="group flex flex-col md:flex-row gap-12 items-center cursor-pointer"
          >
            <div
              className={`w-full md:w-3/5 overflow-hidden rounded-sm ${index % 2 !== 0 ? "md:order-2" : ""}`}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
              >
                <img
                  src={item.img}
                  className="w-full aspect-[4/3] object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>
            </div>
            <div
              className={`w-full md:w-2/5 ${index % 2 !== 0 ? "md:order-1 md:text-right" : ""}`}
            >
              <div
                className={`flex items-center gap-3 mb-6 ${index % 2 !== 0 ? "md:justify-end" : ""}`}
              >
                <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest border border-green text-green rounded-full">
                  Active
                </span>
              </div>
              <h3 className="font-display text-4xl mb-2">{item.title}</h3>
              <p className="text-ink/50 mb-6 flex items-center gap-2 text-sm justify-start">
                {index % 2 !== 0 && <span className="flex-1"></span>}
                <MapPin size={14} /> {item.location}
              </p>
              <p className="font-mono text-xl text-green mb-8">{item.price}</p>
              <button className="text-xs font-bold uppercase tracking-widest border-b border-ink/20 pb-1 hover:border-green hover:text-green transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SoldSection() {
  return (
    <section
      id="sold"
      className="py-32 bg-ink text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 pb-8 border-b border-white/10">
          <div>
            <span className="text-green font-bold uppercase tracking-[0.2em] text-xs block mb-4">
              The Track Record
            </span>
            <h2 className="font-display text-5xl md:text-6xl">The Archive</h2>
          </div>
          <p className="text-white/40 text-sm max-w-xs mt-6 md:mt-0 text-right">
            A curated selection of closed transactions representing the pinnacle
            of the market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SOLD_ARCHIVE.map((item) => (
            <div key={item.id} className="group cursor-default">
              <div className="relative aspect-[3/4] overflow-hidden bg-white/5 mb-6">
                <div className="absolute top-4 left-4 z-20 bg-green text-white text-[10px] font-bold uppercase px-3 py-1 tracking-widest flex items-center gap-2">
                  <Trophy size={10} /> Sold
                </div>
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={item.img}
                  className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-xl">{item.title}</h3>
                  <span className="text-white/30 text-xs font-mono">
                    {item.year}
                  </span>
                </div>
                <p className="text-xs text-white/50 mb-2 uppercase tracking-widest">
                  {item.location}
                </p>
                <span className="text-green font-mono text-sm line-through opacity-70 decoration-white/30">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AgentSection() {
  return (
    <section id="agent" className="py-32 bg-green text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="aspect-[3/4] bg-ink/20 overflow-hidden relative z-10">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop"
              className="w-full h-full object-cover grayscale opacity-80"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-white/20 z-0"></div>
        </div>
        <div>
          <h2 className="font-display text-5xl mb-8">
            The Philosophy of
            <br />
            Restraint.
          </h2>
          <div className="space-y-6 text-white/70 text-lg leading-relaxed font-light">
            <p>
              In a market saturated with noise, I offer silence. My practice is
              built on the belief that the most exclusive properties do not
              require shouting.
            </p>
            <p>
              Adhering to strict Swiss design principles in my business model, I
              simplify the complex. I limit my portfolio to 5 properties at a
              time to ensure obsessive attention to detail.
            </p>
          </div>
          <div className="mt-12 flex items-center gap-8">
            <div>
              <span className="block font-display text-3xl">12</span>
              <span className="text-[10px] uppercase tracking-widest opacity-50">
                Years Exp
              </span>
            </div>
            <div>
              <span className="block font-display text-3xl">48</span>
              <span className="text-[10px] uppercase tracking-widest opacity-50">
                Estates Sold
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-paper flex justify-center">
      <div className="w-full max-w-2xl px-6">
        <div className="text-center mb-16">
          <span className="text-green font-bold uppercase tracking-[0.2em] text-xs">
            Private Office
          </span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 mb-6">
            Secure Your Viewing
          </h2>
          <p className="text-ink/50">Direct access. No assistants.</p>
        </div>
        <form className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative">
              <label className="absolute -top-3 left-0 text-[10px] font-bold uppercase tracking-widest text-ink/40">
                Surname
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-ink/20 py-3 outline-none focus:border-green transition-colors text-lg"
              />
            </div>
            <div className="group relative">
              <label className="absolute -top-3 left-0 text-[10px] font-bold uppercase tracking-widest text-ink/40">
                Contact
              </label>
              <input
                type="email"
                className="w-full bg-transparent border-b border-ink/20 py-3 outline-none focus:border-green transition-colors text-lg"
              />
            </div>
          </div>
          <div className="group relative mt-8">
            <label className="absolute -top-3 left-0 text-[10px] font-bold uppercase tracking-widest text-ink/40">
              Intent
            </label>
            <select className="w-full bg-transparent border-b border-ink/20 py-3 outline-none focus:border-green transition-colors text-lg appearance-none rounded-none">
              <option>I wish to Acquire</option>
              <option>I wish to Divest</option>
              <option>Press Inquiry</option>
            </select>
            <div className="absolute right-0 top-4 pointer-events-none text-ink/40">
              <ArrowUpRight size={16} />
            </div>
          </div>
          <button className="w-full bg-green text-white py-6 mt-8 text-xs font-bold uppercase tracking-[0.3em] hover:bg-ink transition-colors duration-500 shadow-xl">
            Initialize Request
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 bg-white border-t border-ink/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-ink/30">
      <p>© 2024 S.K. Miller Estate. All rights reserved.</p>
      <div className="flex gap-8 mt-4 md:mt-0">
        <a href="#" className="hover:text-green transition-colors">
          Instagram
        </a>
        <a href="#" className="hover:text-green transition-colors">
          LinkedIn
        </a>
        <a href="#" className="hover:text-green transition-colors">
          Legal
        </a>
      </div>
    </footer>
  );
}

export default function Website08() {
  const [lenisRef, setLenisRef] = useState(null);
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });
    setLenisRef(lenis);
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <ScrollContext.Provider value={lenisRef}>
      <div className="relative min-h-screen font-sans selection:bg-green selection:text-white bg-paper text-ink overflow-hidden">
        <AnimatePresence>
          {!introFinished && (
            <IntroShutter onComplete={() => setIntroFinished(true)} />
          )}
        </AnimatePresence>
        <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none z-0"></div>
        <div className="relative z-10">
          <Navigation />
          <Hero />
          <SocialProof />
          <ActiveListings />
          <SoldSection />
          <AgentSection />
          <ContactSection />
          <Footer />
        </div>
      </div>
    </ScrollContext.Provider>
  );
}
