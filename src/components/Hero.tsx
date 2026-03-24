import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Globe, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000"
          alt="Nature Landscape"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-eco-green-500/20 backdrop-blur-sm border border-eco-green-500/30 text-eco-green-100 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Globe className="w-4 h-4" />
            <span>Join 50,000+ activists worldwide</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Act Now for a <span className="text-eco-green-500">Sustainable</span> Future
          </h1>
          
          <p className="text-xl text-slate-200 mb-10 max-w-xl leading-relaxed">
            The climate crisis is urgent, but hope is not lost. Join the global movement to restore our planet through direct action and community-driven solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/take-action"
              className="bg-eco-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-eco-green-700 transition-all hover:scale-105 shadow-xl shadow-eco-green-900/20"
            >
              Join the Movement
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/donate"
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
            >
              Take Action Now
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-6 text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-eco-green-500 w-5 h-5" />
              <span className="text-sm">Verified Impact</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-eco-green-500 w-5 h-5" />
              <span className="text-sm">100% Transparent</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
            <img
              src="https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&q=80&w=800"
              alt="Eco Action"
              className="w-full aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 right-6 glass-morphism p-6 rounded-2xl">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Current Impact</p>
                  <h3 className="text-2xl font-bold text-slate-900">654,320 Trees</h3>
                </div>
                <div className="text-eco-green-600 font-bold text-sm">
                  +12% this month
                </div>
              </div>
              <div className="mt-4 h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '65%' }}
                  transition={{ duration: 2, delay: 1 }}
                  className="h-full bg-eco-green-500"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
