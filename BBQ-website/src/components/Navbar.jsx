import React from 'react';

export default function Navbar({ setShowFullMenu }) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-neutral-900/40 border-b border-white/10 text-white px-6 py-4 flex justify-between items-center transition-all duration-300">
      <div className="text-xl font-bold tracking-wider bg-gradient-to-r from-orange-500 to-amber-300 bg-clip-text text-transparent">
        Best BBQ
      </div>
      <ul className="hidden md:flex gap-8 text-sm font-medium text-neutral-300 items-center">
        <li><a href="#home" className="hover:text-orange-400 transition-colors">Home</a></li>
        <li><a href="#menu" className="hover:text-orange-400 transition-colors">Menu</a></li>
        <li><button onClick={() => setShowFullMenu(true)} className="hover:text-orange-400 transition-colors cursor-pointer bg-transparent border-none text-neutral-300 text-sm font-medium">Full Menu (50+)</button></li>
        <li><a href="#about" className="hover:text-orange-400 transition-colors">About</a></li>
        <li><a href="#reservation" className="hover:text-orange-400 transition-colors">Contact</a></li>
      </ul>
      <a href="#reservation" className="px-4 py-2 text-xs font-semibold rounded-full bg-orange-600 hover:bg-orange-500 shadow-[0_0_15px_rgba(234,88,12,0.5)] transition-all">
        Book Table
      </a>
    </nav>
  );
}