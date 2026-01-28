import React from 'react';
import { Listing } from '../types';
import { Clock, TrendingUp, DollarSign, MapPin } from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
  onClick: (listing: Listing) => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, onClick }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div 
      onClick={() => onClick(listing)}
      className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={listing.imageUrl} 
          alt={listing.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-700 shadow-sm border border-primary-100">
          {listing.model}
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
           <span className="text-white text-sm font-medium flex items-center gap-1">
             <MapPin size={14} /> {listing.location}
           </span>
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 leading-tight group-hover:text-primary-600 transition-colors">
          {listing.title}
        </h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">
          {listing.shortDescription}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-4 py-4 border-t border-gray-100">
          <div className="flex flex-col">
             <span className="text-xs text-gray-400 mb-1 flex items-center gap-1">
               <TrendingUp size={12} /> صافي الربح الشهري
             </span>
             <span className="font-bold text-green-600 text-lg">{formatCurrency(listing.monthlyNetProfit)}</span>
          </div>
          <div className="flex flex-col">
             <span className="text-xs text-gray-400 mb-1 flex items-center gap-1">
               <Clock size={12} /> عمر المشروع
             </span>
             <span className="font-bold text-gray-800 text-lg">{listing.ageInMonths} شهر</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2">
          <div>
            <span className="text-xs text-gray-400 block mb-1">السعر المطلوب</span>
            <span className="text-xl font-extrabold text-primary-700">{formatCurrency(listing.price)}</span>
          </div>
          <div className="bg-primary-50 text-primary-700 px-3 py-1 rounded-lg text-sm font-bold">
            {listing.multiple}x
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
