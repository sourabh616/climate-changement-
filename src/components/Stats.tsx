import React from 'react';
import { motion } from 'motion/react';
import { CLIMATE_STATS } from '../constants';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function Stats() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The Reality in Numbers</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Climate change isn't just a prediction—it's happening now. These metrics represent the urgent need for collective action.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CLIMATE_STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="p-8 rounded-3xl bg-eco-green-50 border border-eco-green-100 relative overflow-hidden group"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-500 font-bold text-sm uppercase tracking-wider">{stat.label}</span>
                  {stat.trend === 'up' ? (
                    <TrendingUp className="text-red-500 w-5 h-5" />
                  ) : (
                    <TrendingDown className="text-eco-green-600 w-5 h-5" />
                  )}
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-black text-eco-green-800">{stat.value}</span>
                  <span className="text-xl font-bold text-eco-green-600">{stat.unit}</span>
                </div>
                <p className="text-slate-600 text-sm">{stat.description}</p>
              </div>
              
              {/* Decorative background element */}
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <TrendingUp size={120} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
