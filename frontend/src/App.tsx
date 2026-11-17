import { useEffect, useState } from 'react';
import { AdminDashboard, BuyerDashboard, Documents, Order, Shipment } from './components/WorkflowScreens';
import { FarmerDashboard, FavouritesPage, Landing, Listing, Login, Marketplace, ProductDetail, Quality, Verification } from './components/Platform';
import type { Screen } from './types';
import './styles.css';

const validScreens: Screen[] = ['home', 'login', 'farmer', 'verification', 'listing', 'quality', 'marketplace', 'product', 'order', 'documents', 'shipment', 'buyer', 'admin', 'favourites'];

type AppState = { screen: Screen; productId?: string };

function screenFromHash(): AppState {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const [route, ...segments] = hash.split('/').filter(Boolean);
  const screen = (route as Screen | undefined) ?? 'home';

  if (screen === 'product') {
    return { screen: 'product', productId: segments[0] ?? '' };
  }

  if (validScreens.includes(screen)) {
    return { screen };
  }

  return { screen: 'home' };
}

function App() {
  const [appState, setAppState] = useState<AppState>(() => screenFromHash());

  useEffect(() => {
    const onHashChange = () => setAppState(screenFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const go = (next: Screen, productId?: string) => {
    const nextHash = productId ? `#/product/${productId}` : `#/${next}`;
    window.location.hash = nextHash;
    setAppState({ screen: next, productId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  switch (appState.screen) {
    case 'login': return <Login onGo={go} />;
    case 'farmer': return <FarmerDashboard onGo={go} />;
    case 'verification': return <Verification onGo={go} />;
    case 'listing': return <Listing onGo={go} />;
    case 'quality': return <Quality onGo={go} />;
    case 'marketplace': return <Marketplace onGo={go} />;
    case 'product': return <ProductDetail onGo={go} productId={appState.productId ?? ''} />;
    case 'order': return <Order onGo={go} />;
    case 'documents': return <Documents onGo={go} />;
    case 'shipment': return <Shipment onGo={go} />;
    case 'buyer': return <BuyerDashboard onGo={go} />;
    case 'admin': return <AdminDashboard onGo={go} />;
    case 'favourites': return <FavouritesPage onGo={go} />;
    default: return <Landing onGo={go} />;
  }
}

export default App;
