import React from 'react';

const Benefits = () => {
  const perks = [
    {
      step: "01",
      title: "Smart Valuation",
      desc: "Hum AI aur local market data use karte hain taake aapko sahi price mil sake.",
      color: "from-blue-500 to-indigo-500"
    },
    {
      step: "02",
      title: "VVIP Marketing",
      desc: "Aapki property sirf serious buyers aur investors ko dikhai jayegi.",
      color: "from-purple-500 to-pink-500"
    },
    {
      step: "03",
      title: "Secure Payouts",
      desc: "Legal paperwork se lekar final payment tak, hum har cheez handle karte hain.",
      color: "from-emerald-500 to-teal-500"
    }
  ];

  return (
    <section id="process" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Selling made simple.</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Tezi se sell karein bina kisi tension ke. Hamara 3-step process aapke liye design kiya gaya hai.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {perks.map((item, i) => (
            <div key={i} className="group p-1 rounded-[32px] bg-slate-100 hover:bg-gradient-to-br transition-all duration-500 cursor-pointer overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2">
              <div className="bg-white p-10 rounded-[30px] h-full">
                <span className={`text-5xl font-black opacity-10 bg-gradient-to-r ${item.color} bg-clip-text text-transparent group-hover:opacity-100 transition-opacity`}>
                  {item.step}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-4 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;