import React, { useState } from 'react';
import { MapPin, Menu, X, Search, Phone } from 'lucide-react';
import { useLocation } from '../context/LocationContext';
import { Button } from './ui/button';

const Navbar = () => {
  const { location, openLocationModal } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'SERVICE', href: '#services' },
    { name: 'PRICING', href: '#pricing' },
    
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <nav className="bg-black shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Mr <span className="text-white">Finisher</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white font-medium hover:text-orange-500 transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Location & Search */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Location Display */}
            <button
              onClick={openLocationModal}
              className="flex items-center space-x-2 px-4 py-2 border-2 border-white rounded-full hover:bg-black transition-all duration-200 group"
            >
              <MapPin className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <p className="text-xs text-white">Location</p>
                <p className="text-sm font-semibold text-white truncate max-w-[120px]">
                  {location ? location.area : 'Select Location'}
                </p>
              </div>
            </button>

            {/* Contact Button */}
           {/* <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 transition-all duration-200 hover:scale-105">
              <Phone className="w-4 h-4 mr-2" />
              Contact
            </Button>*/}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white hover:text-orange-500 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Location Bar */}
        <div className="md:hidden pb-3">
          <button
            onClick={openLocationModal}
            className="flex items-center space-x-2 px-3 py-2 border-2 border-white rounded-full hover:bg-teal-500 transition-all w-full sm:w-auto"
          >
            <MapPin className="w-4 h-4 text-white" />
            <div className="text-left flex-1">
              <p className="text-xs text-white">Delivering to</p>
              <p className="text-sm font-semibold text-white">
                {location ? `${location.area}, ${location.city}` : 'Select your location'}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-gradient-to-b from-[#090C5D]/40 border-t  animate-in slide-in-from-top duration-200">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-3 px-4 text-white font-medium hover:bg-teal-50 rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button className="w-full bg-black  text-black">
              <Phone className="w-4 h-4 mr-2" />
              Contact Us
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;