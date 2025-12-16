import React, { useState } from 'react';

const SellerForm = () => {
  const [formData, setFormData] = useState({
    lookingFor: 'Buyer',
    budget: '50 Lac - 1 Crore',
    location: '',
    phone: ''
  });

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const message = `*Direct Buyer Request!*%0A%0A*Type:* ${formData.lookingFor}%0A*Budget:* ${formData.budget}%0A*Location:* ${formData.location}%0A*Agent Phone:* ${formData.phone}`;
    window.open(`https://api.whatsapp.com/send?phone=923001234567&text=${message}`, '_blank');
  };

  return (
    <div className="bg-white p-8 rounded-[32px] shadow-2xl border border-slate-100 max-w-md w-full relative">
      <div className="mb-8">
        <h3 className="text-2xl font-black text-slate-900">Direct Buyer Inquiry</h3>
        <p className="text-slate-500 text-sm mt-1 font-medium">Receive buyer requests instantly</p>
      </div>

      <form onSubmit={handleWhatsApp} className="space-y-5">
        <div>
          <label className="text-xs font-black uppercase text-slate-400 ml-1">Looking For</label>
          <select 
            name="lookingFor" 
            onChange={(e) => setFormData({...formData, lookingFor: e.target.value})}
            className="w-full mt-2 p-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-600 font-bold text-slate-700 outline-none"
          >
            <option>Verified Buyer</option>
            <option>Serious Investor</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-black uppercase text-slate-400 ml-1">Budget Range</label>
          <select 
            name="budget" 
            onChange={(e) => setFormData({...formData, budget: e.target.value})}
            className="w-full mt-2 p-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-600 font-bold text-slate-700 outline-none"
          >
            <option>50 Lac - 1 Crore</option>
            <option>1 Crore - 5 Crore</option>
            <option>5 Crore - 10 Crore</option>
            <option>10 Crore+</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-black uppercase text-slate-400 ml-1">Location Preferred</label>
          <input 
            type="text" 
            placeholder="DHA, Bahria, Gulshan..." 
            required
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            className="w-full mt-2 p-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-600 font-bold outline-none" 
          />
        </div>

        <div>
          <label className="text-xs font-black uppercase text-slate-400 ml-1">Your WhatsApp Number</label>
          <input 
            type="tel" 
            placeholder="03xx xxxxxxx" 
            required
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full mt-2 p-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-600 font-bold outline-none" 
          />
        </div>

        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-3">
          Get Verified Buyers
        </button>
      </form>
    </div>
  );
};

export default SellerForm;