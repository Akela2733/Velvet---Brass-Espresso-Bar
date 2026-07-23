import React from 'react';
import { Coffee, MapPin, Clock, Phone, Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0806] text-[#F0EAE1] pt-20 pb-12 relative overflow-hidden border-t border-[#C88A4B]/30">
      
      {/* Bottom-Left Scattered Coffee Beans SVG Detail */}
      <div className="absolute bottom-0 left-0 w-64 h-64 pointer-events-none opacity-20 text-[#C88A4B]">
        <svg viewBox="0 0 200 200" fill="currentColor" className="w-full h-full">
          {/* Scattered bean 1 */}
          <path d="M30 160 C20 150, 20 130, 35 125 C50 120, 60 135, 50 155 C42 165, 35 165, 30 160 Z" />
          <path d="M38 132 C38 132, 40 148, 45 152" stroke="#0B0806" strokeWidth="2" />

          {/* Scattered bean 2 */}
          <path d="M70 180 C60 170, 65 150, 80 148 C95 146, 100 165, 88 180 C80 188, 75 186, 70 180 Z" />

          {/* Scattered bean 3 */}
          <path d="M15 120 C5 110, 10 95, 25 92 C40 90, 48 108, 32 122 C24 128, 18 126, 15 120 Z" />

          {/* Scattered bean 4 */}
          <path d="M110 175 C100 165, 105 150, 120 148 C135 146, 140 165, 128 180 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-[#F0EAE1]/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C88A4B] flex items-center justify-center text-[#F0EAE1] shadow-md border border-[#E5B880]/40">
                <Coffee className="w-5 h-5 text-[#E5B880]" />
              </div>
              <div>
                <span className="font-display text-2xl font-bold tracking-tight text-[#F0EAE1] block">
                  Velvet <span className="text-[#C88A4B] font-normal">&</span> Brass
                </span>
                <span className="text-[10px] font-mono tracking-widest text-[#9A938A] uppercase block -mt-1">
                  Wake up to something special.
                </span>
              </div>
            </div>

            <p className="text-sm text-[#9A938A] font-sans max-w-sm leading-relaxed">
              Crafting unforgettable espresso moments with single-origin beans, precision temperature control, and burnished copper machinery.
            </p>

            {/* Newsletter input */}
            <div className="pt-2">
              <span className="text-xs font-mono text-[#C88A4B] block mb-2">JOIN THE COFFEE CLUB</span>
              <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to Velvet & Brass Roastery Notes!'); }} className="flex items-center gap-2 max-w-sm">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-[#0B0806] border border-[#C88A4B]/30 rounded-full px-4 py-2.5 text-xs text-[#F0EAE1] focus:border-[#E5B880] outline-none flex-1"
                  required
                />
                <button type="submit" className="px-5 py-2.5 rounded-full bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] hover:text-[#0B0806] text-xs font-bold transition-colors cursor-pointer border border-[#E5B880]/40 font-bold">
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Our Services Column */}
          <div>
            <h5 className="font-display font-bold text-[#F0EAE1] text-base mb-4">Our Services</h5>
            <ul className="space-y-2.5 text-xs font-sans text-[#9A938A]">
              <li><a href="#menu" className="hover:text-[#E5B880] transition-colors">Coffee Menu & Pricing</a></li>
              <li><a href="#app" className="hover:text-[#E5B880] transition-colors font-mono text-[#C88A4B]">Order Tracking App</a></li>
              <li><a href="#contact" className="hover:text-[#E5B880] transition-colors">Table Reservation</a></li>
              <li><a href="#story" className="hover:text-[#E5B880] transition-colors">Private Cupping Flights</a></li>
              <li><a href="#story" className="hover:text-[#E5B880] transition-colors">Terms of Services</a></li>
            </ul>
          </div>

          {/* Our Company Column */}
          <div>
            <h5 className="font-display font-bold text-[#F0EAE1] text-base mb-4">Our Company</h5>
            <ul className="space-y-2.5 text-xs font-sans text-[#9A938A]">
              <li><a href="#story" className="hover:text-[#E5B880] transition-colors">Our Story & Roastery</a></li>
              <li><a href="#story" className="hover:text-[#E5B880] transition-colors">Ethical Direct Sourcing</a></li>
              <li><a href="#story" className="hover:text-[#E5B880] transition-colors">Barista Academy</a></li>
              <li><a href="#contact" className="hover:text-[#E5B880] transition-colors">Report an Issue</a></li>
              <li><a href="#contact" className="hover:text-[#E5B880] transition-colors">Careers & Apprenticeships</a></li>
            </ul>
          </div>

          {/* Address & Hours Column */}
          <div>
            <h5 className="font-display font-bold text-[#F0EAE1] text-base mb-4">Address & Hours</h5>
            <div className="space-y-3 text-xs text-[#9A938A] font-sans">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C88A4B] shrink-0 mt-0.5" />
                <span>142 Copper Avenue, Soho District, NY 10012</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#C88A4B] shrink-0 mt-0.5" />
                <span>Mon – Sun: 7:00 AM – 8:00 PM</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#C88A4B] shrink-0 mt-0.5" />
                <span>+1 (212) 555-0198</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#9A938A] gap-4">
          <p>© {new Date().getFullYear()} Velvet & Brass Espresso Bar. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-[#0B0806] border border-[#C88A4B]/30 hover:text-[#E5B880] transition-colors">
              <Instagram className="w-4 h-4 text-[#C88A4B]" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-[#0B0806] border border-[#C88A4B]/30 hover:text-[#E5B880] transition-colors">
              <Twitter className="w-4 h-4 text-[#C88A4B]" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-[#0B0806] border border-[#C88A4B]/30 hover:text-[#E5B880] transition-colors">
              <Facebook className="w-4 h-4 text-[#C88A4B]" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
