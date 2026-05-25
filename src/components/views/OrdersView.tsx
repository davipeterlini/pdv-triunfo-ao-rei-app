import React, { useState } from "react";
import { Search, Eye, Clock, CheckCircle, XCircle } from "lucide-react";
import type { Order, OrderStatus } from "../../types";
import { useToast } from "../../contexts/ToastContext";

const mockOrders: Order[] = [
  { id: "1", items: [{ id: "1", productId: "1", productName: "O Senhor dos Aneis", quantity: 1, unitPrice: 89.90, subtotal: 89.90 }], status: OrderStatus.PENDING, totalAmount: 89.90, paymentMethod: "pix" as any, createdAt: new Date() },
  { id: "2", items: [{ id: "2", productId: "3", productName: "Cafe Expresso", quantity: 2, unitPrice: 8.90, subtotal: 17.80 }], status: OrderStatus.PREPARING, totalAmount: 17.80, paymentMethod: "cash" as any, createdAt: new Date() },
  { id: "3", items: [{ id: "3", productId: "5", productName: "Bolo de Chocolate", quantity: 1, unitPrice: 22.90, subtotal: 22.90 }], status: OrderStatus.READY, totalAmount: 22.90, paymentMethod: "credit" as any, createdAt: new Date() },
];

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: React.ElementType }> = {
  [OrderStatus.PENDING]: { label: "Pendente", color: "bg-amber-500/20 text-amber-400", icon: Clock },
  [OrderStatus.PREPARING]: { label: "Preparando", color: "bg-blue-500/20 text-blue-400", icon: Clock },
  [OrderStatus.READY]: { label: "Pronto", color: "bg-green-500/20 text-green-400", icon: CheckCircle },
  [OrderStatus.DELIVERED]: { label: "Entregue", color: "bg-white/10 text-white/40", icon: CheckCircle },
  [OrderStatus.CANCELLED]: { label: "Cancelado", color: "bg-red-500/20 text-red-400", icon: XCircle },
};

export const OrdersView: React.FC = () => {
  const { showToast } = useToast();
  const [orders] = useState<Order[]>(mockOrders);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const filteredOrders = orders.filter((o) => {
    const matchesSearch = o.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = selectedStatus === "all" || o.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Pedidos
          </h2>
          <p className="text-white/50 mt-1">{orders.length} pedidos</p>
        </div>
      </div>

      <div className="flex gap-4 items-center flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Buscar pedido..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500/50"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {[
            { id: "all", label: "Todos" },
            ...Object.entries(statusConfig).map(([key, config]) => ({
              id: key,
              label: config.label,
            })),
          ].map((status) => (
            <button
              key={status.id}
              onClick={() => setSelectedStatus(status.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedStatus === status.id
                  ? "bg-gradient-to-r from-blue-500 to-violet-500 text-white"
                  : "bg-white/[0.03] text-white/50 hover:bg-white/[0.06]"
              }`}
            >
              {status.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredOrders.map((order) => {
          const config = statusConfig[order.status];
          const StatusIcon = config.icon;
          return (
            <div key={order.id} className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-white/60">#{order.id}</span>
                  <span className={`flex items-center gap-1.5 text-xs px-2 py-1 rounded-full ${config.color}`}>
                    <StatusIcon size={12} />
                    {config.label}
                  </span>
                </div>
                <span className="text-lg font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  R$ {order.totalAmount.toFixed(2).replace(".", ",")}
                </span>
              </div>
              <div className="space-y-2 mb-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="text-white/70">{item.quantity}x {item.productName}</span>
                    <span className="text-white/50">R$ {item.subtotal.toFixed(2).replace(".", ",")}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.08]">
                <span className="text-xs text-white/30">
                  {order.createdAt.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                </span>
                <div className="flex gap-2">
                  {order.status === OrderStatus.PENDING && (
                    <button
                      onClick={() => showToast(`Pedido #${order.id} em preparacao`, "info")}
                      className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-400 text-sm hover:bg-blue-500/30 transition-colors"
                    >
                      Iniciar Preparo
                    </button>
                  )}
                  {order.status === OrderStatus.PREPARING && (
                    <button
                      onClick={() => showToast(`Pedido #${order.id} pronto`, "success")}
                      className="px-3 py-1.5 rounded-lg bg-green-500/20 text-green-400 text-sm hover:bg-green-500/30 transition-colors"
                    >
                      Marcar Pronto
                    </button>
                  )}
                  {order.status === OrderStatus.READY && (
                    <button
                      onClick={() => showToast(`Pedido #${order.id} entregue`, "success")}
                      className="px-3 py-1.5 rounded-lg bg-white/10 text-white/70 text-sm hover:bg-white/20 transition-colors"
                    >
                      Confirmar Entrega
                    </button>
                  )}
                  <button className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.05] transition-colors">
                    <Eye size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};