import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Plus, Minus, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CoffeeItem } from '../data/coffeeData';

export interface CartEntry {
  item: CoffeeItem;
  quantity: number;
  milk?: string;
  sweetness?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartEntries: CartEntry[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartEntries,
  onUpdateQuantity,
  onClearCart,
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = cartEntries.reduce(
    (acc, entry) => acc + entry.item.price * entry.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      setTimeout(() => {
        setOrderComplete(false);
        onClearCart();
        onClose();
      }, 3000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B0806]/85 backdrop-blur-sm"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md bg-[#0B0806] text-[#F0EAE1] h-full shadow-2xl flex flex-col z-10 border-l border-[#C88A4B]/35"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#F0EAE1]/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-[#C88A4B] text-[#F0EAE1] border border-[#E5B880]/40">
                  <ShoppingBag className="w-5 h-5 text-[#E5B880]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#F0EAE1]">Your Coffee Bag</h3>
                  <span className="text-xs font-mono text-[#C88A4B]">
                    {cartEntries.length} {cartEntries.length === 1 ? 'item' : 'items'} selected
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full bg-[#0B0806] border border-[#C88A4B]/30 text-[#9A938A] hover:text-[#F0EAE1]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {orderComplete ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-600/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-[#F0EAE1]">Order Sent to Bar!</h4>
                  <p className="text-xs text-[#9A938A] max-w-xs mx-auto">
                    Your single-origin coffee is being freshly ground and extracted. Pickup counter #4.
                  </p>
                </div>
              ) : cartEntries.length === 0 ? (
                <div className="py-20 text-center space-y-3 text-[#9A938A]">
                  <ShoppingBag className="w-12 h-12 mx-auto stroke-1 text-[#C88A4B]" />
                  <p className="text-sm font-mono">Your order bag is currently empty.</p>
                  <button
                    onClick={onClose}
                    className="mt-2 px-5 py-2 rounded-full bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] hover:text-[#0B0806] text-xs font-semibold transition-colors border border-[#E5B880]/40 font-bold"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                cartEntries.map((entry) => (
                  <div
                    key={entry.item.id}
                    className="p-4 rounded-2xl bg-[#0B0806] border border-[#C88A4B]/30 flex items-center gap-4"
                  >
                    <img
                      src={entry.item.topDownImage}
                      alt={entry.item.name}
                      className="w-14 h-14 rounded-full object-cover border border-[#C88A4B]/40"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="font-display font-bold text-sm text-[#F0EAE1] truncate">
                        {entry.item.name}
                      </h4>
                      <p className="text-[11px] font-mono text-[#C88A4B]">
                        {entry.milk} • {entry.sweetness}
                      </p>
                      <span className="text-xs font-mono text-[#F0EAE1] block font-bold mt-1">
                        ${(entry.item.price * entry.quantity).toFixed(2)}
                      </span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 bg-[#0B0806] p-1 rounded-full border border-[#C88A4B]/30">
                      <button
                        onClick={() => onUpdateQuantity(entry.item.id, -1)}
                        className="p-1 text-[#9A938A] hover:text-[#F0EAE1]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-mono font-bold w-4 text-center text-[#F0EAE1]">
                        {entry.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(entry.item.id, 1)}
                        className="p-1 text-[#9A938A] hover:text-[#F0EAE1]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cartEntries.length > 0 && !orderComplete && (
              <div className="p-6 bg-[#0B0806] border-t border-[#C88A4B]/30 space-y-4">
                <div className="space-y-1.5 text-xs font-mono text-[#9A938A]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-[#F0EAE1]">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Tax (8%)</span>
                    <span className="text-[#F0EAE1]">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-[#F0EAE1] pt-2 border-t border-[#F0EAE1]/10">
                    <span>Total Order</span>
                    <span className="text-[#E5B880]">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-4 rounded-full bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] hover:text-[#0B0806] font-semibold text-sm transition-all duration-300 shadow-xl flex items-center justify-center gap-2 cursor-pointer border border-[#E5B880]/40 disabled:opacity-50 font-bold"
                >
                  {isCheckingOut ? (
                    <span className="animate-pulse font-mono">Transmitting Order to Bar...</span>
                  ) : (
                    <>
                      <span>Place Artisanal Order</span>
                      <ArrowRight className="w-4 h-4 text-[#E5B880]" />
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
