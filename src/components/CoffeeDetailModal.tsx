import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Check } from 'lucide-react';
import { CoffeeItem } from '../data/coffeeData';

interface CoffeeDetailModalProps {
  item: CoffeeItem | null;
  onClose: () => void;
  onAddToCart: (item: CoffeeItem, milk: string, sweetness: string) => void;
}

export const CoffeeDetailModal: React.FC<CoffeeDetailModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [selectedMilk, setSelectedMilk] = useState('Steamed Oat');
  const [selectedSweetness, setSelectedSweetness] = useState('Standard (1 Pump)');
  const [addedSuccess, setAddedSuccess] = useState(false);

  if (!item) return null;

  const milkOptions = ['Steamed Oat', 'Whole Microfoam', 'Almond', 'Macadamia'];
  const sweetnessOptions = ['Unsweetened', 'Standard (1 Pump)', 'Extra Copper Honey'];

  const handleAdd = () => {
    onAddToCart(item, selectedMilk, selectedSweetness);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0806]/85 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-[#0B0806] text-[#F0EAE1] border border-[#C88A4B]/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-[#9A938A] hover:text-[#F0EAE1] p-2 rounded-full bg-[#0B0806] border border-[#C88A4B]/30 z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Image */}
          <div className="relative h-48 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0806] via-[#0B0806]/40 to-transparent" />

            <div className="absolute bottom-4 left-6 sm:left-8 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#C88A4B] text-[#F0EAE1] text-xs font-mono font-bold border border-[#E5B880]/40">
                {item.volume}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#0B0806]/80 border border-[#C88A4B]/30 backdrop-blur-md text-[#9A938A] text-xs font-mono">
                {item.calories}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold text-[#F0EAE1]">{item.name}</h3>
                <span className="font-mono text-xl font-bold text-[#E5B880]">
                  ${item.price.toFixed(2)}
                </span>
              </div>
              <p className="text-xs font-mono text-[#C88A4B] mt-0.5">
                Origin: {item.origin} • Roast: {item.roastLevel}
              </p>
            </div>

            <p className="text-xs text-[#9A938A] leading-relaxed font-sans">
              {item.description}
            </p>

            {/* Flavor Notes */}
            <div className="flex flex-wrap gap-2 pt-1">
              {item.notes.map((note) => (
                <span
                  key={note}
                  className="px-2.5 py-1 rounded-full bg-[#0B0806] border border-[#C88A4B]/30 text-[10px] font-mono text-[#F0EAE1]"
                >
                  ✦ {note}
                </span>
              ))}
            </div>

            {/* Customization Options */}
            <div className="space-y-3 pt-2 border-t border-[#F0EAE1]/10">
              <div>
                <label className="text-xs font-mono text-[#9A938A] block mb-1.5">Milk Texture</label>
                <div className="grid grid-cols-2 gap-2">
                  {milkOptions.map((milk) => (
                    <button
                      key={milk}
                      onClick={() => setSelectedMilk(milk)}
                      className={`px-3 py-2 rounded-xl text-xs font-mono text-left transition-all ${
                        selectedMilk === milk
                          ? 'bg-[#C88A4B] text-[#F0EAE1] font-bold border border-[#E5B880]/40'
                          : 'bg-[#0B0806] text-[#9A938A] border border-[#C88A4B]/20 hover:border-[#C88A4B]/40'
                      }`}
                    >
                      {milk}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-[#9A938A] block mb-1.5">Sweetness</label>
                <div className="flex flex-wrap gap-2">
                  {sweetnessOptions.map((sweet) => (
                    <button
                      key={sweet}
                      onClick={() => setSelectedSweetness(sweet)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                        selectedSweetness === sweet
                          ? 'bg-[#C88A4B] text-[#F0EAE1] font-bold border border-[#E5B880]/40'
                          : 'bg-[#0B0806] text-[#9A938A] border border-[#C88A4B]/20 hover:border-[#C88A4B]/40'
                      }`}
                    >
                      {sweet}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Add to Cart CTA */}
            <button
              onClick={handleAdd}
              className="w-full mt-4 py-4 rounded-full bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] hover:text-[#0B0806] font-semibold text-sm transition-all duration-300 shadow-xl flex items-center justify-center gap-2 cursor-pointer border border-[#E5B880]/40 font-bold"
            >
              {addedSuccess ? (
                <div className="flex items-center gap-2 text-white">
                  <Check className="w-4 h-4" />
                  <span>Added To Order Bag</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-[#E5B880]" />
                  <span>Add To Order — ${(item.price).toFixed(2)}</span>
                </div>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
