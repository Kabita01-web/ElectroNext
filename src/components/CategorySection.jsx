import React from "react";
import * as LucideIcons from "lucide-react";
import { motion as Motion } from "framer-motion";
import { categories } from "../data/products";

const CategorySection = () => {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-500 font-medium max-w-2xl mx-auto">
            Find exactly what you need with our curated collections of top-tier
            electronics.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category) => {
            const IconComponent = LucideIcons[category.icon];
            return (
              <Motion.div
                key={category.id}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-premium transition-all duration-300 text-center cursor-pointer group"
              >
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 mx-auto group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {IconComponent && <IconComponent size={32} />}
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
              </Motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
