import React, { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { Filter, ChevronDown, SlidersHorizontal, Search } from 'lucide-react';

const Products = ({ addToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Featured');
  const [priceRange, setPriceRange] = useState(2000);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (searchQuery) {
      result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    result = result.filter(p => p.price <= priceRange);

    if (sortBy === 'Price Low to High') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price High to Low') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Newest') {
      result = [...result].sort((a, b) => (a.isNew ? -1 : 1));
    }

    return result;
  }, [selectedCategory, sortBy, priceRange, searchQuery]);

  return (
    <div className="bg-white min-h-screen pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Browse Our Collection</h1>
          <p className="text-gray-500 font-medium">Find the perfect tech for your professional and personal lifestyle.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 sticky top-28">
              <div className="flex items-center gap-2 mb-8 text-gray-900 font-extrabold text-lg">
                <SlidersHorizontal size={20} className="text-primary" />
                Filters
              </div>

              {/* Categories Filter */}
              <div className="mb-10">
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Category</h4>
                <div className="space-y-3">
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={`block text-sm font-bold w-full text-left transition-colors ${selectedCategory === 'All' ? 'text-primary' : 'text-gray-500 hover:text-primary'}`}
                  >
                    All Categories
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`block text-sm font-bold w-full text-left transition-colors ${selectedCategory === cat.name ? 'text-primary' : 'text-gray-500 hover:text-primary'}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-10">
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Max Price: ${priceRange}</h4>
                <input
                  type="range"
                  min="0"
                  max="2000"
                  step="50"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  <span>$0</span>
                  <span>$2k+</span>
                </div>
              </div>

              {/* Search in sidebar for mobile simplicity */}
              <div className="relative mt-8">
                <input 
                  type="text" 
                  placeholder="Quick search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pb-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none pr-10"
                />
                <Search className="absolute right-3 top-3.5 text-gray-400" size={18} />
              </div>
            </div>
          </aside>

          {/* Main Product Area */}
          <div className="flex-1">
            {/* Control Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-center bg-gray-50 px-6 py-4 rounded-2xl border border-gray-100 mb-8 gap-4">
              <span className="text-sm font-bold text-gray-500">
                Showing <span className="text-gray-900">{filteredProducts.length}</span> premium products
              </span>
              
              <div className="flex items-center gap-4">
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sort By:</span>
                 <select 
                   value={sortBy}
                   onChange={(e) => setSortBy(e.target.value)}
                   className="bg-transparent text-sm font-bold text-gray-900 focus:outline-none cursor-pointer"
                 >
                    <option>Featured</option>
                    <option>Price Low to High</option>
                    <option>Price High to Low</option>
                    <option>Newest</option>
                 </select>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} addToCart={addToCart} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
                 <Filter size={48} className="mx-auto text-gray-300 mb-4" />
                 <h3 className="text-xl font-bold text-gray-900 mb-2">No products match your criteria</h3>
                 <p className="text-gray-500">Try adjusting your filters or search terms.</p>
                 <button 
                  onClick={() => {setSelectedCategory('All'); setPriceRange(2000); setSearchQuery('');}}
                  className="mt-6 text-primary font-bold hover:underline"
                 >
                   Clear all filters
                 </button>
              </div>
            )}
            
            {/* Pagination Placeholder */}
            {filteredProducts.length > 0 && (
              <div className="mt-16 flex justify-center">
                 <button className="btn btn-outline px-12">Load More Products</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
