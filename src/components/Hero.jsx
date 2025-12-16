import React from 'react';
import SellerForm from './SellerForm';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-50 rounded-full blur-[120px] opacity-60"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-2 bg-slate-900 px-4 py-2 rounded-full">
            <span className="text-white text-xs font-bold uppercase tracking-widest">Agent-Only Access</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
            Stop Fake Calls. <br />
            <span className="text-blue-600">Get Real Buyers</span> <br />
            on WhatsApp.
          </h1>

          <p className="text-xl text-slate-600 leading-relaxed max-w-lg font-medium">
            Made for real estate agents who want **direct buyer inquiries** on WhatsApp. No portals, no time-wasters.
          </p>

          <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
            <p className="text-slate-900 font-bold">Used by Top Agents in:</p>
            <div className="flex gap-3 text-sm font-bold text-blue-600 uppercase tracking-tighter">
              <span>Karachi</span> • <span>Lahore</span> • <span>Islamabad</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <SellerForm />
        </div>
      </div>
    </section>
  );
};

export default Hero;