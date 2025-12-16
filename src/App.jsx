import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="antialiased font-sans selection:bg-blue-600 selection:text-white">
      <Navbar />
      
      <main className="pt-10">
        <Hero />
        
        {/* Modern Stats Section */}
        <section className="relative z-20 mt-10 max-w-6xl mx-auto px-6">
          <div className="bg-slate-900 rounded-[40px] p-10 md:p-16 grid grid-cols-2 lg:grid-cols-4 gap-8 shadow-2xl">
            {[
              { label: 'Sale Closure', val: '14d' },
              { label: 'Verified Buyers', val: '800+' },
              { label: 'Market Value', val: '100%' },
              { label: 'Success Rate', val: '98%' }
            ].map((stat, i) => (
              <div key={i} className="text-center border-r border-slate-800 last:border-0">
                <h4 className="text-3xl md:text-4xl font-black text-white mb-1">{stat.val}</h4>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <Benefits />

        {/* Closing CTA */}
        {/* <section className="py-24 bg-blue-600">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-black text-white mb-8 leading-tight">Ready to cash out at the highest market price?</h2>
            <button className="bg-white text-blue-600 hover:bg-slate-100 transition px-10 py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-800/20 transform hover:scale-105 active:scale-95">
              Submit Your Property Now
            </button>
          </div>
        </section> */}
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;