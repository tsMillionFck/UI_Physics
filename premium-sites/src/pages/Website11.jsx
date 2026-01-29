import React, { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import Lenis from "lenis";
import {
  ArrowRight,
  MapPin,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  ChevronDown,
  X,
} from "lucide-react";

// === DATA ===
const PROPERTIES = [
  {
    id: 1,
    title: "The Obsidian Penthouse",
    location: "Tribeca, New York",
    price: "$22,500,000",
    img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1200&auto=format&fit=crop",
    beds: 4,
    baths: 4.5,
    sqft: 4200,
  },
  {
    id: 2,
    title: "Villa D'Este",
    location: "Lake Como, Italy",
    price: "$18,900,000",
    img: "https://images.unsplash.com/photo-1600596542815-3b19ecb3a60d?q=80&w=1200&auto=format&fit=crop",
    beds: 6,
    baths: 7,
    sqft: 8500,
  },
  {
    id: 3,
    title: "Aspen Ridge Estate",
    location: "Aspen, Colorado",
    price: "$34,000,000",
    img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1200&auto=format&fit=crop",
    beds: 8,
    baths: 10,
    sqft: 12000,
  },
  {
    id: 4,
    title: "Azure Coast Modern",
    location: "Malibu, California",
    price: "$15,200,000",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop",
    beds: 5,
    baths: 5,
    sqft: 5600,
  },
];

const ASSETS = {
  heroVideo:
    "https://videos.pexels.com/video-files/3205626/3205626-uhd_2560_1440_25fps.mp4", // Dark luxury interior
  agent:
    "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop",
};

// === NAVIGATION ===
function Navigation({ current, onNav }) {
  return (
    <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-white">
      <div
        className="flex flex-col cursor-pointer"
        onClick={() => onNav("home")}
      >
        <span className="text-2xl font-cormorant tracking-widest uppercase font-bold">
          Onyx
        </span>
        <span className="text-[10px] uppercase tracking-[0.3em] opacity-60">
          Global Realty
        </span>
      </div>
      <div className="hidden md:flex gap-12 text-xs font-bold uppercase tracking-widest">
        <button
          onClick={() => onNav("home")}
          className={`hover:text-gold transition-colors ${current === "home" ? "text-gold" : ""}`}
        >
          Collection
        </button>
        <button
          onClick={() => onNav("about")}
          className={`hover:text-gold transition-colors ${current === "about" ? "text-gold" : ""}`}
        >
          The Principal
        </button>
        <button
          onClick={() => onNav("contact")}
          className={`hover:text-gold transition-colors ${current === "contact" ? "text-gold" : ""}`}
        >
          Private Office
        </button>
      </div>
    </nav>
  );
}

// === THE CURTAIN HERO ===
function CurtainHero() {
  // Curtain Animation
  const curtainVariants = {
    initial: { height: "100vh" },
    animate: {
      height: "0vh",
      transition: { duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.2 },
    },
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* THE CURTAIN */}
      <motion.div
        variants={curtainVariants}
        initial="initial"
        animate="animate"
        className="absolute top-0 left-0 w-full bg-gold z-40 flex items-end justify-center pb-12"
      >
        <span className="text-onyx font-cormorant text-6xl italic">Onyx.</span>
      </motion.div>

      {/* HERO CONTENT */}
      <div className="relative w-full h-full">
        <video
          src={ASSETS.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-onyx/30 via-transparent to-onyx"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="text-6xl md:text-9xl font-cormorant text-center leading-none text-cream"
          >
            Beyond
            <br />
            <span className="italic text-gold-gradient">Luxury</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-6 text-sm uppercase tracking-[0.4em] text-cream/70"
          >
            Curating The Exceptional
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-bounce text-gold"
        >
          <ChevronDown size={32} strokeWidth={1} />
        </motion.div>
      </div>
    </div>
  );
}

// === LISTINGS GRID ===
function FeaturedCollection({ onNav }) {
  return (
    <section className="py-32 px-6 md:px-12 max-w-8xl mx-auto">
      <div className="flex justify-between items-end mb-24 border-b border-white/10 pb-8">
        <h2 className="text-4xl md:text-6xl font-cormorant">
          The <span className="text-gold italic">Collection</span>
        </h2>
        <span className="text-xs uppercase tracking-widest text-white/50 hidden md:block">
          04 Exclusive Listings
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
        {PROPERTIES.map((prop, index) => (
          <div
            key={prop.id}
            onClick={() => onNav("property", prop)}
            className={`group cursor-pointer ${index % 2 !== 0 ? "md:mt-24" : ""}`} // Staggered grid
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-charcoal-dark mb-6">
              <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 transition-colors duration-700 z-10"></div>
              <img
                src={prop.img}
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[0.22, 1, 0.36, 1] group-hover:scale-110"
                alt={prop.title}
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest bg-onyx/80 backdrop-blur px-4 py-2 text-gold border border-gold/30">
                  View Residence <ArrowRight size={12} />
                </div>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-cormorant text-cream group-hover:text-gold transition-colors duration-300">
                  {prop.title}
                </h3>
                <p className="text-sm font-light text-white/50 mt-1 flex items-center gap-2">
                  <MapPin size={12} /> {prop.location}
                </p>
              </div>
              <span className="text-xl font-cormorant text-gold">
                {prop.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// === FOOTER ===
function Footer({ onNav }) {
  return (
    <footer className="bg-charcoal-dark border-t border-white/5 py-24 px-6 md:px-12">
      <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <span className="text-3xl font-cormorant font-bold text-white mb-6 block">
            Onyx.
          </span>
          <p className="max-w-sm text-white/50 font-light">
            The definitive authority in luxury real estate. Serving the world's
            most discerning clientele with absolute discretion.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-6">
            Sitemap
          </h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li
              className="hover:text-white cursor-pointer transition-colors"
              onClick={() => onNav && onNav("home")}
            >
              Collection
            </li>
            <li
              className="hover:text-white cursor-pointer transition-colors"
              onClick={() => onNav && onNav("about")}
            >
              The Principal
            </li>
            <li
              className="hover:text-white cursor-pointer transition-colors"
              onClick={() => onNav && onNav("contact")}
            >
              Private Office
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-6">
            Social
          </h4>
          <div className="flex gap-4 text-white/60">
            <Instagram
              size={20}
              className="hover:text-white cursor-pointer transition-colors"
            />
            <Linkedin
              size={20}
              className="hover:text-white cursor-pointer transition-colors"
            />
          </div>
        </div>
      </div>
      <div className="max-w-8xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 uppercase tracking-widest">
        <p>© 2025 Onyx Global Realty.</p>
        <p>Designed for Excellence.</p>
      </div>
    </footer>
  );
}

// === HOME VIEW ===
function HomeView({ onNav }) {
  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
      <CurtainHero />
      <FeaturedCollection onNav={onNav} />
      <Footer onNav={onNav} />
    </motion.div>
  );
}

// === ABOUT VIEW ===
function AboutView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="relative h-[80vh] w-full overflow-hidden bg-charcoal-dark">
          <motion.img
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={ASSETS.agent}
            className="w-full h-full object-cover grayscale opacity-80"
          />
          {/* Decorative Frame */}
          <div className="absolute inset-4 border border-gold/30"></div>
        </div>

        <div>
          <span className="text-gold text-xs uppercase tracking-[0.3em] block mb-6">
            The Principal
          </span>
          <h1 className="text-6xl md:text-8xl font-cormorant leading-[0.9] mb-12">
            Architects of{" "}
            <span className="text-gold italic block">Legacy.</span>
          </h1>
          <div className="space-y-8 text-lg font-light text-white/70 leading-relaxed">
            <p>
              We do not merely sell properties; we transfer stewardship of the
              world's most significant architectural achievements.
            </p>
            <p>
              Founded on the principles of discretion, precision, and unwavering
              taste, Onyx serves a clientele for whom "exclusive" is a baseline,
              not a luxury.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-12 border-t border-white/10 pt-12">
            <div>
              <span className="block text-4xl font-cormorant text-white">
                $2.5B
              </span>
              <span className="text-xs uppercase tracking-widest text-gold">
                Career Volume
              </span>
            </div>
            <div>
              <span className="block text-4xl font-cormorant text-white">
                15yrs
              </span>
              <span className="text-xs uppercase tracking-widest text-gold">
                Global Experience
              </span>
            </div>
          </div>
          <div className="mt-12">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg"
              className="h-16 invert opacity-50"
              alt="Signature"
            />
          </div>
        </div>
      </div>
      <Footer />
    </motion.div>
  );
}

// === CONTACT VIEW ===
function ContactView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 min-h-screen"
    >
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-12">
        <div className="md:col-span-2 space-y-12">
          <div>
            <h1 className="text-5xl font-cormorant mb-6">
              Private
              <br />
              <span className="text-gold italic">Office</span>
            </h1>
            <p className="text-white/60 font-light">
              For inquiries regarding acquisition or divestment, please contact
              our private desk.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="text-gold mt-1" size={20} />
              <div>
                <p className="uppercase text-xs tracking-widest text-white/40 mb-1">
                  Headquarters
                </p>
                <p className="font-cormorant text-xl">
                  15 Central Park West
                  <br />
                  New York, NY 10023
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="text-gold mt-1" size={20} />
              <div>
                <p className="uppercase text-xs tracking-widest text-white/40 mb-1">
                  Direct Line
                </p>
                <p className="font-cormorant text-xl">+1 (212) 555-0199</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="text-gold mt-1" size={20} />
              <div>
                <p className="uppercase text-xs tracking-widest text-white/40 mb-1">
                  Encrypted Mail
                </p>
                <p className="font-cormorant text-xl">office@onyxrealty.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-3 bg-charcoal-dark p-12 border border-white/5">
          <form className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <div className="group">
                <label className="block text-xs uppercase tracking-widest text-gold mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-gold outline-none transition-colors"
                />
              </div>
              <div className="group">
                <label className="block text-xs uppercase tracking-widest text-gold mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-gold outline-none transition-colors"
                />
              </div>
            </div>
            <div className="group">
              <label className="block text-xs uppercase tracking-widest text-gold mb-2">
                Inquiry Type
              </label>
              <select className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-gold outline-none transition-colors">
                <option className="bg-charcoal-dark">Acquisition</option>
                <option className="bg-charcoal-dark">Valuation</option>
                <option className="bg-charcoal-dark">Press</option>
              </select>
            </div>
            <div className="group">
              <label className="block text-xs uppercase tracking-widest text-gold mb-2">
                Message
              </label>
              <textarea
                rows="4"
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-gold outline-none transition-colors resize-none"
              ></textarea>
            </div>
            <button className="w-full bg-gold text-onyx font-bold uppercase tracking-[0.2em] py-5 hover:bg-white transition-colors duration-500">
              Request Consultation
            </button>
          </form>
        </div>
      </div>
      <div className="mt-20">
        <Footer />
      </div>
    </motion.div>
  );
}

// === PROPERTY DETAIL VIEW ===
function PropertyDetail({ data, onBack }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[60] bg-onyx overflow-y-auto"
    >
      <button
        onClick={onBack}
        className="fixed top-8 right-8 z-50 text-white mix-blend-difference hover:rotate-90 transition-transform duration-500"
      >
        <X size={32} />
      </button>

      <div className="h-[70vh] w-full relative">
        <img src={data.img} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8 md:p-24">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-8xl font-cormorant text-cream mb-4"
          >
            {data.title}
          </motion.h1>
          <p className="text-xl md:text-2xl text-gold font-light flex items-center gap-3">
            <MapPin size={20} /> {data.location}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-3 gap-16">
        <div className="md:col-span-1 border-t border-gold/30 pt-8">
          <span className="block text-4xl font-cormorant text-gold mb-2">
            {data.price}
          </span>
          <span className="text-xs uppercase tracking-widest text-white/50">
            Asking Price
          </span>

          <div className="mt-12 space-y-6">
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-white/60">Bedrooms</span>
              <span>{data.beds}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-white/60">Bathrooms</span>
              <span>{data.baths}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-white/60">Square Feet</span>
              <span>{data.sqft.toLocaleString()}</span>
            </div>
          </div>
          <button className="w-full mt-12 border border-gold text-gold py-4 uppercase text-xs tracking-widest hover:bg-gold hover:text-onyx transition-colors">
            Schedule Viewing
          </button>
        </div>

        <div className="md:col-span-2 text-lg font-light leading-relaxed text-white/80">
          <p className="mb-8 first-letter:text-5xl first-letter:font-cormorant first-letter:text-gold first-letter:mr-2 first-letter:float-left">
            An architectural triumph situated in the heart of {data.location}.
            This residence represents the pinnacle of luxury living, featuring
            bespoke finishes sourced from around the globe.
          </p>
          <p>
            Every detail has been meticulously curated to create an environment
            of sophisticated calm. From the grand entry gallery to the private
            outdoor oasis, this property redefines what it means to come home.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Website11() {
  const [view, setView] = useState("home"); // home, about, contact, property
  const [selectedProp, setSelectedProp] = useState(null);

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

  // Scroll to top on view change
  useEffect(() => window.scrollTo(0, 0), [view]);

  const navigate = (to, prop = null) => {
    if (prop) setSelectedProp(prop);
    setView(to);
  };

  return (
    <div className="min-h-screen bg-onyx text-cream selection:bg-gold selection:text-onyx overflow-x-hidden font-sans">
      <Navigation current={view} onNav={navigate} />

      <AnimatePresence mode="wait">
        {view === "home" && <HomeView key="home" onNav={navigate} />}
        {view === "about" && <AboutView key="about" />}
        {view === "contact" && <ContactView key="contact" />}
        {view === "property" && (
          <PropertyDetail
            key="property"
            data={selectedProp}
            onBack={() => navigate("home")}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
