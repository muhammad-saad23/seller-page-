import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AgentPerks from './components/AgentPerks'; // Naya component
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="antialiased font-sans bg-white selection:bg-blue-600 selection:text-white">
      {/* 1. Navigation - Simple & Direct */}
      <Navbar />
      
      <main>
        {/* 2. Hero Section - Pain point hit karne wali headline + Form */}
        <Hero />
        
        {/* 3. Social Proof / Stats Section */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-slate-900 rounded-[40px] p-10 md:p-16 grid grid-cols-2 lg:grid-cols-4 gap-8 shadow-2xl relative overflow-hidden">
              {/* Background subtle glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl"></div>
              
              {[
                { label: 'Verified Buyers', val: '1,200+' },
                { label: 'Cities Covered', val: '3' },
                { label: 'Daily Leads', val: '50+' },
                { label: 'Agent Rating', val: '4.9/5' }
              ].map((stat, i) => (
                <div key={i} className="text-center border-r border-slate-800 last:border-0">
                  <h4 className="text-3xl md:text-4xl font-black text-white mb-1 tracking-tight">{stat.val}</h4>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Why Agents Prefer This? - Detailed Benefits */}
        <AgentPerks />

        {/* 5. Final CTA - Urgent Action */}
        <section className="py-24 bg-blue-600">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Aapka competitor pehle hi leads le raha hai. <br /> Aap kab shuru karenge?
            </h2>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-white text-blue-600 hover:bg-slate-100 transition-all px-12 py-5 rounded-2xl font-black text-xl shadow-2xl shadow-blue-900/20 transform hover:scale-105 active:scale-95"
            >
              Get My First Buyer Lead
            </button>
          </div>
        </section>
      </main>

      {/* 6. Footer - Clean Black Theme */}
      <Footer />

      {/* 7. Floating WhatsApp - "Talk to us" label ke saath */}
      <FloatingWhatsApp />
    </div>
  );
}

export default App;