import React from "react";
import { LayoutDashboard, Receipt, Package, LayoutGrid, ShoppingCart, Users, BarChart3, Settings } from "lucide-react";
import type { View } from "../../types";

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const navItems: Array<{ id: View; label: string; icon: React.ElementType }> = [
  { id: "home", label: "Inicio", icon: LayoutDashboard },
  { id: "pos", label: "PDV", icon: Receipt },
  { id: "products", label: "Produtos", icon: Package },
  { id: "tables", label: "Mesas", icon: LayoutGrid },
  { id: "orders", label: "Pedidos", icon: ShoppingCart },
  { id: "customers", label: "Clientes", icon: Users },
  { id: "reports", label: "Relatorios", icon: BarChart3 },
  { id: "settings", label: "Configuracoes", icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  return (
    <aside className="w-16 md:w-60 bg-[#1e293b] border-r border-white/[0.08] flex flex-col flex-shrink-0">
      <div className="p-4 border-b border-white/[0.08]">
        <div className="hidden md:flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2" />
            </svg>
          </div>
          <span className="font-bold text-white text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Triunfo ao Rei
          </span>
        </div>
      </div>
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-blue-500/20 to-violet-500/20 text-white border border-blue-500/30"
                  : "text-white/50 hover:bg-white/[0.03] hover:text-white/80"
              }`}
            >
              <Icon size={18} className={isActive ? "text-blue-400" : ""} />
              <span className="hidden md:block font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/[0.08]">
        <div className="hidden md:block text-xs text-white/30">
          v0.1.0
        </div>
      </div>
    </aside>
  );
};