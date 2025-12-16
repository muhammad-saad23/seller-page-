import React from 'react';
import SellerForm from './SellerForm';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#fafbfc]">
      {/* Background Decorative Circles */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-100 rounded-full blur-[120px] opacity-50"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[300px] h-[300px] bg-indigo-100 rounded-full blur-[100px] opacity-60"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Side: Content */}
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-600"></span>
            </span>
            <span className="text-blue-700 text-sm font-bold tracking-wide uppercase">Direct Seller Access</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
            Don't Just List It. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Sell It.
            </span>
          </h1>

          <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
            Skip the endless viewings and low-ball offers. Get your property in front of **Verified Cash Buyers** today.
          </p>

          <div className="flex items-center gap-6 pt-4">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <img key={i} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" src={`https://i.pravatar.cc/150?img=${i+10}`} alt="user" />
              ))}
            </div>
            <div>
              <p className="text-slate-900 font-bold">Joined by 1,200+ Owners</p>
              <p className="text-slate-500 text-sm">In Karachi, Lahore & Islamabad</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form with Glass Effect */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-[30px] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <SellerForm />
        </div>
        
      </div>
    </section>
  );
};

export default Hero;