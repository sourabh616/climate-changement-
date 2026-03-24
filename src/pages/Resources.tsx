import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Calendar, User, ArrowRight } from 'lucide-react';

const POSTS = [
  {
    id: '1',
    title: 'The Science of Carbon Sequestration',
    excerpt: 'How natural and technological solutions are helping us pull CO2 from the atmosphere.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800',
    author: 'Dr. Emily Rivers',
    date: 'March 15, 2026'
  },
  {
    id: '2',
    title: '10 Ways to Reduce Plastic at Home',
    excerpt: 'Simple, actionable steps you can take today to eliminate single-use plastics from your life.',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800',
    author: 'Mark Thompson',
    date: 'March 12, 2026'
  },
  {
    id: '3',
    title: 'The Future of Renewable Energy',
    excerpt: 'Exploring the latest breakthroughs in solar, wind, and geothermal power generation.',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800',
    author: 'Sarah Jenkins',
    date: 'March 10, 2026'
  }
];

export default function Blog() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">Resources & <span className="text-eco-green-600">Insights</span></h1>
            <p className="text-xl text-slate-600">
              Stay informed with the latest news, research, and guides on climate action.
            </p>
          </div>
          <div className="flex bg-white p-1 rounded-xl border border-slate-100 shadow-sm">
            <button className="px-6 py-2 bg-eco-green-600 text-white rounded-lg font-bold text-sm">All</button>
            <button className="px-6 py-2 text-slate-500 font-bold text-sm hover:text-eco-green-600">Guides</button>
            <button className="px-6 py-2 text-slate-500 font-bold text-sm hover:text-eco-green-600">Science</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-64 rounded-3xl overflow-hidden mb-6 shadow-lg">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  {post.date}
                </div>
                <div className="flex items-center gap-1">
                  <User size={14} />
                  {post.author}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-eco-green-600 transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-600 mb-6 line-clamp-2">
                {post.excerpt}
              </p>
              
              <div className="flex items-center gap-2 text-eco-green-600 font-bold group-hover:gap-3 transition-all">
                Read More <ArrowRight size={18} />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-20 p-12 bg-slate-900 rounded-[3rem] text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <BookOpen className="mx-auto text-eco-green-400 mb-6" size={48} />
            <h2 className="text-3xl font-bold mb-4">Want more insights?</h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">Subscribe to our monthly research digest and get the latest climate data delivered to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-white/10 border border-white/20 rounded-xl py-4 px-6 focus:outline-none focus:border-eco-green-500"
              />
              <button className="bg-eco-green-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-eco-green-700 transition-all">
                Join Digest
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
