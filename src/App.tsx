import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import NewsletterPopup from './components/NewsletterPopup';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import TakeAction from './pages/TakeAction';
import Resources from './pages/Resources';
import Donate from './pages/Donate';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <NewsletterPopup />
      <div className="min-h-screen flex flex-col font-sans selection:bg-eco-green-100 selection:text-eco-green-800">
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/take-action" element={<TakeAction />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
        
        {/* Sticky CTA Button for Mobile */}
        <div className="fixed bottom-6 right-6 z-40 md:hidden">
          <a
            href="/donate"
            className="bg-eco-green-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
          >
            <span className="sr-only">Donate</span>
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </a>
        </div>
      </div>
    </Router>
  );
}
