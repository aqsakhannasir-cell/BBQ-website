import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-neutral-950 text-white px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-orange-400">Our Heritage</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-snug">
            Tradition Meets Smoke in Every Single Bite
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Founded with a passion for authentic slow-cooked barbecue, Best BBQ brings you wood-fired flavors perfected over decades. We use hand-selected oak and hickory woods to smoke our meats for up to 14 hours.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl backdrop-blur-md bg-white/5 border border-white/10">
              <h4 className="text-2xl font-bold text-orange-400">14 hrs</h4>
              <p className="text-neutral-400 text-xs">Slow Smoked</p>
            </div>
            <div className="p-4 rounded-xl backdrop-blur-md bg-white/5 border border-white/10">
              <h4 className="text-2xl font-bold text-orange-400">100%</h4>
              <p className="text-neutral-400 text-xs">Real Hardwood</p>
            </div>
          </div>
        </div>
        <div className="w-full h-80 md:h-[400px] rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(234,88,12,0.1)]">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=60" alt="Delicious BBQ Grill" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}