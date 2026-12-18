import type { Activity, Product } from '../types';

export const previewProducts: Product[] = [
  {
    id: 'demo-mango',
    name: 'Alphonso Mango (Preview)',
    category: 'Fresh fruit',
    location: 'Ratnagiri, Maharashtra',
    origin: 'Ratnagiri, Maharashtra',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1000&q=85',
    price: 'Rs.100',
    unit: 'per kg',
    quantity: '12.5 MT',
    grade: 'A+ Grade',
    certification: 'GlobalG.A.P.',
    supplier: 'Preview supplier',
    supplierVerified: true,
    featured: true,
    fobLocation: 'Mumbai Port, India',
    harvestDate: 'Aug 2026',
    qualityScore: 91,
    description: 'Development preview data only. Replace this with live product records before production.',
    certifications: ['GlobalG.A.P.', 'Residue tested']
  },
  {
    id: 'demo-rice',
    name: 'Basmati Rice (Preview)',
    category: 'Grains',
    location: 'Amritsar, Punjab',
    origin: 'Amritsar, Punjab',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=85',
    price: 'Rs.50',
    unit: 'per kg',
    quantity: '85 MT',
    grade: 'Premium',
    certification: 'APEDA Registered',
    supplier: 'Preview supplier',
    supplierVerified: true,
    featured: true,
    fobLocation: 'Nhava Sheva, India',
    harvestDate: 'Sep 2026',
    qualityScore: 88,
    description: 'Development preview data only. Replace with live product information from your catalog.',
    certifications: ['APEDA Registered']
  },
  {
    id: 'demo-turmeric',
    name: 'Lakadong Turmeric (Preview)',
    category: 'Spices',
    location: 'Erode, Karnataka',
    origin: 'Erode, Karnataka',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=1000&q=85',
    price: 'Rs.90',
    unit: 'per kg',
    quantity: '18 MT',
    grade: 'A+ Grade',
    certification: 'Organic India',
    supplier: 'Preview supplier',
    supplierVerified: true,
    fobLocation: 'Chennai Port, India',
    harvestDate: 'Nov 2026',
    qualityScore: 92,
    description: 'Development preview data only. Use verified source data before launching.',
    certifications: ['Organic India', 'Residue tested']
  }
];

export const products: Product[] = previewProducts;

export const activities: Activity[] = [];

export const navItems = [
  { id: 'farmer', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'verification', label: 'Verification', icon: 'BadgeCheck' },
  { id: 'listing', label: 'Product listings', icon: 'Package' },
  { id: 'quality', label: 'AI quality assessment', icon: 'Sparkles' },
  { id: 'order', label: 'Orders & payments', icon: 'ReceiptText' },
  { id: 'documents', label: 'Export documents', icon: 'FileText' },
  { id: 'shipment', label: 'Shipments', icon: 'Ship' }
] as const;
