import { Listing, BusinessModel, ListingStatus } from './types';

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'متجر إلكتروني لمستحضرات التجميل العضوية',
    shortDescription: 'علامة تجارية سعودية رائدة في مجال العناية بالبشرة مع قاعدة عملاء مخلصين.',
    description: 'فرصة رائعة لامتلاك متجر إلكتروني قائم ومربح يبيع منتجات تجميل عضوية ومسجلة في هيئة الغذاء والدواء. يتميز المتجر بعلامة تجارية قوية وحضور ممتاز على وسائل التواصل الاجتماعي.',
    model: BusinessModel.ECOMMERCE,
    niche: 'Health & Beauty',
    price: 450000,
    monthlyNetProfit: 15000,
    monthlyRevenue: 45000,
    multiple: 30,
    ageInMonths: 36,
    status: ListingStatus.ACTIVE,
    location: 'الرياض',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    highlights: [
      'قاعدة بيانات عملاء تتجاوز 10,000 عميل',
      'عقود حصرية مع موردين محليين',
      'نسبة نمو سنوية 20%'
    ],
    metrics: [
      { month: 'يناير', revenue: 40000, profit: 12000 },
      { month: 'فبراير', revenue: 42000, profit: 13000 },
      { month: 'مارس', revenue: 45000, profit: 15000 },
      { month: 'أبريل', revenue: 44000, profit: 14500 },
      { month: 'مايو', revenue: 48000, profit: 16000 },
      { month: 'يونيو', revenue: 45000, profit: 15000 },
    ]
  },
  {
    id: '2',
    title: 'تطبيق توصيل طلبات متخصص',
    shortDescription: 'منصة SaaS لإدارة وتوصيل الطلبات للمتاجر المحلية في جدة.',
    description: 'منصة برمجية كخدمة (SaaS) تربط المتاجر المحلية بشركات التوصيل. النظام مؤتمت بالكامل ويعمل بنظام الاشتراكات الشهرية للمتاجر.',
    model: BusinessModel.SAAS,
    niche: 'Logistics',
    price: 1200000,
    monthlyNetProfit: 35000,
    monthlyRevenue: 50000,
    multiple: 34,
    ageInMonths: 24,
    status: ListingStatus.ACTIVE,
    location: 'جدة',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    highlights: [
      'تكنولوجيا متقدمة مبنية بـ React و Node.js',
      'عقود سنوية مع 50 متجر',
      'هامش ربح صافي عالي (70%)'
    ],
    metrics: [
      { month: 'يناير', revenue: 45000, profit: 30000 },
      { month: 'فبراير', revenue: 46000, profit: 31000 },
      { month: 'مارس', revenue: 48000, profit: 33000 },
      { month: 'أبريل', revenue: 49000, profit: 34000 },
      { month: 'مايو', revenue: 50000, profit: 35000 },
      { month: 'يونيو', revenue: 50000, profit: 35000 },
    ]
  },
  {
    id: '3',
    title: 'مدونة تقنية مشهورة',
    shortDescription: 'موقع محتوى يركز على مراجعات الأجهزة الإلكترونية والهواتف.',
    description: 'موقع محتوى يدر دخلاً سلبياً من خلال التسويق بالعمولة وإعلانات جوجل. يحتل الموقع مراتب أولى في محركات البحث للعديد من الكلمات المفتاحية التقنية.',
    model: BusinessModel.CONTENT,
    niche: 'Technology',
    price: 180000,
    monthlyNetProfit: 5000,
    monthlyRevenue: 6000,
    multiple: 36,
    ageInMonths: 48,
    status: ListingStatus.PENDING,
    location: 'الدمام',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    highlights: [
      'زيارات شهرية تتجاوز 100 ألف',
      'دخل سلبي بالكامل',
      'محتوى دائم الخضرة (Evergreen)'
    ],
    metrics: [
      { month: 'يناير', revenue: 5500, profit: 4500 },
      { month: 'فبراير', revenue: 5800, profit: 4800 },
      { month: 'مارس', revenue: 6000, profit: 5000 },
      { month: 'أبريل', revenue: 5900, profit: 4900 },
      { month: 'مايو', revenue: 6200, profit: 5200 },
      { month: 'يونيو', revenue: 6000, profit: 5000 },
    ]
  },
  {
    id: '4',
    title: 'متجر أمازون FBA أدوات منزلية',
    shortDescription: 'علامة تجارية خاصة لمنتجات المنزل والمطبخ تباع على أمازون السعودية.',
    description: 'مشروع أمازون FBA مستقر، يتم شحن البضائع مباشرة لمستودعات أمازون. المنتجات ذات تقييم عالي ولديها طلب مستمر طوال العام.',
    model: BusinessModel.AMAZON_FBA,
    niche: 'Home & Kitchen',
    price: 320000,
    monthlyNetProfit: 11000,
    monthlyRevenue: 35000,
    multiple: 29,
    ageInMonths: 18,
    status: ListingStatus.ACTIVE,
    location: 'أونلاين',
    imageUrl: 'https://picsum.photos/800/600?random=4',
    highlights: [
      'تقييم متجر 4.8 نجوم',
      '3 منتجات "Best Seller"',
      'لا يحتاج لمستودع خاص'
    ],
    metrics: [
      { month: 'يناير', revenue: 30000, profit: 9000 },
      { month: 'فبراير', revenue: 32000, profit: 10000 },
      { month: 'مارس', revenue: 34000, profit: 10500 },
      { month: 'أبريل', revenue: 35000, profit: 11000 },
      { month: 'مايو', revenue: 35000, profit: 11000 },
      { month: 'يونيو', revenue: 35000, profit: 11000 },
    ]
  },
];
