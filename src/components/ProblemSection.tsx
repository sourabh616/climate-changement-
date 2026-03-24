import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, CloudRain, ThermometerSun, Trash2 } from 'lucide-react';

const PROBLEMS = [
  {
    icon: ThermometerSun,
    title: 'Global Warming',
    description: 'Average global temperatures are rising at an unprecedented rate, causing extreme weather events.',
    color: 'text-orange-500',
    bg: 'bg-orange-50'
  },
  {
    icon: CloudRain,
    title: 'Rising Sea Levels',
    description: 'Melting polar ice caps threaten coastal communities and island nations worldwide.',
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    icon: Trash2,
    title: 'Plastic Pollution',
    description: 'Millions of tons of plastic enter our oceans every year, destroying marine ecosystems.',
    color: 'text-slate-500',
    bg: 'bg-slate-50'
  }
];

export default function ProblemSection() {
  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-red-600 font-bold text-sm uppercase tracking-widest mb-4">
            <AlertTriangle size={18} />
            <span>The Crisis</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
            Our Planet is Reaching a <span className="text-red-600">Tipping Point</span>
          </h2>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed">
            The evidence is undeniable. Human activity has accelerated environmental degradation to a point where natural cycles are breaking down. We are the first generation to feel the impact of climate change and the last that can do something about it.
          </p>
          
          <div className="space-y-6">
            {PROBLEMS.map((problem, index) => (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 p-6 rounded-2xl bg-white shadow-sm border border-slate-100"
              >
                <div className={`${problem.bg} ${problem.color} p-4 rounded-xl h-fit`}>
                  <problem.icon size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{problem.title}</h4>
                  <p className="text-slate-600">{problem.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1000"
              alt="Climate Impact"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating stats card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="absolute -bottom-10 -left-10 glass-morphism p-8 rounded-3xl shadow-2xl max-w-xs hidden md:block"
          >
            <p className="text-red-600 font-black text-4xl mb-2">1.5°C</p>
            <p className="text-slate-800 font-bold mb-2">The Critical Threshold</p>
            <p className="text-sm text-slate-600">Scientists warn that exceeding 1.5°C will lead to irreversible damage to our biosphere.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
