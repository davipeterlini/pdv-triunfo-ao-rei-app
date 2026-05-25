import React, { useState } from "react";
import { Plus, Edit2, Trash2, Users, MapPin } from "lucide-react";
import type { Table, TableStatus } from "../../types";
import { useToast } from "../../contexts/ToastContext";

const mockTables: Table[] = [
  { id: "1", number: 1, capacity: 4, location: "Salao Principal", status: TableStatus.OCCUPIED },
  { id: "2", number: 2, capacity: 2, location: "Salao Principal", status: TableStatus.AVAILABLE },
  { id: "3", number: 3, capacity: 6, location: "Varanda", status: TableStatus.OCCUPIED },
  { id: "4", number: 4, capacity: 4, location: "Varanda", status: TableStatus.AVAILABLE },
  { id: "5", number: 5, capacity: 8, location: "Sala Privativa", status: TableStatus.AVAILABLE },
  { id: "6", number: 6, capacity: 2, location: "Salao Principal", status: TableStatus.OCCUPIED },
];

export const TablesView: React.FC = () => {
  const { showToast } = useToast();
  const [tables] = useState<Table[]>(mockTables);

  const handleDelete = (table: Table) => {
    showToast(`Mesa ${table.number} removida`, "success");
  };

  const handleEdit = (table: Table) => {
    showToast(`Editando mesa ${table.number}`, "info");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Mesas
          </h2>
          <p className="text-white/50 mt-1">
            {tables.filter((t) => t.status === TableStatus.AVAILABLE).length} de {tables.length} disponiveis
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium hover:opacity-90 transition-opacity">
          <Plus size={18} />
          <span>Nova Mesa</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tables.map((table) => (
          <div
            key={table.id}
            className={`glass-card p-5 hover:bg-white/[0.05] transition-all ${
              table.status === TableStatus.OCCUPIED ? "border-green-500/30" : ""
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  table.status === TableStatus.OCCUPIED
                    ? "bg-gradient-to-br from-green-500/20 to-emerald-500/20"
                    : "bg-gradient-to-br from-blue-500/20 to-violet-500/20"
                }`}>
                  <span className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {table.number}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Mesa {table.number}</p>
                  <div className="flex items-center gap-1 text-xs text-white/40 mt-0.5">
                    <MapPin size={12} />
                    {table.location}
                  </div>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                table.status === TableStatus.OCCUPIED
                  ? "bg-green-500/20 text-green-400"
                  : "bg-white/10 text-white/40"
              }`}>
                {table.status === TableStatus.OCCUPIED ? "Ocupada" : "Disponivel"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
              <Users size={14} />
              <span>{table.capacity} lugares</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEdit(table)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] text-white/60 hover:text-white transition-colors"
              >
                <Edit2 size={14} />
                <span className="text-sm">Editar</span>
              </button>
              <button
                onClick={() => handleDelete(table)}
                className="p-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};