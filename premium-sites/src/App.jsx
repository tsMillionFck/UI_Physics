import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Website08 from "./pages/Website08";
import Website09 from "./pages/Website09";
import Website10 from "./pages/Website10";
import Website11 from "./pages/Website11";

function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center font-sans p-8">
      <h1 className="text-4xl font-bold mb-12">Select a Universe</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* S.K. Miller */}
        <Link to="/website08" className="group">
          <div className="w-64 h-80 bg-[#0E3328] border border-white/10 p-6 flex flex-col justify-between transition-transform duration-500 group-hover:scale-105 group-hover:bg-[#0E3328]/90 cursor-pointer shadow-2xl">
            <h2 className="font-display text-2xl">S. K. Miller</h2>
            <div className="text-xs uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
              Private Estate
            </div>
          </div>
        </Link>

        {/* Aleph */}
        <Link to="/website09" className="group">
          <div className="w-64 h-80 bg-[#1A1A1A] border border-[#F5F0E1]/10 p-6 flex flex-col justify-between transition-transform duration-500 group-hover:scale-105 group-hover:bg-[#1A1A1A]/90 cursor-pointer shadow-2xl">
            <h2 className="font-serif text-2xl text-[#F5F0E1]">Aleph</h2>
            <div className="text-xs uppercase tracking-widest text-[#F5F0E1] opacity-60 group-hover:opacity-100 transition-opacity">
              Turkish Estates
            </div>
          </div>
        </Link>

        {/* Redstone */}
        <Link to="/website10" className="group">
          <div className="w-64 h-80 bg-[#050505] border border-[#991b1b]/30 p-6 flex flex-col justify-between transition-transform duration-500 group-hover:scale-105 group-hover:bg-[#0f0f0f] cursor-pointer shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#991b1b] blur-[60px] opacity-20"></div>
            <h2 className="font-serif text-2xl text-[#e5e5e5] relative z-10">
              Redstone
            </h2>
            <div className="text-xs uppercase tracking-widest text-[#991b1b] font-bold relative z-10">
              The Cooperative
            </div>
          </div>
        </Link>

        {/* Onyx */}
        <Link to="/website11" className="group">
          <div className="w-64 h-80 bg-[#050505] border border-[#D4AF37]/30 p-6 flex flex-col justify-between transition-transform duration-500 group-hover:scale-105 group-hover:bg-[#0f0f0f] cursor-pointer shadow-2xl relative overflow-hidden">
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#D4AF37]/10 to-transparent"></div>
            <h2 className="font-serif text-2xl text-[#F5F5F0]">Onyx</h2>
            <div className="text-xs uppercase tracking-widest text-[#D4AF37] opacity-80 group-hover:opacity-100 transition-opacity">
              Global Realty
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/website08" element={<Website08 />} />
        <Route path="/website09" element={<Website09 />} />
        <Route path="/website10" element={<Website10 />} />
        <Route path="/website11" element={<Website11 />} />
      </Routes>
    </Router>
  );
}

export default App;
