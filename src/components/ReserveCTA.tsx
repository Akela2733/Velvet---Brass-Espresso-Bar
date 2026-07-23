import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { Calendar, Clock, Users, X, Check, Sparkles } from 'lucide-react';

interface ReserveCTAProps {
  isOpenModal: boolean;
  onCloseModal: () => void;
  onOpenModal: () => void;
}

export const ReserveCTA: React.FC<ReserveCTAProps> = ({
  isOpenModal,
  onCloseModal,
  onOpenModal,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Scroll Parallax Tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });
  const cardParallaxY = useTransform(smoothProgress, [0, 1], [40, -40]);
  const glowScale = useTransform(smoothProgress, [0, 1], [0.85, 1.2]);

  // Form State
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00');
  const [guests, setGuests] = useState('2');
  const [seating, setSeating] = useState('Espresso Bar');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  // Canvas Steam Particles Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || 800);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || 400);

    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      alpha: number;
      vy: number;
      vx: number;
    }> = [];

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 25 + 10,
        alpha: Math.random() * 0.15 + 0.05,
        vy: -(Math.random() * 0.4 + 0.2),
        vx: (Math.random() - 0.5) * 0.3,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        p.alpha -= 0.0004;

        if (p.y < -50 || p.alpha <= 0) {
          p.y = height + 20;
          p.x = Math.random() * width;
          p.alpha = Math.random() * 0.15 + 0.05;
        }

        ctx.beginPath();
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(237, 231, 221, ${p.alpha})`);
        grad.addColorStop(1, 'rgba(237, 231, 221, 0)');
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onCloseModal();
    }, 2000);
  };

  return (
    <section ref={containerRef} id="contact" className="py-28 bg-[#000000] relative overflow-hidden text-[#F0EAE1]">
      {/* Steam Particles Canvas */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Luminous Glow Parallax */}
      <motion.div
        style={{ scale: glowScale }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#E5B880]/15 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center space-y-8">
        
        {/* Badge & Headline */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#000000] border border-[#C88A4B]/40 text-xs font-mono text-[#C88A4B]">
            <Sparkles className="w-3.5 h-3.5 text-[#E5B880]" />
            <span>PRIVATE BAR RESERVATIONS</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-bold text-[#F0EAE1] leading-tight">
            Reserve Your <span className="italic font-normal text-[#C88A4B]">Tasting Experience</span>
          </h2>

          <p className="text-base sm:text-lg text-[#9A938A] max-w-xl mx-auto font-sans leading-relaxed">
            Experience 1-on-1 micro-lot cupping, tailored espresso extraction, and custom oat microfoam alchemy led by our master baristas.
          </p>
        </div>

        {/* CTA Card with Scroll Parallax Offset */}
        <motion.div style={{ y: cardParallaxY }} className="pt-4 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenModal}
            className="px-10 py-4 rounded-full bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] hover:text-[#000000] font-semibold text-base shadow-2xl hover:shadow-[#E5B880]/30 transition-all duration-300 flex items-center gap-3 cursor-pointer border border-[#E5B880]/40 font-bold"
          >
            <Calendar className="w-5 h-5 text-[#E5B880] group-hover:text-[#000000]" />
            <span>Contact & Reserve Now</span>
          </motion.button>
        </motion.div>

      </div>

      {/* Table Reservation Modal */}
      <AnimatePresence>
        {isOpenModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-[#000000] text-[#F0EAE1] border border-[#C88A4B]/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={onCloseModal}
                className="absolute top-6 right-6 text-[#9A938A] hover:text-[#F0EAE1] p-2 rounded-full bg-[#000000] border border-[#C88A4B]/30"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-display text-2xl font-bold text-[#F0EAE1] mb-1">
                Book A Tasting Bar Table
              </h3>
              <p className="text-xs text-[#9A938A] mb-6">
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
    </section>
  );
};
