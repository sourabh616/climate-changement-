import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Target, Heart, Shield } from 'lucide-react';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8">Our Mission to Save the <span className="text-eco-green-600">Planet</span></h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            EcoAction was founded on a simple belief: that collective individual action is the most powerful force for environmental restoration. We bridge the gap between awareness and impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1550747528-cdb4592f13f8?auto=format&fit=crop&q=80&w=1000"
              alt="Team working"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-eco-green-100 p-3 rounded-xl text-eco-green-600">
                  <Target size={24} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">
                A world where every person has the tools and community support to live sustainably and contribute to a thriving, biodiverse Earth.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-eco-blue-100 p-3 rounded-xl text-eco-blue-500">
                  <Heart size={24} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Our Values</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Transparency, scientific integrity, and community empowerment. We ensure every dollar donated goes directly to verified impact.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Impact So Far</h2>
            <p className="text-slate-400">Numbers that tell our story of change.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Trees Planted', value: '1.2M+' },
              { label: 'Ocean Waste Removed', value: '500 Tons' },
              { label: 'Active Supporters', value: '50,000+' },
              { label: 'Carbon Offset', value: '250k Tons' }
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-5xl font-black text-eco-green-500 mb-2">{stat.value}</div>
                <div className="text-slate-400 font-bold uppercase tracking-wider text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
