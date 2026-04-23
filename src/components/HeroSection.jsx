import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-20 lg:pt-20 lg:pb-32">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-6"
            >
              <Sparkles size={14} />
              The Future of Electronics is Here
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tighter mb-8"
            >
              Experience <span className="text-primary italic">Innovation</span> Like Never Before
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
               Step into a world of high-performance gadgets and masterfully designed electronics. Your journey to the cutting edge of technology starts at ElectroShop.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link to="/products" className="btn btn-primary w-full sm:w-auto px-10 py-4 text-lg">
                Shop Now <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link to="/new-in" className="btn btn-outline w-full sm:w-auto px-10 py-4 text-lg">
                View New Arrivals
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-16 grid grid-cols-3 gap-8 border-t border-gray-100 pt-10"
            >
              <div>
                <div className="text-2xl font-black text-gray-900">50k+</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Happy Clients</div>
              </div>
              <div>
                <div className="text-2xl font-black text-gray-900">200+</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Premium Brands</div>
              </div>
              <div>
                <div className="text-2xl font-black text-gray-900">24/7</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Expert Support</div>
              </div>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 relative"
          >
            <div className="relative z-10 w-full aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=800"
                alt="Tech Stack"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 z-20 bg-white p-6 rounded-2xl shadow-premium border border-gray-50 flex items-center gap-4"
            >
               <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                 <Sparkles size={24} />
               </div>
               <div>
                  <div className="text-sm font-bold text-gray-900 line-clamp-1">MacBook Pro M3</div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">New Arrival</div>
               </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
