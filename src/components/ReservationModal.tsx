import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00');
  const [guests, setGuests] = useState('2');
  const [seating, setSeating] = useState('Espresso Bar');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="bg-[#000000] text-[#F0EAE1] border border-[#C88A4B]/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-[#9A938A] hover:text-[#F0EAE1] p-2 rounded-full bg-[#000000] border border-[#C88A4B]/30 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display text-2xl font-bold text-[#F0EAE1] mb-1">
              Reserve A Bar Table
            </h3>
            <p className="text-xs text-[#9A938A] mb-6 font-sans">
              Specify your preferred session time & group size.
            </p>

            {isSubmitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-display text-xl font-bold text-[#F0EAE1]">Reservation Received</h4>
                <p className="text-xs text-[#9A938A]">We have reserved your tasting bar table. See you soon!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono text-[#E5B880] uppercase block mb-1">Date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-[#000000] border border-[#C88A4B]/30 rounded-xl px-3 py-2.5 text-sm text-[#F0EAE1] focus:border-[#E5B880] outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#E5B880] uppercase block mb-1">Time</label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-[#000000] border border-[#C88A4B]/30 rounded-xl px-3 py-2.5 text-sm text-[#F0EAE1] focus:border-[#E5B880] outline-none"
                    >
                      <option value="08:00">08:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="17:00">05:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono text-[#E5B880] uppercase block mb-1">Guests</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full bg-[#000000] border border-[#C88A4B]/30 rounded-xl px-3 py-2.5 text-sm text-[#F0EAE1] focus:border-[#E5B880] outline-none"
                    >
                      <option value="1">1 Person (Solo Bar)</option>
                      <option value="2">2 Persons (Couple)</option>
                      <option value="4">4 Persons (Tasting Group)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#E5B880] uppercase block mb-1">Seating Area</label>
                    <select
                      value={seating}
                      onChange={(e) => setSeating(e.target.value)}
                      className="w-full bg-[#000000] border border-[#C88A4B]/30 rounded-xl px-3 py-2.5 text-sm text-[#F0EAE1] focus:border-[#E5B880] outline-none"
                    >
                      <option value="Espresso Bar">Copper Espresso Bar</option>
                      <option value="Cupping Room">Cupping Room</option>
                      <option value="Roastery Lounge">Roastery Lounge</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono text-[#E5B880] uppercase block mb-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Sophia Loren"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#000000] border border-[#C88A4B]/30 rounded-xl px-3 py-2.5 text-sm text-[#F0EAE1] focus:border-[#E5B880] outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-[#E5B880] uppercase block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#000000] border border-[#C88A4B]/30 rounded-xl px-3 py-2.5 text-sm text-[#F0EAE1] focus:border-[#E5B880] outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] hover:text-[#000000] font-semibold text-sm transition-colors duration-200 shadow-lg cursor-pointer border border-[#E5B880]/40 font-bold"
                >
                  Confirm Table Booking
                </button>

              </form>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
