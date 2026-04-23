import React from 'react';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import ProductCard from '../components/ProductCard';
import ReviewSection from '../components/ReviewSection';
import Newsletter from '../components/Newsletter';
import { products } from '../data/products';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Target, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = ({ addToCart }) => {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="bg-white">
      <HeroSection />
      
      <CategorySection />

      {/* Featured Products */}
      <section className="section-container">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
               Featured Selections
            </h2>
            <p className="text-gray-500 font-medium">Explore some of our most popular and highly-rated premium electronics.</p>
          </div>
          <Link to="/products" className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all group">
            Explore All <ArrowRight size={20} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </section>

      {/* Sale Banner */}
      <section className="section-container">
         <div className="bg-primary rounded-[3rem] p-12 md:p-20 flex flex-col items-center text-center relative overflow-hidden text-white">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
               <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">
                 Unbeatable Gadget Sale is LIVE!
               </h2>
               <p className="text-xl md:text-2xl font-medium text-primary-light mb-10 max-w-2xl mx-auto opacity-90">
                 Save up to <span className="text-white font-black underline underline-offset-8 italic">40% OFF</span> on selected premium devices and accessories.
               </p>
               <Link to="/sale" className="bg-white text-primary btn px-12 py-5 text-xl hover:bg-primary-light">
                 Shop the Sale <Zap size={24} className="ml-2" />
               </Link>
            </motion.div>
         </div>
      </section>

      {/* New Arrivals */}
      <section className="section-container">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
               New Arrivals
            </h2>
            <p className="text-gray-500 font-medium">Be the first to get your hands on the latest technological breakthroughs.</p>
          </div>
          <Link to="/new-in" className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all group">
            Check All New Arrivals <ArrowRight size={20} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </section>

      {/* Short Commitment Grid */}
      <section className="section-container pt-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 flex flex-col items-center text-center group transition-all hover:bg-white hover:shadow-premium">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 transition-colors group-hover:bg-primary group-hover:text-white">
                   <Target size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">Prime Design</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Our products combine superior aesthetics with high functionality for your home and office.</p>
             </div>
             <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 flex flex-col items-center text-center group transition-all hover:bg-white hover:shadow-premium">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 transition-colors group-hover:bg-primary group-hover:text-white">
                   <ShieldCheck size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">Full Warranty</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Shop with absolute confidence with our comprehensive warranty coverage on all electronic devices.</p>
             </div>
             <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 flex flex-col items-center text-center group transition-all hover:bg-white hover:shadow-premium">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 transition-colors group-hover:bg-primary group-hover:text-white">
                   <Zap size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">Global Support</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Our technical experts are available 24/7 globally to ensure you have the best experience possible.</p>
             </div>
          </div>
      </section>

      <ReviewSection />
      
      <Newsletter />
    </div>
  );
};

export default Home;
