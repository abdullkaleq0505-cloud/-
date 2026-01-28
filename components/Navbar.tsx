import React, { useState } from 'react';
import { Menu, X, Globe, BarChart3, ShoppingBag, DollarSign } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'marketplace', label: 'السوق', icon: ShoppingBag },
    { id: 'valuation', label: 'قيم عملك', icon: BarChart3 },
    { id: 'sell', label: 'بع عملك', icon: DollarSign },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('home')}
              className="flex-shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <div className="bg-primary-600 text-white p-2 rounded-lg">
                <Globe size={24} />
              </div>
              <span className="font-bold text-xl text-primary-900">السوق الرقمي</span>
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
            <button className="bg-primary-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-primary-700 transition-colors shadow-sm hover:shadow-md">
              تسجيل الدخول
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center gap-3 px-3 py-3 rounded-md text-base font-medium ${
                  currentPage === item.id
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
            <div className="pt-4 pb-2">
              <button className="w-full bg-primary-600 text-white px-5 py-3 rounded-lg text-center font-bold">
                تسجيل الدخول
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
