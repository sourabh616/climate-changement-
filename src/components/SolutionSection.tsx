import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Zap, Users, Recycle } from 'lucide-react';

const SOLUTIONS = [
  {
    icon: Leaf,
    title: 'Restore Nature',
    description: 'Protecting existing forests and planting billions of trees to absorb carbon naturally.',
    color: 'text-eco-green-600',
    bg: 'bg-eco-green-50'
  },
  {
    icon: Zap,
    title: 'Clean Energy',
    description: 'Transitioning the global power grid to 100% renewable sources like solar and wind.',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50'
  },
  {
    icon: Users,
    title: 'Community Action',
    description: 'Empowering local communities to build sustainable infrastructure and food systems.',
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    icon: Recycle,
    title: 'Circular Economy',
    description: 'Redesigning products and systems to eliminate waste and reuse resources indefinitely.',
    color: 'text-purple-600',
    bg: 'bg-purple-50'
  }
];

export default function SolutionSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">There is Still <span className="text-eco-green-600">Hope</span></h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We have the technology and the knowledge. What we need is the collective will to implement these solutions at scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SOLUTIONS.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-3xl border border-slate-100 hover:border-eco-green-200 hover:shadow-xl hover:shadow-eco-green-900/5 transition-all duration-300"
            >
              <div className={`${solution.bg} ${solution.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <solution.icon size={32} />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">{solution.title}</h4>
              <p className="text-slate-600 leading-relaxed">{solution.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
