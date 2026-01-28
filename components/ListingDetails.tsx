import React from 'react';
import { Listing } from '../types';
import { ArrowRight, CheckCircle, BarChart2, Globe, Shield, UserCheck } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface ListingDetailsProps {
  listing: Listing;
  onBack: () => void;
}

const ListingDetails: React.FC<ListingDetailsProps> = ({ listing, onBack }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <button 
        onClick={onBack}
        className="flex items-center text-gray-500 hover:text-primary-600 mb-6 transition-colors"
      >
        <ArrowRight size={20} className="ml-2" />
        العودة للسوق
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="h-64 sm:h-80 w-full relative">
               <img src={listing.imageUrl} alt={listing.title} className="w-full h-full object-cover" />
               <div className="absolute top-4 right-4 flex gap-2">
                 <span className="bg-white/90 backdrop-blur px-4 py-2 rounded-full font-bold text-primary-700 shadow-md">
                   {listing.model}
                 </span>
                 <span className="bg-accent-500 text-white px-4 py-2 rounded-full font-bold shadow-md">
                   {listing.status === 'Active' ? 'نشط' : listing.status}
                 </span>
               </div>
            </div>
            
            <div className="p-6 sm:p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{listing.title}</h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">{listing.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <CheckCircle className="text-green-500" size={20} />
                    أبرز المميزات
                  </h3>
                  <ul className="space-y-2">
                    {listing.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-600 text-sm">
                        <span className="text-primary-400 mt-1">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Globe className="text-blue-500" size={20} />
                    تفاصيل الأصل
                  </h3>
                   <div className="space-y-3 text-sm">
                     <div className="flex justify-between">
                       <span className="text-gray-500">القطاع</span>
                       <span className="font-medium">{listing.niche}</span>
                     </div>
                     <div className="flex justify-between">
                       <span className="text-gray-500">الموقع</span>
                       <span className="font-medium">{listing.location}</span>
                     </div>
                     <div className="flex justify-between">
                       <span className="text-gray-500">تاريخ الإنشاء</span>
                       <span className="font-medium">{listing.ageInMonths} شهر</span>
                     </div>
                   </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
                   <BarChart2 className="text-primary-600" />
                   الأداء المالي (آخر 6 أشهر)
                </h3>
                <div className="h-80 w-full" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={listing.metrics}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        formatter={(value) => [`${value} SAR`, '']}
                      />
                      <Legend />
                      <Bar dataKey="revenue" name="الإيرادات" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="profit" name="الربح الصافي" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-lg border border-primary-100 p-6 sticky top-24">
            <div className="text-center mb-6">
              <span className="text-gray-500 text-sm">السعر المطلوب</span>
              <div className="text-4xl font-extrabold text-primary-700 mt-1">
                {formatCurrency(listing.price)}
              </div>
              <div className="text-sm text-green-600 font-medium mt-2 bg-green-50 inline-block px-3 py-1 rounded-full">
                {listing.multiple}x مضاعف الربح الشهري
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">صافي الربح الشهري</span>
                <span className="font-bold text-gray-900">{formatCurrency(listing.monthlyNetProfit)}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">الإيرادات الشهرية</span>
                <span className="font-bold text-gray-900">{formatCurrency(listing.monthlyRevenue)}</span>
              </div>
            </div>

            <button className="w-full bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all mb-3 text-lg">
              فتح الصفقة (إيداع)
            </button>
            <button className="w-full bg-white border-2 border-primary-100 text-primary-700 font-bold py-3 rounded-xl hover:bg-primary-50 transition-all">
              تواصل مع الوسيط
            </button>

            <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <Shield className="text-green-500" size={18} />
                <span>عملية بيع آمنة ومحمية بالكامل</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <UserCheck className="text-primary-500" size={18} />
                <span>تم التحقق من هوية البائع</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetails;
