import { products } from '../data/mockData';
import type { Product } from '../types';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return response.json() as Promise<T>;
};

export const api = {
  getProducts: async (): Promise<Product[]> => {
    if (!import.meta.env.VITE_API_URL) return products;
    return request<Product[]>('/products');
  },
  getOrders: () => request<unknown[]>('/orders'),
  getShipments: () => request<unknown[]>('/shipments'),
  getDocuments: () => request<unknown[]>('/documents'),
  assessQuality: (image: File) => {
    const body = new FormData();
    body.append('image', image);
    return request<{ score: number; grade: string }>('/quality-assessment', { method: 'POST', body });
  }
};
