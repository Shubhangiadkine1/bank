
import React, { useState, useEffect } from 'react';
import { HERO_SLIDES, TESTIMONIALS } from '../constants';

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1601597111158-2fcee27019ed?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1563013544-824ae14f4826?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=1600"
];

interface HomeProps {
  onSignUp: () => void;
  onExplore: () => void;
}

const Home: React.FC<HomeProps> = ({ onSignUp, onExplore }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section with Image Slider */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Slider */}
        <div className="absolute inset-0 z-0">
          {HERO_IMAGES.map((img, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img 
                src={img} 
                className="w-full h-full object-cover scale-105 animate-slow-zoom" 
                alt={`Slide ${idx}`} 
              />
              <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
            </div>
          ))}
        </div>

        {/* Side Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-6 z-30 p-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all hover:-translate-x-1 group hidden md:block"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button 
          onClick={nextSlide}
          className="absolute right-6 z-30 p-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all hover:translate-x-1 group hidden md:block"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Animated Glows */}
        <div className="absolute inset-0 opacity-40 z-1 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full blur-[120px] animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-indigo-300 text-sm font-bold mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Next-Gen Digital Banking
          </div>
          
          <div className="h-32 mb-6">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight drop-shadow-2xl">
              {HERO_SLIDES[currentSlide]}
            </h1>
          </div>
          
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 drop-shadow-md">
            Secure, intelligent, and seamless financial management for modern pioneers. 
            Join 2M+ users who trust Our Bank.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onSignUp}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-2xl shadow-indigo-500/40 hover:-translate-y-1"
            >
              Create Account
            </button>
            <button 
              onClick={onExplore}
              className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-8 py-4 rounded-2xl font-bold text-lg transition-all border border-white/10"
            >
              Explore Our Vision
            </button>
          </div>

          {/* Slider Indicators */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
            {HERO_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? 'w-8 bg-indigo-500' : 'w-4 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Partners Scroll */}
      <section className="py-12 bg-slate-900 overflow-hidden border-y border-white/5">
        <div className="flex whitespace-nowrap animate-scroll-logos gap-12 text-slate-500 font-bold uppercase tracking-widest text-sm opacity-50">
          {[...Array(10)].map((_, i) => (
            <React.Fragment key={i}>
              <span>Goldman Sachs</span>
              <span>JP Morgan</span>
              <span>Visa</span>
              <span>Mastercard</span>
              <span>Standard Chartered</span>
              <span>HSBC</span>
            </React.Fragment>
          ))}
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Trusted Worldwide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm transition-all hover:shadow-md hover:bg-white">
                <p className="text-slate-600 italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt={t.name} />
                  <div className="text-left">
                    <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs text-slate-500">© 2024 Our Bank Corporation. All rights reserved. FDIC Insured.</p>
        </div>
      </footer>

      <style>{`
        @keyframes scroll-logos {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-scroll-logos {
          animation: scroll-logos 40s linear infinite;
        }
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s linear infinite alternate;
        }
      `}</style>
    </div>
  );
};

export default Home;
