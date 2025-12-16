import React from 'react';
// Note: Agar aap Lucide icons use kar rahe hain toh 'npm install lucide-react' karein
// Warna niche maine standard SVG icons use kiye hain jo bina kisi library ke chalenge.

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">S</div>
              <span className="text-xl font-bold tracking-tight text-white">Seller<span className="text-blue-500">Fast</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Direct sellers ke liye Pakistan ka sab se trusted platform. Property bechna ab mazeed asaan.
            </p>
          </div>

          {/* Column 2: Social Media Icons */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-gray-500">Follow Us</h4>
            <div className="flex gap-4">
              {/* Facebook */}
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#1877F2] transition-all duration-300 group">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              {/* Instagram */}
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#E4405F] transition-all duration-300 group">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              {/* WhatsApp */}
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#25D366] transition-all duration-300 group">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.89 4.44-9.892 9.886-.001 2.125.593 3.456 1.574 5.111l-.973 3.558 3.673-.963zm10.101-4.816c-.329-.165-1.923-.949-2.22-.1.056-.297-.101-.464-.153-.666-.092-.203-.141-.354-.251-.555-.11-.201-.11-.278-.11-.455s.161-.315.27-.425c.11-.11.239-.257.349-.367.11-.11.146-.184.22-.312.073-.128.037-.256-.018-.366-.055-.11-.488-1.181-.669-1.614-.176-.421-.358-.363-.489-.37-.126-.007-.27-.008-.415-.008-.145 0-.381.054-.58.271-.199.217-.76.743-.76 1.812 0 1.069.777 2.1 1.233 2.1.055.024.113.047.172.07l1.047 3.2z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 3: Stats or Link */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-gray-500">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium text-gray-400">
              <li><a href="#" className="hover:text-white transition">Owner Portal</a></li>
              <li><a href="#" className="hover:text-white transition">Valuation Guide</a></li>
              <li><a href="#" className="hover:text-white transition">Success Stories</a></li>
            </ul>
          </div>

          {/* Column 4: Contact/Location */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-gray-500">Office</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              DHA Phase 6, Ittehad Commercial,<br />
              Karachi, Pakistan
            </p>
            <p className="mt-4 text-blue-500 font-bold tracking-tight">
              +92 300 1234567
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-[11px] font-bold uppercase tracking-widest">
            © 2025 SellerFast. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[11px] font-bold text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;