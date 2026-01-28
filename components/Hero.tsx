import React from 'react';
import { ArrowRight, Search, TrendingUp, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-50 opacity-50 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-accent-50 opacity-40 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            المنصة الأولى لبيع وشراء <br />
            <span className="text-primary-600">الأعمال الرقمية</span> في السعودية
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 mb-10 leading-relaxed">
            منصة "السوق الرقمي" توفر لك بيئة آمنة وموثوقة لشراء المتاجر الإلكترونية، تطبيقات SaaS، والمدونات المربحة. انطلق في ريادة الأعمال اليوم.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={onCtaClick}
              className="w-full sm:w-auto px-8 py-4 bg-primary-600 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-primary-700 transition-all flex items-center justify-center gap-2"
            >
              تصفح السوق
              <ArrowRight size={20} className="mt-1" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-primary-700 border border-primary-200 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all">
              كيف يعمل؟
            </button>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-green-100 p-3 rounded-full text-green-600 mb-4">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-lg font-bold mb-2">مشاريع مربحة</h3>
              <p className="text-gray-500 text-sm">جميع المشاريع المعروضة تم التحقق من أرباحها ومقاييس أدائها بدقة.</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600 mb-4">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-lg font-bold mb-2">فحص نافي للجهالة</h3>
              <p className="text-gray-500 text-sm">نقوم بفحص كل أصل رقمي للتأكد من سلامة البيانات المالية والتقنية.</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-purple-100 p-3 rounded-full text-purple-600 mb-4">
                <Search size={28} />
              </div>
              <h3 className="text-lg font-bold mb-2">خيارات متنوعة</h3>
              <p className="text-gray-500 text-sm">من متاجر أمازون إلى تطبيقات الجوال، ستجد الفرصة المناسبة لك.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
