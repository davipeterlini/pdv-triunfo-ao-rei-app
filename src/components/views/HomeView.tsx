import React from "react";
import { useAuth } from "../../contexts/AuthContext";
import { TrendingUp, ShoppingCart, Users, Receipt } from "lucide-react";

export const HomeView: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: "Vendas Hoje", value: "R$ 2.450,00", change: "+12%", icon: TrendingUp, color: "from-green-500/20 to-emerald-500/20" },
    { label: "Pedidos", value: "47", change: "+5%", icon: ShoppingCart, color: "from-blue-500/20 to-indigo-500/20" },
    { label: "Clientes", value: "128", change: "+3%", icon: Users, color: "from-violet-500/20 to-purple-500/20" },
    { label: "Ticket Medio", value: "R$ 52,00", change: "+8%", icon: Receipt, color: "from-amber-500/20 to-orange-500/20" },
  ];

  const recentOrders = [
    { id: "001", customer: "Maria Silva", items: 3, total: "R$ 89,90", status: "Pendente" },
    { id: "002", customer: "Joao Santos", items: 5, total: "R$ 234,50", status: "Preparando" },
    { id: "003", customer: "Ana Costa", items: 2, total: "R$ 156,00", status: "Pronto" },
    { id: "004", customer: "Carlos Lima", items: 4, total: "R$ 78,00", status: "Entregue" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Bem-vindo, {user?.name?.split(" ")[0]}!
          </h2>
          <p className="text-white/50 mt-1">Resumo do seu Ponto de Venda</p>
        </div>
        <div className="text-sm text-white/30">
          {new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card p-5 hover:bg-white/[0.05] transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.color}`}>
                  <Icon size={20} className="text-white/80" />
                </div>
                <span className="text-xs font-medium text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                  {stat.change}
                </span>
              </div>
              <p className="text-white/50 text-sm">{stat.label}</p>
              <p className="text-2xl font-bold text-white mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Pedidos Recentes
          </h3>
          <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
            Ver todos
          </button>
        </div>
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center">
                  <span className="text-white/60 text-sm font-medium">#{order.id}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{order.customer}</p>
                  <p className="text-xs text-white/40">{order.items} itens</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-white">{order.total}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  order.status === "Pendente" ? "bg-amber-500/20 text-amber-400" :
                  order.status === "Preparando" ? "bg-blue-500/20 text-blue-400" :
                  order.status === "Pronto" ? "bg-green-500/20 text-green-400" :
                  "bg-white/10 text-white/40"
                }`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button className="glass-card p-5 text-left hover:bg-white/[0.05] transition-all group">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 group-hover:from-blue-500/30 group-hover:to-violet-500/30 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-white group-hover:text-blue-300 transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Novo Pedido
              </p>
              <p className="text-sm text-white/40">Iniciar uma nova venda</p>
            </div>
          </div>
        </button>
        <button className="glass-card p-5 text-left hover:bg-white/[0.05] transition-all group">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 group-hover:from-green-500/30 group-hover:to-emerald-500/30 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-white group-hover:text-green-300 transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Gerenciar Mesas
              </p>
              <p className="text-sm text-white/40">Ver ocupaçao das mesas</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};