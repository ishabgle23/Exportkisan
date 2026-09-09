import { useEffect, useState } from 'react';
import { AdminDashboard, BuyerDashboard, Documents, Order, Shipment } from './components/WorkflowScreens';
import { FarmerDashboard, Landing, Listing, Login, Marketplace, ProductDetail, Quality, Verification } from './components/Platform';
import type { Screen } from './types';
import './styles.css';

const validScreens: Screen[] = ['home', 'login', 'farmer', 'verification', 'listing', 'quality', 'marketplace', 'product', 'order', 'documents', 'shipment', 'buyer', 'admin'];

function screenFromHash(): Screen {
  const value = window.location.hash.replace('#/', '').replace('#', '') as Screen;
  return validScreens.includes(value) ? value : 'home';
}

function App() {
  const [screen, setScreen] = useState<Screen>(screenFromHash);

  useEffect(() => {
    const onHashChange = () => setScreen(screenFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const go = (next: Screen) => {
    window.location.hash = `/${next}`;
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  switch (screen) {
    case 'login': return <Login onGo={go} />;
    case 'farmer': return <FarmerDashboard onGo={go} />;
    case 'verification': return <Verification onGo={go} />;
    case 'listing': return <Listing onGo={go} />;
    case 'quality': return <Quality onGo={go} />;
    case 'marketplace': return <Marketplace onGo={go} />;
    case 'product': return <ProductDetail onGo={go} />;
    case 'order': return <Order onGo={go} />;
    case 'documents': return <Documents onGo={go} />;
    case 'shipment': return <Shipment onGo={go} />;
    case 'buyer': return <BuyerDashboard onGo={go} />;
    case 'admin': return <AdminDashboard onGo={go} />;
    default: return <Landing onGo={go} />;
  }
}

export default App;
