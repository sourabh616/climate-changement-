import React from 'react';
import { motion } from 'motion/react';
import { CAMPAIGNS } from '../constants';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Campaigns() {
  return (
    <section className="py-24 px-6 bg-eco-green-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Campaigns</h2>
            <p className="text-lg text-slate-600">
              Directly fund verified projects that are making a measurable difference in the fight against climate change.
            </p>
          </div>
          <Link to="/take-action" className="text-eco-green-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Campaigns <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CAMPAIGNS.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 flex flex-col"
            >
              <div className="relative h-64">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-eco-green-700 uppercase tracking-wider">
                  {campaign.category}
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">{campaign.title}</h4>
                <p className="text-slate-600 mb-6 flex-1">{campaign.description}</p>
                
                <div className="mb-6">
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-slate-500">Raised: ${campaign.current.toLocaleString()}</span>
                    <span className="text-eco-green-600">{Math.round((campaign.current / campaign.goal) * 100)}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(campaign.current / campaign.goal) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-eco-green-500"
                    />
                  </div>
                </div>

                <Link
                  to="/donate"
                  className="w-full bg-eco-green-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-eco-green-700 transition-colors"
                >
                  <Heart size={18} />
                  Support Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
