export type Role = 'farmer' | 'buyer' | 'admin';
export type Screen = 'home' | 'login' | 'farmer' | 'verification' | 'listing' | 'quality' | 'marketplace' | 'product' | 'order' | 'documents' | 'shipment' | 'buyer' | 'admin' | 'favourites';

export interface Product {
  id: string;
  name: string;
  category: string;
  location: string;
  origin: string;
  image: string;
  price: string;
  unit: string;
  quantity: string;
  grade: string;
  certification: string;
  supplier: string;
  supplierVerified?: boolean;
  featured?: boolean;
  fobLocation?: string;
  harvestDate?: string;
  qualityScore?: number;
  description?: string;
  certifications?: string[];
}

export interface Activity {
  title: string;
  detail: string;
  time: string;
  tone: 'green' | 'gold' | 'blue' | 'red';
}

export interface UserSession {
  name: string;
  email: string;
  role: Role;
}
