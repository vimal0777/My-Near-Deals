
import { GoogleGenAI, Type } from "@google/genai";
import { Deal, DealCategory } from "../types";
import { v4 as uuidv4 } from 'uuid';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

const dealSchema = {
  type: Type.OBJECT,
  properties: {
    businessName: { type: Type.STRING, description: "The name of the local business, company, or a title for the rental listing." },
    description: { type: Type.STRING, description: "A catchy, short description of the deal, job title, or rental summary." },
    category: { 
      type: Type.STRING, 
      enum: Object.values(DealCategory),
      description: "The category of the listing."
    },
    address: { type: Type.STRING, description: "A realistic street address for the business or listing." },
    discount: { type: Type.STRING, description: "The specific offer, e.g., '25% OFF', '$20/hr', '$1200/month'." },
    latitude: { type: Type.NUMBER, description: "The latitude for the address." },
    longitude: { type: Type.NUMBER, description: "The longitude for the address." },
  },
  required: ["businessName", "description", "category", "address", "discount", "latitude", "longitude"]
};

export const fetchDeals = async (lat?: number, lon?: number): Promise<Deal[]> => {
    try {
        const locationPrompt = lat && lon ? `near latitude ${lat} and longitude ${lon}` : "in a vibrant city neighborhood like San Francisco's Mission District";

        const prompt = `Generate a list of 20 diverse, realistic, and appealing local listings ${locationPrompt}. Include a mix of money-saving deals (from restaurants, retail shops, cafes), part-time job opportunities, and housing for rent or share. For jobs, the 'discount' field should be the wage (e.g., '$20/hr') and 'description' should be the job title. For rentals, 'discount' should be the monthly rent (e.g., '$1500/month') and 'businessName' should be a short title for the listing. Ensure the generated latitude and longitude are realistically clustered around the specified location or within a typical neighborhood.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: dealSchema,
                },
            },
        });

        const jsonStr = response.text.trim();
        const rawDeals = JSON.parse(jsonStr);

        return rawDeals.map((deal: any) => ({
            ...deal,
            id: uuidv4(),
            imageUrl: `https://picsum.photos/seed/${deal.businessName.replace(/\s/g, '')}/400/300` // Generate a consistent image per business
        }));
    } catch (error) {
        console.error("Error fetching deals from Gemini API:", error);
        // Fallback to mock data on error
        return getMockDeals();
    }
};

const getMockDeals = (): Deal[] => {
    return [
        {
            id: '1',
            businessName: 'The Daily Grind',
            description: 'Start your day right with our artisanal coffee.',
            category: DealCategory.FoodAndDrink,
            address: '123 Main St, Anytown, USA',
            discount: 'BOGO Free Lattes',
            imageUrl: 'https://picsum.photos/seed/TheDailyGrind/400/300',
            latitude: 37.7749,
            longitude: -122.4194,
        },
        {
            id: '4',
            businessName: 'Innovate Inc.',
            description: 'Part-Time Office Assistant',
            category: DealCategory.Jobs,
            address: '555 Tech Park, Anytown, USA',
            discount: '$22/hour',
            imageUrl: 'https://picsum.photos/seed/InnovateInc/400/300',
            latitude: 37.7780,
            longitude: -122.4150,
        },
        {
            id: '5',
            businessName: 'Sunny Studio Apartment',
            description: 'Bright and airy studio with modern finishes.',
            category: DealCategory.Rentals,
            address: '888 Sunshine Blvd, Anytown, USA',
            discount: '$1800/month',
            imageUrl: 'https://picsum.photos/seed/SunnyStudio/400/300',
            latitude: 37.7710,
            longitude: -122.4250,
        },
        {
            id: '2',
            businessName: 'StyleHub Boutique',
            description: 'Fresh new arrivals for the season.',
            category: DealCategory.Retail,
            address: '456 Oak Ave, Anytown, USA',
            discount: '20% OFF All Dresses',
            imageUrl: 'https://picsum.photos/seed/StyleHubBoutique/400/300',
            latitude: 37.7755,
            longitude: -122.4180,
        },
        {
            id: '3',
            businessName: 'Glow Up Salon',
            description: 'Pamper yourself with our top-rated services.',
            category: DealCategory.Beauty,
            address: '789 Pine Ln, Anytown, USA',
            discount: '$15 OFF Manicure',
            imageUrl: 'https://picsum.photos/seed/GlowUpSalon/400/300',
            latitude: 37.7730,
            longitude: -122.4210,
        }
    ];
};