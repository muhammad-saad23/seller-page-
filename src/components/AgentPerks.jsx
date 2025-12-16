import React from 'react';

const AgentPerks = () => {
  const perks = [
    {
      title: "No Portals, No Noise",
      desc: "Zameen ya OLX ki tarah hazaron purani listings ke dher mein aapki post gum nahi hogi. Sirf direct inquiries.",
      icon: "🎯",
      tag: "Direct Access"
    },
    {
      title: "Verified Buyers Only",
      desc: "Hamara system 'Window Shoppers' aur 'Time Wasters' ko filter karta hai taake aapka waqt sirf serious log lein.",
      icon: "✅",
      tag: "High Quality"
    },
    {
      title: "WhatsApp First",
      desc: "Koi emails ya portals check karne ki zaroorat nahi. Har inquiry seedha aapke WhatsApp par real-time milegi.",
      icon: "📱",
      tag: "Instant"
    },
    {
      title: "Simple Monthly Cost",
      desc: "Bari marketing agency ki fees bhul jayen. Aik chota fixed monthly plan aur unlimited growth.",
      icon: "💰",
      tag: "Affordable"
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl text-left">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              Hamara Platform Agents <br /> 
              <span className="text-blue-600 font-extrabold italic">Kyun Pasand Karte Hain?</span>
            </h2>
            <p className="mt-4 text-slate-500 text-lg font-medium">
              Humne real estate marketing ko itna asaan bana diya hai ke aap sirf deals close karne pe focus karein.
            </p>
          </div>
          <div className="hidden lg:block">
            <div className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200">
              Agent Trusted Choice ★★★★★
            </div>
          </div>
        </div>

        {/* Grid Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {perks.map((perk, i) => (
            <div 
              key={i} 
              className="group bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm hover:shadow-2xl hover:border-blue-100 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top Tag */}
              <span className="absolute top-6 right-6 text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                {perk.tag}
              </span>

              {/* Icon Container */}
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform duration-300">
                {perk.icon}
              </div>

              {/* Content */}
              <h4 className="text-xl font-black text-slate-900 mb-4 tracking-tight">
                {perk.title}
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed font-medium italic">
                "{perk.desc}"
              </p>

              {/* Subtle Bottom Accent */}
              <div className="mt-8 w-12 h-1 bg-slate-100 rounded-full group-hover:w-full group-hover:bg-blue-600 transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom Trust Line */}
        <div className="mt-20 p-8 rounded-[40px] bg-white border border-dashed border-slate-300 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          <div className="flex -space-x-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <img 
                key={i} 
                src={`https://i.pravatar.cc/100?img=${i + 20}`} 
                className="w-12 h-12 rounded-full border-4 border-white shadow-sm" 
                alt="Agent" 
              />
            ))}
          </div>
          <p className="text-slate-700 font-bold text-lg">
            Join <span className="text-blue-600">500+ Top Dealers</span> already closing deals every month.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AgentPerks;