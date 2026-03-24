import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Twitter, Instagram, Github, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <Leaf className="text-eco-green-500 w-8 h-8" />
            <span className="text-2xl font-bold text-white">EcoAction</span>
          </Link>
          <p className="text-slate-400 mb-6">
            Empowering individuals and communities to take direct action against climate change through awareness, funding, and local initiatives.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-eco-green-500 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-eco-green-500 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-eco-green-500 transition-colors"><Github size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link to="/about" className="hover:text-eco-green-500 transition-colors">Our Mission</Link></li>
            <li><Link to="/take-action" className="hover:text-eco-green-500 transition-colors">Take Action</Link></li>
            <li><Link to="/resources" className="hover:text-eco-green-500 transition-colors">Resources</Link></li>
            <li><Link to="/donate" className="hover:text-eco-green-500 transition-colors">Donate</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Support</h4>
          <ul className="space-y-4">
            <li><Link to="/contact" className="hover:text-eco-green-500 transition-colors">Contact Us</Link></li>
            <li><a href="#" className="hover:text-eco-green-500 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-eco-green-500 transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-eco-green-500 transition-colors">Cookie Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Newsletter</h4>
          <p className="text-slate-400 mb-4 text-sm">Get weekly updates on climate action and impact.</p>
          <form className="relative">
            <input
              type="email"
              placeholder="Your email"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:border-eco-green-500 transition-colors"
            />
            <button className="absolute right-2 top-2 bg-eco-green-600 text-white p-1.5 rounded-md hover:bg-eco-green-700 transition-colors">
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} EcoAction Initiative. All rights reserved.</p>
      </div>
    </footer>
  );
}
