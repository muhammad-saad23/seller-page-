import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="w-full max-w-7xl bg-white/70 backdrop-blur-xl border border-white/20 px-8 py-4 rounded-3xl shadow-2xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-200">
            S
          </div>
          <span className="text-xl font-black text-slate-800 tracking-tight">Seller<span className="text-blue-600">Fast</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
          <a href="#process" className="hover:text-blue-600 transition">Our Process</a>
          <a href="#stats" className="hover:text-blue-600 transition">Market Data</a>
          <a href="#contact" className="bg-slate-900 text-white px-6 py-3 rounded-2xl hover:bg-blue-600 transition shadow-lg shadow-slate-200">
            Start Selling
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;