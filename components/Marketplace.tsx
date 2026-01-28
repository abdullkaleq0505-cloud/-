import React, { useState, useMemo } from 'react';
import { MOCK_LISTINGS } from '../constants';
import ListingCard from './ListingCard';
import { Listing, BusinessModel } from '../types';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

interface MarketplaceProps {
  onListingClick: (listing: Listing) => void;
}

const Marketplace: React.FC<MarketplaceProps> = ({ onListingClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModel, setSelectedModel] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(2000000); // Max price filter

  const filteredListings = useMemo(() => {
    return MOCK_LISTINGS.filter(listing => {
      const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            listing.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesModel = selectedModel === 'All' || listing.model === selectedModel;
      const matchesPrice = listing.price <= priceRange;

      return matchesSearch && matchesModel && matchesPrice;
    });
  }, [searchTerm, selectedModel, priceRange]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 min-h-screen">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">سوق الأعمال النشطة</h2>
        
        {/* Search & Filter Bar */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 space-y-6 md:space-y-0 md:flex md:items-center md:justify-between gap-6">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="ابحث عن مشروع..."
              className="block w-full pr-10 pl-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 items-center">
            
            {/* Model Select */}
            <div className="relative w-full md:w-48">
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="block w-full pl-10 pr-4 py-3 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-xl border bg-white appearance-none cursor-pointer"
              >
                <option value="All">كل الأنواع</option>
                {Object.values(BusinessModel).map((model) => (
                  <option key={model} value={model}>{model}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-4 w-4 text-gray-400" />
              </div>
            </div>

            {/* Price Range */}
            <div className="w-full md:w-64">
               <div className="flex justify-between text-xs text-gray-500 mb-1">
                 <span>الحد الأقصى للسعر</span>
                 <span>{new Intl.NumberFormat('en-US').format(priceRange)} SAR</span>
               </div>
               <input 
                 type="range" 
                 min="10000" 
                 max="5000000" 
                 step="50000"
                 value={priceRange}
                 onChange={(e) => setPriceRange(Number(e.target.value))}
                 className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
               />
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredListings.map(listing => (
            <ListingCard 
              key={listing.id} 
              listing={listing} 
              onClick={onListingClick} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
          <SlidersHorizontal className="mx-auto h-12 w-12 text-gray-300 mb-4" />
          <h3 className="mt-2 text-lg font-medium text-gray-900">لا توجد نتائج</h3>
          <p className="mt-1 text-sm text-gray-500">حاول تغيير معايير البحث أو الفلاتر.</p>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
