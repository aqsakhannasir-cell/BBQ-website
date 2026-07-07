import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 py-12 px-6 border-t border-white/10 text-xs">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-white font-bold tracking-wider text-sm bg-gradient-to-r from-orange-500 to-amber-300 bg-clip-text text-transparent">
            Best BBQ
          </span>
          <p className="mt-1">© 2026 Best BBQ. All rights reserved.</p>
        </div>
        <div className="flex gap-6">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">Facebook</a>
          <a href="https://github.com/aqsakhannasir-cell" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">GitHub</a>
        </div>
        <div>
          <span>Contact: <a href="mailto:aqsakhannasir-cell@gmail.com" className="text-orange-400 hover:underline">aqsakhannasir@gmail.com</a></span>
        </div>
      </div>
    </footer>
  );
}