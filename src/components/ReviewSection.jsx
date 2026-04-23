import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { reviews } from '../data/products';

const ReviewSection = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
             <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
               Trusted by Thousands of <span className="text-primary italic">Tech Enthusiasts</span>
             </h2>
             <p className="text-gray-500 font-medium leading-relaxed">
               Don't just take our word for it. Explore the experiences of our valued customers worldwide.
             </p>
          </div>
          <div className="flex gap-2">
            <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary cursor-pointer transition-all">
                <Star size={20} />
            </div>
            <div className="flex items-baseline gap-1">
               <span className="text-2xl font-bold text-gray-900">4.9/5</span>
               <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Global Rating</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm relative group hover:shadow-premium transition-all duration-300"
            >
              <div className="absolute top-10 right-10 text-primary/10 group-hover:text-primary transition-colors duration-500">
                <Quote size={40} fill="currentColor" />
              </div>
              
              <div className="flex items-center gap-1 text-yellow-400 mb-6">
                 {[...Array(5)].map((_, i) => (
                   <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} stroke={i < review.rating ? "none" : "currentColor"} />
                 ))}
              </div>
              
              <p className="text-gray-600 font-medium italic mb-8 relative z-10">
                "{review.comment}"
              </p>
              
              <div className="flex items-center gap-4">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20" />
                <div>
                   <h4 className="font-bold text-gray-900">{review.name}</h4>
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Verified Buyer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
