import { GoogleGenAI, Type } from "@google/genai";
import { ValuationRequest, ValuationResponse } from "../types";

const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment
const ai = new GoogleGenAI({ apiKey });

export const getAIValuation = async (data: ValuationRequest): Promise<ValuationResponse> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning mock data.");
    // Fallback for demo purposes if no key provided
    return {
      estimatedValueLow: data.monthlyProfit * 24,
      estimatedValueHigh: data.monthlyProfit * 36,
      currency: "SAR",
      reasoning: "تعتمد هذا التقييم التقريبي على مضاعفات السوق القياسية (24x - 36x) للأرباح الشهرية. للحصول على تحليل دقيق، يرجى تفعيل مفتاح API.",
      strengths: ["عمر المشروع جيد", "قطاع واعد"],
      risks: ["تقلبات السوق", "المنافسة المحتملة"]
    };
  }

  try {
    const prompt = `
      Act as a professional business valuation expert for the Saudi Arabian digital market.
      Evaluate the following online business:
      
      Type: ${data.businessType}
      Monthly Revenue: ${data.monthlyRevenue} SAR
      Monthly Net Profit: ${data.monthlyProfit} SAR
      Age: ${data.ageYears} years
      Description: ${data.description}

      Provide a valuation range (low and high estimate) in SAR based on typical market multiples (e.g., 20x-40x monthly profit depending on quality).
      Analyze the strengths and risks.
      
      Response must be in valid JSON format tailored for an Arabic speaking user (values in English numbers, text in Arabic).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedValueLow: { type: Type.NUMBER },
            estimatedValueHigh: { type: Type.NUMBER },
            currency: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            strengths: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            risks: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as ValuationResponse;
    }
    throw new Error("No response text");

  } catch (error) {
    console.error("Gemini Valuation Error:", error);
    throw error;
  }
};
