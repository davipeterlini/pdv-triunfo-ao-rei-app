import React, { useState } from "react";
import { Search, Plus, Edit2, Trash2, Users, Phone, Mail, Gift } from "lucide-react";
import type { Customer } from "../../types";
import { useToast } from "../../contexts/ToastContext";

const mockCustomers: Customer[] = [
  { id: "1", name: "Maria Silva", phone: "(11) 99999-1111", email: "maria.silva@email.com", loyaltyPoints: 1250, createdAt: new Date("2024-01-15") },
  { id: "2", name: "Joao Santos", phone: "(11) 99999-2222", email: "joao.santos@email.com", loyaltyPoints: 3400, createdAt: new Date("2023-11-20") },
  { id: "3", name: "Ana Costa", phone: "(11) 99999-3333", email: "ana.costa@email.com", loyaltyPoints: 890, createdAt: new Date("2024-03-10") },
  { id: "4", name: "Carlos Lima", phone: "(11) 99999-4444", email: "carlos.lima@email.com", loyaltyPoints: 2100, createdAt: new Date("2023-06-05") },
];

export const CustomersView: React.FC = () => {
  const { showToast } = useToast();
  const [customers] = useState<Customer[]>(mockCustomers);
  const [search, setSearch] = useState("");

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (c.email?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
    (c.phone?.includes(search) ?? false)
  );

  const handleDelete = (customer: Customer) => {
    showToast(`${customer.name} removido`, "success");
  };

  const handleEdit = (customer: Customer) => {
    showToast(`Editando ${customer.name}`, "info");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Clientes
          </h2>
          <p className="text-white/50 mt-1">{customers.length} clientes cadastrados</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium hover:opacity-90 transition-opacity">
          <Plus size={18} />
          <span>Novo Cliente</span>
        </button>
      </div>

      <div className="relative max-w-md">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
        <input
          type="text"
          placeholder="Buscar clientes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500/50"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCustomers.map((customer) => (
          <div key={customer.id} className="glass-card p-5 hover:bg-white/[0.05] transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {customer.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-white">{customer.name}</p>
                  <div className="flex items-center gap-1 text-xs text-white/40 mt-0.5">
                    <Gift size={12} className="text-amber-400" />
                    <span>{customer.loyaltyPoints} pontos</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleEdit(customer)}
                  className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.05] transition-colors"
                >
                  <Edit2 size={14} />
                </button>
                <button
                  onClick={() => handleDelete(customer)}
                  className="p-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              {customer.phone && (
                <div className="flex items-center gap-2 text-white/50">
                  <Phone size={14} />
                  <span>{customer.phone}</span>
                </div>
              )}
              {customer.email && (
                <div className="flex items-center gap-2 text-white/50">
                  <Mail size={14} />
                  <span className="truncate">{customer.email}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};