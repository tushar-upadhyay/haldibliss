export interface Product {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  description: string;
  longDescription?: string;
  price: number;
  originalPrice?: number;
  category: string;
  tags: string[];
  stock: number;
  unit: string;
  featured: boolean;
  gradient: string;
  benefits?: string[];
  ingredients?: string;
  createdAt: string;
}

export type ProductCategory = "Drinks" | "Supplements" | "Teas" | "Foods";
