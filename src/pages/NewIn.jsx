import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Sparkles } from 'lucide-react';

const NewIn = ({ addToCart }) => {
  const newProducts = products.filter(p => p.isNew);

  return (
    <div className="bg-white min-h-screen">
      {/* Premium Header */}
      <section className="bg-gray-50 pt-20 pb-24 border-b border-gray-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-20 text-primary opacity-5 -translate-y-1/2 translate-x-1/2">
           <Sparkles size={400} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-6">
            Fresh Arrivals
          </div>
          <h1 className="text-5xl lg:text-7xl font-black text-gray-900 tracking-tighter mb-8">
            The <span className="text-primary italic">Next</span> Wave of Tech
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
            Discover the latest innovative gadgets and cutting-edge devices just launched at ElectroShop. Stay ahead of everyone else.
          </p>
        </div>
      </section>

      {/* Grid Area */}
      <section className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newProducts.map(product => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </section>

      {/* Feature Block */}
      <section className="section-container pt-0">
         <div className="bg-gray-900 rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-12 text-white">
            <div className="flex-1">
               <h2 className="text-4xl font-black mb-6 leading-tight">Can't find what you're looking for?</h2>
               <p className="text-gray-400 text-lg mb-8">New shipments arrive every week. Join our waitlist to be notified about specific product drops.</p>
               <button className="btn btn-primary px-10 py-4">Notify Me</button>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4 w-full">
               <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
                  <div className="text-3xl font-black text-primary mb-1">Weekly</div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">New Drops</div>
               </div>
               <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
                  <div className="text-3xl font-black text-primary mb-1">24h</div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Early Access</div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default NewIn;
