import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X } from 'lucide-react';

const Navbar = ({ cartCount, isMenuOpen, setIsMenuOpen }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Sale', path: '/sale' },
    { name: 'New In', path: '/new-in' },
    { name: 'Our Commitment', path: '/our-commitment' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-extrabold tracking-tighter text-gray-900">
              Electro<span className="text-primary">Shop</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors duration-200 ${
                  isActive(link.path) ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-5">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-gray-600 hover:text-primary transition-colors"
            >
              <Search size={22} />
            </button>
            <div className="hidden sm:flex items-center space-x-5">
              <button className="p-2 text-gray-600 hover:text-primary transition-colors">
                <Heart size={22} />
              </button>
              <button className="p-2 text-gray-600 hover:text-primary transition-colors">
                <User size={22} />
              </button>
            </div>
            <button className="p-2 text-gray-600 hover:text-primary transition-colors relative">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-primary rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-primary transition-colors"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-2 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                isActive(link.path) ? 'bg-primary-light text-primary' : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex justify-around border-t border-gray-100">
             <button className="p-3 text-gray-600"><Heart size={24} /></button>
             <button className="p-3 text-gray-600"><User size={24} /></button>
          </div>
        </div>
      )}

      {/* Search Overlay Placeholder */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-100 p-4 shadow-lg animate-in fade-in zoom-in-95 duration-200">
          <div className="max-w-3xl mx-auto flex items-center bg-gray-50 rounded-2xl px-4 py-2 border border-gray-100">
             <Search size={20} className="text-gray-400 mr-2" />
             <input 
              type="text" 
              placeholder="Search for premium electronics..." 
              className="bg-transparent border-none focus:ring-0 w-full text-sm font-medium h-10"
              autoFocus
             />
             <button onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
