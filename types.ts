
export enum DealCategory {
    FoodAndDrink = "Food & Drink",
    Retail = "Retail",
    Beauty = "Beauty",
    Groceries = "Groceries",
    Entertainment = "Entertainment",
    Jobs = "Jobs",
    Rentals = "Rentals"
}

export interface Deal {
    id: string;
    businessName: string;
    description: string;
    category: DealCategory;
    address: string;
    discount: string;
    imageUrl: string;
    latitude: number;
    longitude: number;
}