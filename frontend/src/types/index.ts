export type Role = 'farmer' | 'buyer' | 'admin';
export type Screen = 'home' | 'login' | 'farmer' | 'verification' | 'listing' | 'quality' | 'marketplace' | 'product' | 'order' | 'documents' | 'shipment' | 'buyer' | 'admin';

export interface Product {
  id: string;
  name: string;
  category: string;
  location: string;
  image: string;
  price: string;
  unit: string;
  quantity: string;
  grade: string;
  certification: string;
  supplier: string;
  featured?: boolean;
}

export interface Activity {
  title: string;
  detail: string;
  time: string;
  tone: 'green' | 'gold' | 'blue' | 'red';
}
