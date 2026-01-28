import React, { useState } from 'react';
import { BusinessModel, ValuationRequest, ValuationResponse } from '../types';
import { getAIValuation } from '../services/geminiService';
import { Calculator, Sparkles, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';

const ValuationTool: React.FC = () => {
  const [formData, setFormData] = useState<ValuationRequest>({
    businessType: BusinessModel.ECOMMERCE,
    monthlyRevenue: 0,
    monthlyProfit: 0,
    ageYears: 1,
    description: ''
  });
  
  const [result, setResult] = useState<ValuationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'monthlyRevenue' || name === 'monthlyProfit' || name === 'ageYears' ? Number(value) : value
    }));
  };

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await getAIValuation(formData);
      setResult(data);
    } catch (err) {
      setError("حدث خطأ أثناء الاتصال بخدمة الذكاء الاصطناعي. يرجى المحاولة لاحقاً.");
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-purple-100 text-purple-600 rounded-full mb-4">
           <Sparkles size={24} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">أداة تقييم الأعمال الذكية</h2>
        <p className="text-gray-500">استخدم الذكاء الاصطناعي للحصول على تقدير فوري لقيمة مشروعك الرقمي بناءً على معطيات السوق السعودي.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Form Side */}
          <div className="p-8 border-l border-gray-100">
            <form onSubmit={handleCalculate} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">نوع العمل</label>
                <select 
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                >
                  {Object.values(BusinessModel).map(model => (
                    <option key={model} value={model}>{model}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الإيراد الشهري (SAR)</label>
                  <input 
                    type="number"
                    name="monthlyRevenue"
                    value={formData.monthlyRevenue || ''}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="0"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">صافي الربح (SAR)</label>
                  <input 
                    type="number"
                    name="monthlyProfit"
                    value={formData.monthlyProfit || ''}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="0"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">عمر المشروع (سنوات)</label>
                <input 
                  type="number"
                  name="ageYears"
                  step="0.1"
                  value={formData.ageYears || ''}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none"
                  placeholder="1.5"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">وصف مختصر</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none"
                  placeholder="مثال: متجر دروب شيبينغ متخصص في ادوات القهوة..."
                  required
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Calculator size={20} />}
                {loading ? 'جاري التحليل...' : 'احسب القيمة التقريبية'}
              </button>
            </form>
          </div>

          {/* Result Side */}
          <div className="bg-gray-50 p-8 flex flex-col justify-center">
            {!result && !loading && !error && (
              <div className="text-center text-gray-400">
                <Calculator size={48} className="mx-auto mb-4 opacity-30" />
                <p>أدخل بيانات مشروعك لترى النتيجة هنا</p>
              </div>
            )}

            {loading && (
              <div className="text-center">
                 <Loader2 size={48} className="mx-auto mb-4 text-primary-500 animate-spin" />
                 <p className="text-primary-700 font-medium">الذكاء الاصطناعي يقوم بتحليل بياناتك...</p>
                 <p className="text-xs text-gray-400 mt-2">يتم تحليل الربحية، العمر، والقطاع لمقارنتها ببيانات السوق</p>
              </div>
            )}
            
            {error && (
              <div className="text-center text-red-500 bg-red-50 p-4 rounded-xl border border-red-200">
                <AlertCircle size={32} className="mx-auto mb-2" />
                <p>{error}</p>
              </div>
            )}

            {result && (
              <div className="animate-fade-in space-y-6">
                <div className="text-center border-b border-gray-200 pb-6">
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">القيمة التقديرية</h3>
                  <div className="flex items-center justify-center gap-2 text-3xl sm:text-4xl font-extrabold text-primary-700">
                    <span>{formatCurrency(result.estimatedValueLow)}</span>
                    <span className="text-gray-300 text-2xl">-</span>
                    <span>{formatCurrency(result.estimatedValueHigh)}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">عملة: {result.currency}</p>
                </div>

                <div>
                   <h4 className="font-bold text-gray-900 mb-2">تحليل الذكاء الاصطناعي:</h4>
                   <p className="text-sm text-gray-600 leading-relaxed bg-white p-3 rounded-lg border border-gray-200">
                     {result.reasoning}
                   </p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                   <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                     <h5 className="font-bold text-green-700 text-sm mb-2">نقاط القوة</h5>
                     <ul className="list-disc list-inside text-xs text-green-800 space-y-1">
                        {result.strengths.map((s, i) => <li key={i}>{s}</li>)}
                     </ul>
                   </div>
                   <div className="bg-amber-50 p-3 rounded-lg border border-amber-100">
                     <h5 className="font-bold text-amber-700 text-sm mb-2">مخاطر محتملة</h5>
                     <ul className="list-disc list-inside text-xs text-amber-800 space-y-1">
                        {result.risks.map((r, i) => <li key={i}>{r}</li>)}
                     </ul>
                   </div>
                </div>

                <button className="w-full mt-4 flex items-center justify-center gap-2 text-primary-600 font-bold hover:text-primary-800 transition-colors">
                  ابدأ ببيع مشروعك الآن <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValuationTool;
