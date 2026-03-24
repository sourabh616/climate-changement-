import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ShieldCheck, CreditCard, Smartphone, ArrowRight } from 'lucide-react';

export default function Donate() {
  const [amount, setAmount] = useState('50');
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('monthly');

  const amounts = ['10', '25', '50', '100', '250'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 bg-eco-green-50 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8">Your Support <span className="text-eco-green-600">Saves</span> Lives</h1>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed">
            100% of your donation goes directly to verified environmental projects. We are a non-profit organization dedicated to maximum impact and full transparency.
          </p>
          
          <div className="space-y-8">
            {[
              { title: 'Verified Projects', desc: 'Every project is vetted by our panel of environmental scientists.' },
              { title: 'Tax Deductible', desc: 'Receive an official receipt for your tax records immediately.' },
              { title: 'Real-time Tracking', desc: 'See exactly where your money goes with our impact dashboard.' }
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="bg-white p-2 rounded-lg shadow-sm h-fit">
                  <ShieldCheck className="text-eco-green-600" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{item.title}</h4>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100">
          <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
            <button
              onClick={() => setFrequency('monthly')}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${frequency === 'monthly' ? 'bg-white text-eco-green-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setFrequency('once')}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${frequency === 'once' ? 'bg-white text-eco-green-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              One-time
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {amounts.map((amt) => (
              <button
                key={amt}
                onClick={() => setAmount(amt)}
                className={`py-4 rounded-2xl font-black text-xl transition-all border-2 ${amount === amt ? 'bg-eco-green-50 border-eco-green-600 text-eco-green-700' : 'bg-white border-slate-100 text-slate-400 hover:border-eco-green-200'}`}
              >
                ${amt}
              </button>
            ))}
            <div className="relative col-span-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input
                type="text"
                placeholder="Other"
                className="w-full h-full py-4 pl-8 pr-4 rounded-2xl border-2 border-slate-100 focus:outline-none focus:border-eco-green-600 font-bold text-slate-700"
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-slate-800 transition-all">
              <CreditCard size={24} />
              Donate with Card
            </button>
            <button className="w-full bg-eco-blue-500 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-eco-blue-600 transition-all">
              <Smartphone size={24} />
              Donate with Apple Pay
            </button>
          </div>

          <p className="text-center text-slate-400 text-sm">
            By donating, you agree to our <a href="#" className="underline">Terms of Service</a>.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
