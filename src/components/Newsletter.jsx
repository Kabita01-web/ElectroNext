import React from 'react';
import { Send } from 'lucide-react';

const Newsletter = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          {/* Decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="max-w-3xl relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              Stay ahead of the curve with our <span className="text-primary italic">Tech Newsletter</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl">
              Be the first to know about product launches, exclusive discounts, and specialized tech insights. No spam, just excellence.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your professional email"
                className="flex-grow px-8 py-5 rounded-2xl bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                required
              />
              <button
                type="submit"
                className="btn btn-primary px-10 py-5 text-lg flex items-center justify-center gap-2 group"
              >
                Subscribe
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
            
            <p className="mt-6 text-sm text-gray-500">
               By subscribing, you agree to our Privacy Policy and Terms of Service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
