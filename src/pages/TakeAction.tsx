import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, CheckCircle2, Download, Share2 } from 'lucide-react';

export default function TakeAction() {
  const [pledgeCount, setPledgeCount] = useState(12432);
  const [hasPledged, setHasPledged] = useState(false);

  const handlePledge = () => {
    if (!hasPledged) {
      setPledgeCount(prev => prev + 1);
      setHasPledged(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">Take <span className="text-eco-green-600">Direct Action</span></h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Small changes lead to big results. Start your journey toward a more sustainable lifestyle today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <CheckCircle2 className="text-eco-green-500" />
                The Sustainability Pledge
              </h3>
              <p className="text-slate-600 mb-8">
                Commit to making three small changes this month: reducing single-use plastic, switching to a plant-based diet twice a week, and using public transport.
              </p>
              <div className="flex items-center justify-between p-6 bg-eco-green-50 rounded-2xl border border-eco-green-100">
                <div>
                  <p className="text-3xl font-black text-eco-green-800">{pledgeCount.toLocaleString()}</p>
                  <p className="text-sm text-eco-green-600 font-bold uppercase tracking-wider">People have pledged</p>
                </div>
                <button
                  onClick={handlePledge}
                  disabled={hasPledged}
                  className={`px-8 py-4 rounded-xl font-bold transition-all ${
                    hasPledged 
                    ? 'bg-eco-green-100 text-eco-green-600 cursor-default' 
                    : 'bg-eco-green-600 text-white hover:bg-eco-green-700 hover:scale-105'
                  }`}
                >
                  {hasPledged ? 'Pledge Taken!' : 'Take the Pledge'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900 p-8 rounded-3xl text-white">
                <Download className="text-eco-green-400 mb-6" size={32} />
                <h4 className="text-xl font-bold mb-4">Action Guide PDF</h4>
                <p className="text-slate-400 mb-6 text-sm">A comprehensive guide on reducing your household carbon footprint by 40%.</p>
                <button className="w-full bg-white/10 hover:bg-white/20 py-3 rounded-xl font-bold transition-colors">Download Now</button>
              </div>
              <div className="bg-eco-blue-500 p-8 rounded-3xl text-white">
                <Share2 className="text-white mb-6" size={32} />
                <h4 className="text-xl font-bold mb-4">Spread the Word</h4>
                <p className="text-white/80 mb-6 text-sm">Share our mission with your network and help us reach 100k activists.</p>
                <button className="w-full bg-white/20 hover:bg-white/30 py-3 rounded-xl font-bold transition-colors">Share Toolkit</button>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100 h-fit sticky top-32">
            <div className="bg-eco-green-50 p-4 rounded-2xl mb-6 flex items-center gap-3 text-eco-green-700 font-bold">
              <Calculator size={24} />
              Carbon Calculator
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-4">Estimate Your Impact</h4>
            <p className="text-slate-500 text-sm mb-8">Quickly calculate your annual CO2 emissions based on your daily habits.</p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Travel (km/week)</label>
                <input type="range" className="w-full accent-eco-green-600" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Diet Type</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-eco-green-500">
                  <option>Omnivore</option>
                  <option>Vegetarian</option>
                  <option>Vegan</option>
                </select>
              </div>
              <div className="pt-6 border-t border-slate-100">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-slate-500 text-sm font-bold">Estimated Footprint</span>
                  <span className="text-3xl font-black text-slate-900">4.2 <span className="text-sm">Tons</span></span>
                </div>
                <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors">Get Detailed Report</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
