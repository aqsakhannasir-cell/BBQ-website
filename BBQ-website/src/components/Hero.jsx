import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-neutral-950 text-white overflow-hidden px-4">
      {/* Background Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-600/20 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="relative z-10 text-center max-w-3xl mx-auto space-y-6">
        <span className="px-3 py-1 text-xs font-semibold tracking-widest uppercase rounded-full bg-white/10 border border-white/10 text-orange-400 backdrop-blur-sm">
          Ultimate Smoked Experience
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
          Sizzling Flavors, <br />
          <span className="bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Perfect Smoke & Grill
          </span>
        </h1>
        <p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto">
          Experience authentic wood-fired BBQ crafted with passion, premium ingredients, and intense smoky perfection.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <a href="#menu" className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 font-medium shadow-[0_0_20px_rgba(234,88,12,0.4)] transition-all">
            Explore Menu
          </a>
          <a href="#reservation" className="px-6 py-3 rounded-xl backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/10 font-medium transition-all">
            Reserve Table
          </a>
        </div>
      </div>
    </section>
  );
}2