import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marketplace from './components/Marketplace';
import ListingDetails from './components/ListingDetails';
import ValuationTool from './components/ValuationTool';
import { Listing } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleListingClick = (listing: Listing) => {
    setSelectedListing(listing);
    setCurrentPage('details');
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onCtaClick={() => handleNavigate('marketplace')} />
            <div className="bg-gray-50 py-12">
               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
                 <h2 className="text-3xl font-bold text-gray-900">أحدث الفرص الاستثمارية</h2>
               </div>
               <Marketplace onListingClick={handleListingClick} />
            </div>
            {/* CTA Section */}
            <div className="bg-primary-900 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">هل لديك مشروع رقمي ناجح؟</h2>
                <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
                  انضم إلى آلاف رواد الأعمال الذين باعوا مشاريعهم عبر منصتنا. احصل على تقييم مجاني وعرض لآلاف المشترين الجادين.
                </p>
                <button 
                  onClick={() => handleNavigate('valuation')}
                  className="bg-accent-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-accent-600 transition-all shadow-lg"
                >
                  احصل على تقييم مجاني
                </button>
              </div>
            </div>
          </>
        );
      case 'marketplace':
        return <Marketplace onListingClick={handleListingClick} />;
      case 'details':
        return selectedListing ? (
          <ListingDetails 
            listing={selectedListing} 
            onBack={() => handleNavigate('marketplace')} 
          />
        ) : (
          <Marketplace onListingClick={handleListingClick} />
        );
      case 'valuation':
        return <ValuationTool />;
      case 'sell':
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl w-full text-center">
                    <h2 className="text-2xl font-bold mb-4">قريباً..</h2>
                    <p className="text-gray-500 mb-6">نحن نعمل على تطوير بوابة البائعين المتكاملة. يمكنك حالياً استخدام أداة التقييم لمعرفة قيمة مشروعك.</p>
                    <button 
                        onClick={() => handleNavigate('valuation')}
                        className="bg-primary-600 text-white px-6 py-3 rounded-lg font-bold"
                    >
                        الذهاب لأداة التقييم
                    </button>
                </div>
            </div>
        );
      default:
        return <Hero onCtaClick={() => handleNavigate('marketplace')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      
      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white text-xl font-bold mb-4">السوق الرقمي</h3>
            <p className="text-sm leading-relaxed max-w-sm">
              المنصة الرائدة في المملكة العربية السعودية لبيع وشراء الأصول الرقمية. نربط رواد الأعمال بالمستثمرين الجادين في بيئة آمنة وموثوقة.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => handleNavigate('marketplace')} className="hover:text-white transition-colors">تصفح السوق</button></li>
              <li><button onClick={() => handleNavigate('valuation')} className="hover:text-white transition-colors">قيم مشروعك</button></li>
              <li><button className="hover:text-white transition-colors">قصص نجاح</button></li>
              <li><button className="hover:text-white transition-colors">المدونة</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">تواصل معنا</h4>
            <ul className="space-y-2 text-sm">
              <li>الرياض، المملكة العربية السعودية</li>
              <li>support@souqdigital.sa</li>
              <li>+966 50 000 0000</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-sm">
          &copy; {new Date().getFullYear()} السوق الرقمي. جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  );
};

export default App;
