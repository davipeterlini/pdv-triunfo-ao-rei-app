import React from "react";
import { TrendingUp, Book, Coffee, Calendar, DollarSign, BarChart3 } from "lucide-react";

export const ReportsView: React.FC = () => {
  const salesData = [
    { label: "Esta Semana", value: "R$ 12.450,00", change: "+15%" },
    { label: "Este Mes", value: "R$ 48.230,00", change: "+8%" },
    { label: "Este Ano", value: "R$ 312.890,00", change: "+12%" },
  ];

  const revenueByCategory = [
    { label: "Livraria", value: 185000, percentage: 59, color: "from-amber-500 to-orange-500" },
    { label: "Cafe", value: 127890, percentage: 41, color: "from-blue-500 to-indigo-500" },
  ];

  const bestSellers = [
    { name: "O Senhor dos Aneis", type: "Livro", sales: 45, revenue: "R$ 4.045,50" },
    { name: "Cafe Expresso", type: "Bebida", sales: 312, revenue: "R$ 2.776,80" },
    { name: "Harry Potter", type: "Livro", sales: 38, revenue: "R$ 2.276,20" },
    { name: "Capuccino", type: "Bebida", sales: 287, revenue: "R$ 4.278,30" },
    { name: "Bolo de Chocolate", type: "Alimento", sales: 156, revenue: "R$ 3.572,40" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Relatorios
        </h2>
        <p className="text-white/50 mt-1">Visao geral do seu negocio</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {salesData.map((data) => (
          <div key={data.label} className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white/50 text-sm">{data.label}</span>
              <span className="text-xs font-medium text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                {data.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {data.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue by Category */}
        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold text-white mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Faturamento por Categoria
          </h3>
          <div className="space-y-6">
            {revenueByCategory.map((cat) => (
              <div key={cat.label}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {cat.label === "Livraria" ? (
                      <Book size={18} className="text-amber-400" />
                    ) : (
                      <Coffee size={18} className="text-blue-400" />
                    )}
                    <span className="text-sm font-medium text-white">{cat.label}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-white/60">R$ {cat.value.toLocaleString("pt-BR")}</span>
                    <span className="text-xs font-medium text-white/40">{cat.percentage}%</span>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Sellers */}
        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold text-white mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Mais Vendidos
          </h3>
          <div className="space-y-4">
            {bestSellers.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center text-xs font-medium text-white/60">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{item.name}</p>
                    <p className="text-xs text-white/40">{item.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{item.revenue}</p>
                  <p className="text-xs text-white/40">{item.sales} vendas</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20">
            <DollarSign size={20} className="text-green-400" />
          </div>
          <div>
            <p className="text-xs text-white/50">Ticket Medio</p>
            <p className="text-lg font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              R$ 52,00
            </p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20">
            <BarChart3 size={20} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-white/50">Produtos</p>
            <p className="text-lg font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              128
            </p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20">
            <Calendar size={20} className="text-amber-400" />
          </div>
          <div>
            <p className="text-xs text-white/50">Pedidos/Dia</p>
            <p className="text-lg font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              47
            </p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20">
            <TrendingUp size={20} className="text-violet-400" />
          </div>
          <div>
            <p className="text-xs text-white/50">Crescimento</p>
            <p className="text-lg font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              +12%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};