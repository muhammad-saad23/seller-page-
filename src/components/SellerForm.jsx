import React, { useState } from 'react';

const SellerForm = () => {
  // Form State
  const [formData, setFormData] = useState({
    pType: 'Apartment',
    area: '',
    price: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppRedirect = (e) => {
    e.preventDefault();

    // Aapka Phone Number (Country code ke saath)
    const myNumber = "923001234567"; 

    // Message Formatting
    const message = `*New Seller Lead Alert!*%0A%0A` +
      `*Property:* ${formData.pType}%0A` +
      `*Location:* ${formData.area}%0A` +
      `*Demand:* ${formData.price}%0A` +
      `*Seller Contact:* ${formData.phone}%0A%0A` +
      `Please contact me regarding valuation.`;

    // WhatsApp API URL
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${myNumber}&text=${message}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 max-w-md w-full relative overflow-hidden">
      {/* Visual Accent */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-cyan-500"></div>
      
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800">Direct Seller Listing</h3>
        <p className="text-slate-500 text-sm mt-1">Get an instant offer on WhatsApp</p>
      </div>

      <form onSubmit={handleWhatsAppRedirect} className="space-y-5">
        {/* Dropdown 1: Property Type */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Property Type</label>
          <select 
            name="pType"
            value={formData.pType}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer"
          >
            <option value="Apartment">🏢 Apartment / Flat</option>
            <option value="House">🏠 House / Bungalow</option>
            <option value="Plot">🏗️ Residential Plot</option>
            <option value="Commercial">🏬 Commercial Space</option>
            <option value="Farmhouse">🌴 Farm House</option>
          </select>
        </div>
        
        {/* Input: Area */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Area / Society</label>
          <input 
            type="text" 
            name="area"
            required
            placeholder="e.g. DHA Phase 8, Block 4" 
            value={formData.area}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" 
          />
        </div>

        {/* Input: Expected Price */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Expected Price</label>
          <input 
            type="text" 
            name="price"
            required
            placeholder="e.g. 4.5 Crore" 
            value={formData.price}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" 
          />
        </div>

        {/* Input: WhatsApp Phone */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Your WhatsApp Number</label>
          <input 
            type="tel" 
            name="phone"
            required
            placeholder="03xx xxxxxxx" 
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" 
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit"
          className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] active:scale-95"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Sell via WhatsApp
        </button>
      </form>
    </div>
  );
};

export default SellerForm;