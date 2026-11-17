import { useState } from 'react';
import { products } from '../data/mockData';
import type { Screen } from '../types';
import { Icon } from './icons';
import { Button, DashboardShell, StatusBadge } from './Platform';

type Go = (screen: Screen, productId?: string) => void;

function Shell({ active, onGo, children }: { active: Screen; onGo: Go; children: React.ReactNode }) {
  return <DashboardShell active={active} onGo={onGo}>{children}</DashboardShell>;
}

function PageHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: React.ReactNode }) {
  return <div className="page-header"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div><div className="page-header-actions">{action}</div></div>;
}

export function Order({ onGo }: { onGo: Go }) {
  return <Shell active="order" onGo={onGo}><PageHeader eyebrow="Trade workspace" title="Order & payment" description="No live orders are connected yet." action={<StatusBadge tone="blue">No active orders</StatusBadge>} /><div className="empty-panel"><p>No orders available.</p><Button onClick={() => onGo('marketplace')} icon="ArrowLeft">Back to marketplace</Button></div></Shell>;
}

export function Documents({ onGo }: { onGo: Go }) {
  return <Shell active="documents" onGo={onGo}><PageHeader eyebrow="Export documents" title="Document centre" description="No documents are available until backend data is connected." action={<Button icon="UploadCloud">Upload document</Button>} /><div className="empty-panel"><p>No documents available yet.</p></div></Shell>;
}

export function Shipment({ onGo }: { onGo: Go }) {
  return <Shell active="shipment" onGo={onGo}><PageHeader eyebrow="Logistics visibility" title="Shipment tracking" description="No shipment data is available yet." action={<Button variant="secondary" icon="CircleHelp">Shipment support</Button>} /><div className="empty-panel"><p>No shipments available yet.</p></div></Shell>;
}

export function BuyerDashboard({ onGo }: { onGo: Go }) {
  return <Shell active="buyer" onGo={onGo}><PageHeader eyebrow="Buyer workspace" title="Buyer dashboard" description="No verified buyer data is available yet." action={<Button icon="Globe2" onClick={() => onGo('marketplace')}>Browse marketplace</Button>} /><div className="empty-panel"><p>No buyer activity is available yet.</p></div></Shell>;
}

export function AdminDashboard({ onGo }: { onGo: Go }) {
  return <Shell active="admin" onGo={onGo}><PageHeader eyebrow="Admin control" title="Operations dashboard" description="This view is ready for live backend data." action={<Button variant="secondary" icon="BadgeCheck">View verification</Button>} /><div className="empty-panel"><p>No admin data available yet.</p></div></Shell>;
}

export function Listing({ onGo }: { onGo: Go }) {
  return <Shell active="listing" onGo={onGo}><PageHeader eyebrow="Catalogue" title="Product listings" description="This section is currently empty until a live product catalog is connected." action={<Button icon="Plus" onClick={() => onGo('marketplace')}>Browse marketplace</Button>} /><div className="empty-panel"><p>{products.length ? 'Sample listings are shown only in preview mode.' : 'No products listed yet.'}</p></div></Shell>;
}

export function Verification({ onGo }: { onGo: Go }) {
  return <Shell active="verification" onGo={onGo}><PageHeader eyebrow="Profile & trust" title="Verification center" description="No verification records are available yet." action={<Button variant="secondary" icon="CircleHelp">How it works</Button>} /><div className="empty-panel"><p>Verification data is pending backend sync.</p></div></Shell>;
}

export function Quality({ onGo }: { onGo: Go }) {
  return <Shell active="quality" onGo={onGo}><PageHeader eyebrow="AI quality" title="Quality assessment" description="No assessment results are available yet." action={<Button variant="secondary" icon="Sparkles">Upload sample</Button>} /><div className="empty-panel"><p>No AI quality assessments are available yet.</p></div></Shell>;
}
