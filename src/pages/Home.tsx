import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import ProblemSection from '../components/ProblemSection';
import SolutionSection from '../components/SolutionSection';
import Campaigns from '../components/Campaigns';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <Stats />
      <ProblemSection />
      <SolutionSection />
      
      {/* How it works section */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-6">How It Works</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Simple steps to make a global impact.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: '01', title: 'Learn', desc: 'Understand the impact of your lifestyle and the science behind climate change.' },
              { step: '02', title: 'Act', desc: 'Join campaigns, reduce your footprint, and support verified green initiatives.' },
              { step: '03', title: 'Share', desc: 'Spread the word and inspire your community to join the movement.' }
            ].map((item, index) => (
              <div key={item.step} className="relative group">
                <div className="text-8xl font-black text-white/5 absolute -top-10 -left-4 group-hover:text-eco-green-500/10 transition-colors">
                  {item.step}
                </div>
                <div className="relative z-10">
                  <h4 className="text-2xl font-bold mb-4 text-eco-green-400">{item.title}</h4>
                  <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Campaigns />
      <Testimonials />
      <CTASection />
    </motion.div>
  );
}
