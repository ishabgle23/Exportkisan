import {
  ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BarChart3, Bell, Bookmark, Boxes, Check, ChevronDown,
  ChevronRight, CircleHelp, CircleUserRound, ClipboardCheck, Clock3, CloudUpload, FileCheck2, FileText,
  Filter, Globe2, Headphones, Heart, Leaf, LayoutDashboard, LogOut, MapPin, Menu, Package, PanelLeftClose,
  Plus, ReceiptText, Search, Settings, Ship, ShoppingCart, Sparkles, Sprout, Store, Truck, UploadCloud,
  WalletCards, X, type LucideIcon
} from 'lucide-react';

export const icons: Record<string, LucideIcon> = {
  ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BarChart3, Bell, Bookmark, Boxes, Check, ChevronDown,
  ChevronRight, CircleHelp, CircleUserRound, ClipboardCheck, Clock3, CloudUpload, FileCheck2, FileText,
  Filter, Globe2, Headphones, Heart, Leaf, LayoutDashboard, LogOut, MapPin, Menu, Package, PanelLeftClose,
  Plus, ReceiptText, Search, Settings, Ship, ShoppingCart, Sparkles, Sprout, Store, Truck, UploadCloud,
  WalletCards, X
};

export function Icon({ name, size = 18, strokeWidth = 1.8 }: { name: string; size?: number; strokeWidth?: number }) {
  const Component = icons[name] ?? Leaf;
  return <Component size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}
