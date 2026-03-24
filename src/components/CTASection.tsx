import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="eco-gradient rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-eco-blue-500/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
              Be Part of the <span className="text-eco-green-100 underline decoration-eco-green-300 underline-offset-8">Change</span>
            </h2>
            <p className="text-xl text-eco-green-50 mb-12 leading-relaxed">
              Every action counts. Whether you donate, volunteer, or simply share our mission, you are helping build a more sustainable world for future generations.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/donate"
                className="w-full sm:w-auto bg-white text-eco-green-700 px-10 py-5 rounded-2xl font-black text-xl hover:bg-eco-green-50 transition-all hover:scale-105 shadow-xl"
              >
                Donate Now
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-eco-green-800/30 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-eco-green-800/50 transition-all flex items-center justify-center gap-2"
              >
                Volunteer
                <ArrowRight size={24} />
              </Link>
            </div>

            <div className="mt-16 pt-12 border-t border-white/10">
              <p className="text-eco-green-100 font-bold mb-6">Stay updated with our newsletter</p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-eco-green-200" size={20} />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-white/10 border border-white/20 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-eco-green-200 focus:outline-none focus:bg-white/20 transition-all"
                  />
                </div>
                <button className="bg-eco-green-100 text-eco-green-800 px-8 py-4 rounded-xl font-bold hover:bg-white transition-all">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
