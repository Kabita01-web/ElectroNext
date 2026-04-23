import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Zap, Sparkles } from 'lucide-react';

const Sale = ({ addToCart }) => {
  const saleProducts = products.filter(p => p.isSale);

  return (
    <div className="bg-white min-h-screen">
      {/* Banner */}
      <section className="bg-primary pt-20 pb-24 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
           <Zap size={400} fill="currentColor" stroke="none" className="mx-auto" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 font-bold text-xs uppercase tracking-widest mb-6">
            Limited Time Offers
          </div>
          <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-8">Exclusive <span className="italic underline underline-offset-8">Tech Deals</span></h1>
          <p className="text-xl text-primary-light max-w-2xl mx-auto font-medium opacity-90 leading-relaxed">
            Upgrade your tech stack with premium electronics at unbeatable prices. Up to 40% OFF across top global brands.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {saleProducts.map(product => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </section>
      
      {/* FOMO Section */}
      <section className="bg-gray-50 py-20 border-y border-gray-100">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Offers End Soon!</h2>
            <div className="flex justify-center gap-8 md:gap-16">
               <div>
                  <div className="text-4xl font-black text-primary tracking-tighter">02</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">Days</div>
               </div>
               <div>
                  <div className="text-4xl font-black text-primary tracking-tighter">14</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">Hours</div>
               </div>
               <div>
                  <div className="text-4xl font-black text-primary tracking-tighter">45</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">Mins</div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Sale;
