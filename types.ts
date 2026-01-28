export enum BusinessModel {
  AMAZON_FBA = 'Amazon FBA',
  SAAS = 'SaaS',
  CONTENT = 'Content / Blog',
  ECOMMERCE = 'E-commerce',
  AGENCY = 'Agency',
  APP = 'Mobile App'
}

export enum ListingStatus {
  ACTIVE = 'Active',
  PENDING = 'Pending',
  SOLD = 'Sold'
}

export interface MonthlyMetric {
  month: string;
  revenue: number;
  profit: number;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  model: BusinessModel;
  niche: string;
  price: number;
  monthlyNetProfit: number;
  monthlyRevenue: number;
  multiple: number; // e.g. 30x monthly profit
  ageInMonths: number;
  status: ListingStatus;
  metrics: MonthlyMetric[];
  highlights: string[];
  imageUrl: string;
  location: string; // e.g., Riyadh, Jeddah, Online (KSA focused)
}

export interface ValuationRequest {
  businessType: string;
  monthlyRevenue: number;
  monthlyProfit: number;
  ageYears: number;
  description: string;
}

export interface ValuationResponse {
  estimatedValueLow: number;
  estimatedValueHigh: number;
  currency: string;
  reasoning: string;
  strengths: string[];
  risks: string[];
}
