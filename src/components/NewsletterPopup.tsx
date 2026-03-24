import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Gift } from 'lucide-react';

export default function NewsletterPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasClosed, setHasClosed] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasClosed) {
        setIsVisible(true);
      }
    };

    // Show after 10 seconds anyway if not closed
    const timer = setTimeout(() => {
      if (!hasClosed) setIsVisible(true);
    }, 10000);

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(timer);
    };
  }, [hasClosed]);

  const closePopup = () => {
    setIsVisible(false);
    setHasClosed(true);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-[2.5rem] shadow-2xl overflow-hidden max-w-lg w-full"
          >
            <button
              onClick={closePopup}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="p-10 text-center">
              <div className="bg-eco-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-eco-green-600">
                <Gift size={40} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">Wait! Don't Go Yet.</h3>
              <p className="text-slate-600 mb-8">
                Download our free <strong>"Climate Action Toolkit"</strong> and join 50,000+ activists making a real difference.
              </p>

              <form className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-eco-green-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={closePopup}
                  className="w-full bg-eco-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-eco-green-700 transition-all shadow-lg shadow-eco-green-900/20"
                >
                  Get My Free Toolkit
                </button>
                <p className="text-xs text-slate-400">We respect your privacy. Unsubscribe at any time.</p>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
