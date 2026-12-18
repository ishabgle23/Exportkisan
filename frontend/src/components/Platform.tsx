import { useEffect, useMemo, useState } from 'react';
import { navItems, products } from '../data/mockData';
import type { Product, Role, Screen, UserSession } from '../types';
import { Icon } from './icons';

type Go = (screen: Screen, productId?: string) => void;

const USER_STORAGE_KEY = 'exprotkisan.user';
const FAVORITES_STORAGE_KEY = 'exprotkisan.favorites';

function getStoredUser(): UserSession | null {
  try {
    const savedValue = window.localStorage.getItem(USER_STORAGE_KEY);
    return savedValue ? (JSON.parse(savedValue) as UserSession) : null;
  } catch {
    return null;
  }
}

function setStoredUser(user: UserSession | null) {
  if (!user) {
    window.localStorage.removeItem(USER_STORAGE_KEY);
    return;
  }
  window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

function getFavorites(): string[] {
  try {
    const saved = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    return saved ? (JSON.parse(saved) as string[]) : [];
  } catch {
    return [];
  }
}

function setFavorites(ids: string[]) {
  window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
}

function getDisplayName(): string {
  const savedUser = getStoredUser();
  return savedUser?.name?.trim() || 'User';
}

function getInitials(name: string): string {
  const trimmedName = name.trim();
  if (!trimmedName) return 'US';
  return trimmedName.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
}

function parsePrice(value: string): number {
  const cleaned = value.replace(/[^\d.]/g, '');
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return <div className={`brand ${compact ? 'brand--compact' : ''}`}><span className="brand-mark"><Icon name="Sprout" size={19} /></span><span>exprot<span>kisan</span></span></div>;
}

export function StatusBadge({ children, tone = 'green' }: { children: React.ReactNode; tone?: 'green' | 'gold' | 'blue' | 'red' | 'gray' }) {
  return <span className={`status status--${tone}`}><span className="status-dot" />{children}</span>;
}

export function Button({ children, onClick, variant = 'primary', icon, type = 'button', className = '' }: { children: React.ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' | 'ghost' | 'dark'; icon?: string; type?: 'button' | 'submit'; className?: string }) {
  return <button type={type} onClick={onClick} className={`button button--${variant} ${className}`}>{icon && <Icon name={icon} size={16} />}{children}</button>;
}

function MetricCard({ label, value, meta, icon, tone = 'green', trend }: { label: string; value: string; meta: string; icon: string; tone?: string; trend?: string }) {
  return <article className="metric-card"><div className={`metric-icon metric-icon--${tone}`}><Icon name={icon} size={19} /></div><div className="metric-copy"><span>{label}</span><strong>{value}</strong><small className={trend ? 'trend-up' : ''}>{trend ?? meta}</small></div></article>;
}

function ProgressBar({ value, tone = 'green' }: { value: number; tone?: string }) { return <div className="progress"><span className={`progress-fill progress-fill--${tone}`} style={{ width: `${value}%` }} /></div>; }

function PageHeader({ eyebrow, title, description, action, children }: { eyebrow?: string; title: string; description?: string; action?: React.ReactNode; children?: React.ReactNode }) {
  return <div className="page-header"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div><div className="page-header-actions">{children}{action}</div></div>;
}

export function Topbar({ onGo, onMenu, favoriteCount = 0 }: { onGo: Go; onMenu: () => void; favoriteCount?: number }) {
  const userName = getDisplayName();
  return <header className="topbar"><button className="mobile-menu" onClick={onMenu} aria-label="Open navigation"><Icon name="Menu" /></button><Logo compact /><div className="topbar-search"><Icon name="Search" size={16} /><input placeholder="Search products, orders, documents..." /></div><div className="topbar-actions"><button className="icon-button" aria-label="Help"><Icon name="CircleHelp" /></button><button className="icon-button notification" aria-label="Notifications"><Icon name="Bell" /><i /></button><button className="icon-button favourite-button" aria-label="Favourites" onClick={() => onGo('favourites')}><Icon name="Heart" size={17} />{favoriteCount > 0 && <span className="favourite-count">{favoriteCount}</span>}</button><button className="profile-chip" onClick={() => onGo('farmer')}><span className="avatar">{getInitials(userName)}</span><span><b>{userName}</b><small>Farmer / FPO</small></span><Icon name="ChevronDown" size={15} /></button></div></header>;
}

export function Sidebar({ active, onGo, open, onClose, favoriteCount = 0 }: { active: Screen; onGo: Go; open: boolean; onClose: () => void; favoriteCount?: number }) {
  const userName = getDisplayName();
  return <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}><div className="sidebar-head"><Logo /><button className="icon-button sidebar-close" onClick={onClose}><Icon name="X" size={17} /></button></div><div className="workspace-switch"><span className="avatar avatar--small">{getInitials(userName)}</span><span><small>Workspace</small><b>{userName}</b></span><Icon name="ChevronDown" size={15} /></div><nav><p className="nav-label">Workspace</p>{navItems.map(item => <button key={item.id} className={`nav-item ${active === item.id ? 'nav-item--active' : ''}`} onClick={() => { onGo(item.id as Screen); onClose(); }}><Icon name={item.icon} size={18} /><span>{item.label}</span>{item.id === 'documents' && <em>2</em>}</button>)}<p className="nav-label nav-label--spaced">Explore</p><button className={`nav-item ${active === 'marketplace' || active === 'product' ? 'nav-item--active' : ''}`} onClick={() => { onGo('marketplace'); onClose(); }}><Icon name="Globe2" size={18} /><span>Global marketplace</span></button><button className={`nav-item ${active === 'favourites' ? 'nav-item--active' : ''}`} onClick={() => { onGo('favourites'); onClose(); }}><Icon name="Heart" size={18} /><span>Favourites</span>{favoriteCount > 0 && <em>{favoriteCount}</em>}</button><button className={`nav-item ${active === 'buyer' ? 'nav-item--active' : ''}`} onClick={() => { onGo('buyer'); onClose(); }}><Icon name="BarChart3" size={18} /><span>Buyer view</span></button></nav><div className="sidebar-bottom"><div className="support-card"><div className="support-icon"><Icon name="Headphones" size={16} /></div><div><b>Need a hand?</b><span>Talk to our export desk</span></div><Icon name="ChevronRight" size={15} /></div><button className="nav-item"><Icon name="Settings" size={18} /><span>Settings</span></button><button className="nav-item nav-item--muted" onClick={() => onGo('home')}><Icon name="LogOut" size={18} /><span>Sign out</span></button></div></aside>;
}

export function DashboardShell({ active, onGo, children, favoriteCount = 0 }: { active: Screen; onGo: Go; children: React.ReactNode; favoriteCount?: number }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="app-shell"><Sidebar active={active} onGo={onGo} open={menuOpen} onClose={() => setMenuOpen(false)} favoriteCount={favoriteCount} /><div className="main-column"><Topbar onGo={onGo} onMenu={() => setMenuOpen(true)} favoriteCount={favoriteCount} /><main className="workspace">{children}</main></div></div>;
}

export function Landing({ onGo }: { onGo: Go }) {
  return <div className="landing"><header className="landing-nav"><Logo /><div className="landing-links"><a href="#how-it-works">How it works</a><a href="#network">Our network</a><a href="#trust">Trust & verification</a></div><div className="landing-nav-actions"><Button onClick={() => onGo('login')} icon="ArrowRight">Join as Farmer / FPO</Button></div></header><section className="hero"><div className="hero-copy"><div className="kicker"><span className="kicker-line" /> INDIA'S AGRICULTURAL EXPORT NETWORK</div><h1>From your <em>farm</em><br />to the <span>world.</span></h1><p>Exprotkisan connects India's verified farmers and FPOs with trusted international buyers, making every export step visible, simple, and ready for the world.</p><div className="hero-actions"><Button onClick={() => onGo('login')} icon="Sprout">Join as Farmer / FPO</Button><Button onClick={() => onGo('marketplace')} variant="secondary" icon="Globe2">Explore marketplace</Button></div><div className="hero-proof"><div className="avatar-stack"><span>RK</span><span>PS</span><span>NM</span><span>+</span></div><p><b>2,400+ producers</b><br />already growing globally</p></div></div><div className="hero-visual"><div className="hero-image"><img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1400&q=85" alt="Indian farm fields at sunrise" /><div className="image-overlay" /></div><div className="floating-card floating-card--score"><div className="score-ring"><span>91</span><small>/100</small></div><div><b>Export readiness</b><span>Excellent standing</span></div><Icon name="ArrowUpRight" size={18} /></div><div className="floating-card floating-card--route"><span className="route-icon"><Icon name="Ship" size={16} /></span><div><small>Latest shipment</small><b>Mumbai → Dubai</b></div><StatusBadge tone="blue">In transit</StatusBadge></div><div className="hero-stamp"><Icon name="BadgeCheck" size={15} /> Verified network</div></div></section><section className="logo-strip"><span>Trusted by growing agricultural communities across India</span><div><b>FPO<span>Connect</span></b><b>agri<span>trade</span></b><b>HARVEST<span>LINK</span></b><b>APEDA READY</b></div></section><section className="home-section how-section" id="how-it-works"><div className="section-intro"><span className="eyebrow">A clearer path to export</span><h2>Good produce deserves<br /><i>a global stage.</i></h2><p>One platform to move from a harvest in your field to a buyer's door, with the right people and proof at every step.</p></div><div className="steps-grid"><Step number="01" icon="BadgeCheck" title="Get verified" text="Build trust with a guided farmer, farm, and FPO verification flow." /><Step number="02" icon="Sparkles" title="Show your quality" text="Use AI-assisted assessment to create a clear, shareable quality profile." /><Step number="03" icon="Globe2" title="Meet the market" text="Get discovered by international buyers searching for India's best produce." /><Step number="04" icon="Ship" title="Export with clarity" text="Track documents, payments, shipments, and settlement in one place." /></div></section><section className="home-section split-section" id="network"><div className="split-visual"><img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=85" alt="Farmer inspecting a crop" /><div className="quote-card"><span>“</span><p>We know our mangoes are good. Now buyers across the world can see it too.</p><small>— Rajesh Patil, Konkan Harvest FPO</small></div></div><div className="split-copy"><span className="eyebrow">Built for the entire journey</span><h2>The confidence to grow beyond your market.</h2><p>Export is more than a transaction. It is a chain of decisions, documents, and relationships. Exprotkisan keeps that chain connected.</p><div className="feature-list"><Feature icon="ClipboardCheck" title="Verification you can trust" text="Clear profiles and document trails help serious buyers move faster." /><Feature icon="Sparkles" title="Quality with context" text="Give every lot a quality story, not just a price tag." /><Feature icon="Truck" title="Visibility after the sale" text="Know where your shipment is and what comes next." /></div></div></section><section className="trust-band" id="trust"><div><span className="eyebrow">The Exprotkisan standard</span><h2>Trust is built<br /><i>in the details.</i></h2></div><div className="trust-points"><span><Icon name="BadgeCheck" /> Verified producers</span><span><Icon name="FileCheck2" /> Document ready</span><span><Icon name="Globe2" /> Global buyers</span><span><Icon name="BarChart3" /> Clear insights</span></div></section><footer className="landing-footer"><Logo /><span>Making India's harvest easier to find, trust, and move.</span><small>© 2025 Exprotkisan. Built for the people who grow.</small></footer></div>;
}

function Step({ number, icon, title, text }: { number: string; icon: string; title: string; text: string }) { return <div className="step-card"><span className="step-number">{number}</span><div className="step-icon"><Icon name={icon} size={20} /></div><h3>{title}</h3><p>{text}</p><Icon name="ArrowUpRight" size={18} /></div>; }
function Feature({ icon, title, text }: { icon: string; title: string; text: string }) { return <div className="feature-row"><span><Icon name={icon} size={18} /></span><div><b>{title}</b><p>{text}</p></div></div>; }

export function Login({ onGo }: { onGo: Go }) {
  const [role, setRole] = useState<Role>('farmer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedName = name.trim() || 'User';
    const session: UserSession = { name: cleanedName, email: email.trim(), role };
    setStoredUser(session);
    onGo(role === 'farmer' ? 'farmer' : role === 'buyer' ? 'buyer' : 'admin');
  };

  return <div className="auth-page"><div className="auth-visual"><div className="auth-visual-top"><Logo /><span>India → world</span></div><div className="auth-visual-copy"><span className="eyebrow">Your export journey starts here</span><h1>Make your harvest<br /><i>matter globally.</i></h1><p>Join a trusted network built to help Indian agriculture reach the markets it deserves.</p></div><div className="auth-visual-foot"><span><Icon name="BadgeCheck" size={16} /> Verified network</span><span><Icon name="Globe2" size={16} /> 18 markets connected</span></div></div><div className="auth-panel"><button className="back-link" onClick={() => onGo('home')}><Icon name="ArrowLeft" size={15} /> Back to home</button><div className="auth-form"><div className="auth-heading"><span className="eyebrow">Welcome back</span><h2>Sign in to your workspace</h2><p>Choose your role to continue to Exprotkisan. This is a frontend demo flow for future backend authentication.</p></div><div className="role-tabs">{([['farmer', 'Sprout', 'Farmer / FPO'], ['buyer', 'Globe2', 'International buyer'], ['admin', 'ClipboardCheck', 'Admin team']] as const).map(([id, icon, label]) => <button type="button" key={id} onClick={() => setRole(id)} className={role === id ? 'role-tab--active' : ''}><Icon name={icon} size={17} /><span>{label}</span></button>)}</div><form onSubmit={onSubmit}><label>Full name<input value={name} onChange={event => setName(event.target.value)} type="text" placeholder="Enter your name" required /></label><label>Work email<input value={email} onChange={event => setEmail(event.target.value)} type="email" placeholder="you@company.com" required /></label><label>Password<div className="input-with-action"><input type="password" placeholder="Enter your password" required /><button type="button">Forgot?</button></div></label><div className="form-row"><label className="checkbox"><input type="checkbox" /> <span>Keep me signed in</span></label><span className="secure-note"><Icon name="BadgeCheck" size={14} /> Secure access</span></div><Button type="submit" className="button--full" icon="ArrowRight">Continue to workspace</Button></form><div className="auth-divider"><span>New to Exprotkisan?</span></div><Button variant="secondary" className="button--full" onClick={() => onGo('farmer')}>Create an account</Button><small className="terms">By continuing, you agree to our Terms of Service and Privacy Policy.</small></div></div></div>;
}

export function FarmerDashboard({ onGo }: { onGo: Go }) {
  const userName = getDisplayName();
  const favoriteCount = getFavorites().length;

  return <DashboardShell active="farmer" onGo={onGo} favoriteCount={favoriteCount}><PageHeader eyebrow="Workspace overview" title={`Good morning, ${userName}`} description="No live export records are connected yet, so this view is ready for future backend data." action={<Button icon="Plus" onClick={() => onGo('listing')}>Add a product</Button>} /><div className="alert-banner"><span className="alert-icon"><Icon name="FileCheck2" size={17} /></span><div><b>Sign-in status</b><p>Signed in as {userName}. Connect the backend to replace this frontend-only session state.</p></div><Button variant="ghost" onClick={() => onGo('documents')}>Review document <Icon name="ArrowRight" size={15} /></Button><button className="banner-close"><Icon name="X" size={16} /></button></div><div className="metrics-grid"><MetricCard label="Export readiness" value="Not available" meta="Connect backend to sync readiness" icon="BadgeCheck" tone="green" /><MetricCard label="Active listings" value="0" meta="No listings yet" icon="Package" tone="gold" /><MetricCard label="Pending orders" value="0" meta="No orders available" icon="ReceiptText" tone="blue" /><MetricCard label="Total earnings" value="₹0" meta="No verified earnings yet" icon="WalletCards" tone="green" /></div><div className="dashboard-grid"><section className="panel chart-panel"><div className="panel-head"><div><h3>Export performance</h3><p>No live performance data available yet.</p></div><button className="select-button">No data <Icon name="ChevronDown" size={14} /></button></div><div className="empty-panel"><p>Connect the real API to show charts and performance metrics.</p></div></section><section className="panel readiness-panel"><div className="panel-head"><div><h3>Export readiness</h3><p>Profile status is waiting for backend sync.</p></div><button className="icon-button"><Icon name="ArrowUpRight" size={17} /></button></div><div className="readiness-score"><div className="score-ring score-ring--large"><strong>0</strong><small>/100</small></div><div><b>No live data</b><span>Awaiting backend sync</span></div></div><ProgressBar value={0} /><div className="readiness-list"><span><i className="check-dot check-dot--gold">!</i> Frontend-only sign-in is not production authentication</span></div><Button variant="secondary" className="button--full" onClick={() => onGo('verification')}>View verification</Button></section></div><div className="dashboard-grid dashboard-grid--lower"><section className="panel"><div className="panel-head"><div><h3>Recent activity</h3><p>Latest updates across your workspace</p></div><button className="link-button">View all <Icon name="ArrowRight" size={14} /></button></div><div className="empty-panel"><p>No recent activity available.</p></div></section><section className="panel listing-mini"><div className="panel-head"><div><h3>Your listings</h3><p>Products visible to buyers</p></div><button className="link-button" onClick={() => onGo('listing')}>Manage <Icon name="ArrowRight" size={14} /></button></div><div className="empty-panel"><p>No products listed yet.</p></div></section></div></DashboardShell>;
}

export function Verification({ onGo }: { onGo: Go }) { const favoriteCount = getFavorites().length; return <DashboardShell active="verification" onGo={onGo} favoriteCount={favoriteCount}><PageHeader eyebrow="Profile & trust" title="Verification center" description="A clear, guided path to becoming export-ready." action={<Button variant="secondary" icon="CircleHelp">How it works</Button>} /><div className="verification-hero"><div><span className="eyebrow">Your progress</span><h2>Profile sync is pending.</h2><p>Connect the backend to display verified profile data and document status.</p><ProgressBar value={0} /><small>0 of 5 checkpoints complete</small></div><div className="verification-ring"><strong>0%</strong><span>complete</span></div></div><div className="empty-panel"><p>No verification data available yet.</p></div></DashboardShell>; }

export function Listing({ onGo }: { onGo: Go }) {
  const favoriteCount = getFavorites().length;
  const items = products;
  return <DashboardShell active="listing" onGo={onGo} favoriteCount={favoriteCount}><PageHeader eyebrow="Your catalogue" title="Product listings" description="Add verified products once the backend is connected." action={<Button icon="Plus" onClick={() => onGo('marketplace')}>Browse marketplace</Button>} /><div className="empty-panel"><p>{items.length ? 'Sample listings are shown in preview mode only.' : 'No products listed yet.'}</p></div></DashboardShell>;
}

export function Quality({ onGo }: { onGo: Go }) { const favoriteCount = getFavorites().length; return <DashboardShell active="quality" onGo={onGo} favoriteCount={favoriteCount}><PageHeader eyebrow="AI quality" title="Quality assessment" description="Quality checks appear here when real assessment data is available." action={<Button variant="secondary" icon="Sparkles">Upload sample</Button>} /><div className="empty-panel"><p>No AI quality assessments available yet.</p></div></DashboardShell>; }

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="filter-group"><h4>{title}</h4>{children}</div>;
}

export function Marketplace({ onGo }: { onGo: Go }) {
  const [query, setQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedGrades, setSelectedGrades] = useState<string[]>([]);
  const [selectedOrigins, setSelectedOrigins] = useState<string[]>([]);
  const [selectedCertificates, setSelectedCertificates] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const favorites = getFavorites();
  const catalog = products;

  const categories = useMemo(() => Array.from(new Set(catalog.map(item => item.category))), [catalog]);
  const grades = useMemo(() => Array.from(new Set(catalog.map(item => item.grade))), [catalog]);
  const origins = useMemo(() => Array.from(new Set(catalog.map(item => item.origin || item.location))), [catalog]);
  const certificates = useMemo(() => Array.from(new Set(catalog.flatMap(item => item.certifications && item.certifications.length ? item.certifications : [item.certification]))), [catalog]);

  const toggleValue = (value: string, list: string[], setter: (next: string[]) => void) => {
    setter(list.includes(value) ? list.filter(item => item !== value) : [...list, value]);
  };

  const matchesQuery = (product: Product) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    const haystack = `${product.name} ${product.category} ${product.location} ${product.origin} ${product.supplier} ${product.certification}`.toLowerCase();
    return haystack.includes(term);
  };

  const filteredProducts = catalog.filter(product => {
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const matchesGrade = selectedGrades.length === 0 || selectedGrades.includes(product.grade);
    const matchesOrigin = selectedOrigins.length === 0 || selectedOrigins.includes(product.origin || product.location);
    const matchesCertificate = selectedCertificates.length === 0 || (product.certifications?.some(item => selectedCertificates.includes(item)) ?? selectedCertificates.includes(product.certification));
    const matchesPrice = selectedPriceRanges.length === 0 || selectedPriceRanges.some(range => {
      const price = parsePrice(product.price);
      if (range === 'under-2') return price < 2;
      if (range === '2-3') return price >= 2 && price <= 3;
      if (range === '3-plus') return price > 3;
      return true;
    });
    return matchesQuery(product) && matchesCategory && matchesGrade && matchesOrigin && matchesCertificate && matchesPrice;
  });

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedGrades([]);
    setSelectedOrigins([]);
    setSelectedCertificates([]);
    setSelectedPriceRanges([]);
    setQuery('');
  };

  const handleToggleFavorite = (productId: string) => {
    const nextFavorites = favorites.includes(productId) ? favorites.filter(item => item !== productId) : [...favorites, productId];
    setFavorites(nextFavorites);
    window.dispatchEvent(new Event('exprotkisan:favorites:update'));
  };

  const previewLabel = 'Development preview only — not live business data.';

  return <div className="marketplace-page"><header className="market-header"><Logo /><div className="market-links"><a className="market-link--active">Marketplace</a><a>How it works</a><a>For suppliers</a></div><div className="market-actions"><button className="icon-button" aria-label="Favourites" onClick={() => onGo('favourites')}><Icon name="Heart" size={17} /></button><button className="profile-chip"><span className="avatar avatar--blue">{getInitials(getDisplayName())}</span><span><b>{getDisplayName()}</b><small>Buyer / supplier</small></span><Icon name="ChevronDown" size={15} /></button></div></header><main className="market-main"><div className="market-hero"><div><span className="eyebrow">The global harvest, closer</span><h1>Source with<br /><i>confidence.</i></h1><p>Browse available products and discover materials that are ready for future live data integration.</p></div><div className="market-stats"><span><b>{catalog.length}</b><small>Products</small></span><span><b>{categories.length}</b><small>Categories</small></span><span><b>{origins.length}</b><small>Origins</small></span></div></div>{catalog.length > 0 && <div className="preview-banner">{previewLabel}</div>}<div className="market-toolbar"><div className="market-search"><Icon name="Search" size={18} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search products, crops, locations..." /></div><button className="filter-button"><Icon name="Filter" size={16} /> Filters <span>{selectedCategories.length + selectedGrades.length + selectedOrigins.length + selectedCertificates.length + selectedPriceRanges.length}</span></button><button className="select-button">Sort: Recommended <Icon name="ChevronDown" size={14} /></button></div><div className="market-content"><aside className="filters"><div className="filter-head"><b>Filter marketplace</b><button type="button" onClick={clearFilters}>Clear all</button></div><FilterGroup title="Product category">{categories.map(category => <label key={category}><input type="checkbox" checked={selectedCategories.includes(category)} onChange={() => toggleValue(category, selectedCategories, setSelectedCategories)} /> {category} <span>{catalog.filter(item => item.category === category).length}</span></label>)}</FilterGroup><FilterGroup title="Quality grade">{grades.map(grade => <label key={grade}><input type="checkbox" checked={selectedGrades.includes(grade)} onChange={() => toggleValue(grade, selectedGrades, setSelectedGrades)} /> {grade} <span>{catalog.filter(item => item.grade === grade).length}</span></label>)}</FilterGroup><FilterGroup title="Certification">{certificates.map(certificate => <label key={certificate}><input type="checkbox" checked={selectedCertificates.includes(certificate)} onChange={() => toggleValue(certificate, selectedCertificates, setSelectedCertificates)} /> {certificate} <span>{catalog.filter(item => (item.certifications && item.certifications.includes(certificate)) || item.certification === certificate).length}</span></label>)}</FilterGroup><FilterGroup title="Origin state">{origins.map(origin => <label key={origin}><input type="checkbox" checked={selectedOrigins.includes(origin)} onChange={() => toggleValue(origin, selectedOrigins, setSelectedOrigins)} /> {origin} <span>{catalog.filter(item => (item.origin || item.location) === origin).length}</span></label>)}</FilterGroup><FilterGroup title="Price range"><label><input type="checkbox" checked={selectedPriceRanges.includes('under-2')} onChange={() => toggleValue('under-2', selectedPriceRanges, setSelectedPriceRanges)} /> Under Rs.100 <span>1</span></label><label><input type="checkbox" checked={selectedPriceRanges.includes('200-300')} onChange={() => toggleValue('2-3', selectedPriceRanges, setSelectedPriceRanges)} /> 200 - 300 <span>2</span></label><label><input type="checkbox" checked={selectedPriceRanges.includes('300-plus')} onChange={() => toggleValue('300-plus', selectedPriceRanges, setSelectedPriceRanges)} /> 300+ <span>1</span></label></FilterGroup></aside><section className="market-results"><div className="results-head"><span><b>{filteredProducts.length}</b> product{filteredProducts.length === 1 ? '' : 's'} matched</span><button className="mobile-filter"><Icon name="Filter" size={15} /> Filter results</button></div>{filteredProducts.length === 0 ? <div className="empty-panel"><p>No products match the current filters.</p></div> : <div className="product-grid">{filteredProducts.map(product => <ProductCard key={product.id} product={product} onGo={onGo} isFavorite={favorites.includes(product.id)} onToggleFavorite={handleToggleFavorite} />)}</div>}</section></div></main></div>;
}

function ProductCard({ product, onGo, isFavorite, onToggleFavorite }: { product: Product; onGo: Go; isFavorite: boolean; onToggleFavorite: (id: string) => void }) {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onGo('product', product.id);
    }
  };

  return <article className="product-card"><div className="product-card-main" role="button" tabIndex={0} onClick={() => onGo('product', product.id)} onKeyDown={handleKeyDown}><div className="product-card-image-wrap"><img src={product.image} alt={product.name} /><span className="product-card-badge">{product.featured ? 'Featured' : product.category}</span></div><div className="product-card-body"><div className="product-card-top"><span className="eyebrow">{product.category}</span></div><h3>{product.name}</h3><p>{product.origin || product.location}</p><div className="product-meta"><span>{product.grade}</span><span>{product.supplier}</span></div><div className="product-price-row"><strong>{product.price}</strong><span>{product.unit}</span></div></div></div><button type="button" className={`save-button ${isFavorite ? 'save-button--active' : ''}`} onClick={() => onToggleFavorite(product.id)} aria-label={isFavorite ? 'Remove favourite' : 'Add favourite'}><Icon name="Heart" size={17} /></button></article>;
}

export function FavouritesPage({ onGo }: { onGo: Go }) {
  const favoriteIds = getFavorites();
  const favorites = products.filter(product => favoriteIds.includes(product.id));

  return <div className="marketplace-page"><header className="market-header"><Logo /><div className="market-links"><a onClick={() => onGo('marketplace')} className="market-link--active">Marketplace</a><a>Saved</a><a>For suppliers</a></div><div className="market-actions"><button className="icon-button" aria-label="Favourites"><Icon name="Heart" size={17} /></button><button className="profile-chip"><span className="avatar avatar--blue">{getInitials(getDisplayName())}</span><span><b>{getDisplayName()}</b><small>Saved items</small></span><Icon name="ChevronDown" size={15} /></button></div></header><main className="market-main"><div className="market-hero"><div><span className="eyebrow">Saved items</span><h1>Your favourites.</h1><p>Products you save are shown here. This data stays on this device until you remove it.</p></div><div className="market-stats"><span><b>{favorites.length}</b><small>Saved</small></span><span><b>Local</b><small>Storage</small></span><span><b>Preview</b><small>Data only</small></span></div></div>{favorites.length === 0 ? <div className="empty-panel"><p>No products saved yet. Add a product to your favourites to see it here.</p><Button onClick={() => onGo('marketplace')} icon="ArrowLeft">Back to marketplace</Button></div> : <div className="product-grid">{favorites.map(product => <ProductCard key={product.id} product={product} onGo={onGo} isFavorite={true} onToggleFavorite={(productId) => { const nextFavorites = favoriteIds.filter(item => item !== productId); setFavorites(nextFavorites); window.dispatchEvent(new Event('exprotkisan:favorites:update')); }} />)}</div>}</main></div>;
}

export function ProductDetail({ onGo, productId }: { onGo: Go; productId: string }) {
  const favoriteIds = getFavorites();
  const product = products.find(item => item.id === productId);
  const gallery = [product?.image, products[0]?.image, products[1]?.image].filter(Boolean) as string[];

  const toggleFavorite = (id: string) => {
    const nextFavorites = favoriteIds.includes(id) ? favoriteIds.filter(item => item !== id) : [...favoriteIds, id];
    setFavorites(nextFavorites);
    window.dispatchEvent(new Event('exprotkisan:favorites:update'));
  };

  if (!product) {
    return <div className="marketplace-page"><header className="market-header"><Logo /><div className="market-links"><a onClick={() => onGo('marketplace')} className="market-link--active">Marketplace</a><a>Not found</a><a>For suppliers</a></div><div className="market-actions"><button className="icon-button" aria-label="Favourites"><Icon name="Heart" size={17} /></button><button className="profile-chip"><span className="avatar avatar--blue">{getInitials(getDisplayName())}</span><span><b>{getDisplayName()}</b><small>Buyer / supplier</small></span><Icon name="ChevronDown" size={15} /></button></div></header><main className="detail-main"><button className="back-link" onClick={() => onGo('marketplace')}><Icon name="ArrowLeft" size={15} /> Back to marketplace</button><div className="empty-panel"><p>Product not found. The requested product does not exist in the current catalog.</p><Button onClick={() => onGo('marketplace')} icon="ArrowLeft">Back to marketplace</Button></div></main></div>;
  }

  const isFavorite = favoriteIds.includes(product.id);
  const qualityDescription = product.qualityScore ? `${product.qualityScore}/100` : 'Not available yet';
  return <div className="marketplace-page"><header className="market-header"><Logo /><div className="market-links"><a onClick={() => onGo('marketplace')} className="market-link--active">Marketplace</a><a>How it works</a><a>For suppliers</a></div><div className="market-actions"><button className="icon-button" aria-label="Favourites" onClick={() => onGo('favourites')}><Icon name="Heart" size={17} /></button><button className="profile-chip"><span className="avatar avatar--blue">{getInitials(getDisplayName())}</span><span><b>{getDisplayName()}</b><small>Buyer / supplier</small></span><Icon name="ChevronDown" size={15} /></button></div></header><main className="detail-main"><button className="back-link" onClick={() => onGo('marketplace')}><Icon name="ArrowLeft" size={15} /> Back to marketplace</button><div className="detail-grid"><div><div className="detail-main-image"><img src={product.image} alt={product.name} /><span><Icon name="Sparkles" size={14} /> AI quality assessed</span></div><div className="detail-thumbs">{gallery.map((image, index) => <img key={`${image}-${index}`} src={image} alt="" />)}</div></div><section className="detail-info"><div className="detail-title-row"><div><span className="eyebrow">{product.category} · {product.origin || product.location}</span><h1>{product.name}</h1></div><button type="button" className={`save-button save-button--large ${isFavorite ? 'save-button--active' : ''}`} onClick={() => toggleFavorite(product.id)} aria-label={isFavorite ? 'Remove favourite' : 'Add favourite'}><Icon name="Heart" size={18} /></button></div><div className="supplier-row"><span className="avatar avatar--supplier">{getInitials(product.supplier || 'Supplier')}</span><span><small>Supplied by</small><b>{product.supplier || 'Supplier not available'} {product.supplierVerified ? <Icon name="BadgeCheck" size={14} /> : null}</b></span><StatusBadge>{product.supplierVerified ? 'Verified supplier' : 'Verification pending'}</StatusBadge></div><div className="detail-price"><strong>{product.price}</strong><span>{product.unit} · FOB {product.fobLocation || 'not available'}</span></div><div className="detail-spec-grid"><div><small>Available quantity</small><b>{product.quantity || 'Not available'}</b></div><div><small>Quality grade</small><b>{product.grade || 'Not available'}</b></div><div><small>Harvest date</small><b>{product.harvestDate || 'Not available'}</b></div><div><small>Origin</small><b>{product.origin || product.location || 'Not available'}</b></div></div><div className="cert-row"><span><Icon name="BadgeCheck" size={15} /> {product.certification || 'Certificate not available'}</span><span><Icon name="FileCheck2" size={15} /> {product.certifications?.join(', ') || 'Tests not available'}</span></div><p className="detail-description">{product.description || 'No product description is available yet.'}</p><div className="detail-actions"><Button onClick={() => onGo('order')} icon="ShoppingCart">Place an order</Button><Button variant="secondary" icon="ReceiptText">Send inquiry</Button></div><small className="detail-note"><Icon name="BadgeCheck" size={13} /> This product view is compatible with future backend data and live authentication flows.</small></section></div><section className="detail-bottom"><div><span className="eyebrow">AI-assisted assessment</span><h2>Quality you can read at a glance.</h2></div><div className="mini-quality"><div className="score-ring score-ring--small"><strong>{product.qualityScore ?? 0}</strong><small>/100</small></div><span><b>{product.grade || 'Grade unavailable'}</b><small>{qualityDescription === 'Not available yet' ? 'No assessment available yet' : 'Quality score available'}</small></span></div><Button variant="ghost" onClick={() => onGo('quality')}>View assessment <Icon name="ArrowRight" size={15} /></Button></section></main></div>;
}

export function BuyerDashboard({ onGo }: { onGo: Go }) {
  const favoriteCount = getFavorites().length;
  return <DashboardShell active="buyer" onGo={onGo} favoriteCount={favoriteCount}><PageHeader eyebrow="Buyer workspace" title="Buyer dashboard" description="No verified buyer activity is connected yet." action={<Button icon="Globe2" onClick={() => onGo('marketplace')}>Browse marketplace</Button>} /><div className="empty-panel"><p>No buyer data available yet. Connect the backend to load live orders, fulfilment, and sourcing data.</p></div></DashboardShell>;
}

export function AdminDashboard({ onGo }: { onGo: Go }) {
  const favoriteCount = getFavorites().length;
  return <DashboardShell active="admin" onGo={onGo} favoriteCount={favoriteCount}><PageHeader eyebrow="Admin control" title="Operations dashboard" description="This area is waiting for real production data." action={<Button variant="secondary" icon="BadgeCheck">View verification</Button>} /><div className="empty-panel"><p>No admin data is available yet.</p></div></DashboardShell>;
}

export function getCurrentUserName() {
  return getDisplayName();
}
