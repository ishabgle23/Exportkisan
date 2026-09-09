import type { Activity, Product } from '../types';

export const products: Product[] = [
  {
    id: 'alphonso-mango',
    name: 'Alphonso Mango',
    category: 'Fresh fruit',
    location: 'Ratnagiri, Maharashtra',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1000&q=85',
    price: '$2.85',
    unit: 'per kg',
    quantity: '12.5 MT',
    grade: 'A+ Grade',
    certification: 'GlobalG.A.P.',
    supplier: 'Konkan Harvest FPO',
    featured: true
  },
  {
    id: 'basmati-rice',
    name: '1121 Basmati Rice',
    category: 'Grains',
    location: 'Amritsar, Punjab',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=85',
    price: '$1.42',
    unit: 'per kg',
    quantity: '85 MT',
    grade: 'Premium',
    certification: 'APEDA Registered',
    supplier: 'Punjab Grain Collective',
    featured: true
  },
  {
    id: 'pomegranate',
    name: 'Bhagwa Pomegranate',
    category: 'Fresh fruit',
    location: 'Nashik, Maharashtra',
    image: 'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=1000&q=85',
    price: '$3.10',
    unit: 'per kg',
    quantity: '8 MT',
    grade: 'A Grade',
    certification: 'Residue Tested',
    supplier: 'Sahyadri Fruits FPO'
  },
  {
    id: 'turmeric',
    name: 'Lakadong Turmeric',
    category: 'Spices',
    location: 'Erode, Karnataka',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=1000&q=85',
    price: '$4.25',
    unit: 'per kg',
    quantity: '18 MT',
    grade: 'A+ Grade',
    certification: 'Organic India',
    supplier: 'Erode Spice Works'
  },
  {
    id: 'grapes',
    name: 'Thompson Seedless Grapes',
    category: 'Fresh fruit',
    location: 'Sangli, Maharashtra',
    image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=1000&q=85',
    price: '$2.15',
    unit: 'per kg',
    quantity: '22 MT',
    grade: 'Premium',
    certification: 'GlobalG.A.P.',
    supplier: 'Deccan Vineyards'
  },
  {
    id: 'onion',
    name: 'Red Export Onion',
    category: 'Vegetables',
    location: 'Nashik, Maharashtra',
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=1000&q=85',
    price: '$0.78',
    unit: 'per kg',
    quantity: '120 MT',
    grade: 'A Grade',
    certification: 'APEDA Registered',
    supplier: 'Nashik Agri Network'
  }
];

export const activities: Activity[] = [
  { title: 'Quality assessment completed', detail: 'Alphonso Mango · Grade A', time: '12 min ago', tone: 'green' },
  { title: 'Buyer inquiry received', detail: 'Al Noor Foods · Dubai', time: '2 hrs ago', tone: 'blue' },
  { title: 'Certificate approved', detail: 'GlobalG.A.P. certificate', time: 'Yesterday', tone: 'gold' },
  { title: 'Document action required', detail: 'Upload updated bank proof', time: 'Yesterday', tone: 'red' }
];

export const navItems = [
  { id: 'farmer', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'verification', label: 'Verification', icon: 'BadgeCheck' },
  { id: 'listing', label: 'Product listings', icon: 'Package' },
  { id: 'quality', label: 'AI quality assessment', icon: 'Sparkles' },
  { id: 'order', label: 'Orders & payments', icon: 'ReceiptText' },
  { id: 'documents', label: 'Export documents', icon: 'Files' },
  { id: 'shipment', label: 'Shipments', icon: 'Ship' }
] as const;
