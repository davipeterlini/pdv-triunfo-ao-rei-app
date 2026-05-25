import React, { useState } from "react";
import { Search, Plus, Edit2, Trash2, Package } from "lucide-react";
import type { Product, ProductType } from "../../types";
import { useToast } from "../../contexts/ToastContext";

const mockProducts: Product[] = [
  { id: "1", type: ProductType.BOOK, name: "O Senhor dos Aneis", price: 89.90, author: "J.R.R. Tolkien", isbn: "978-853361617-4", categoryId: "1", stock: 12 },
  { id: "2", type: ProductType.BOOK, name: "Harry Potter e a Pedra Filosofal", price: 59.90, author: "J.K. Rowling", isbn: "978-853251-101-0", categoryId: "1", stock: 8 },
  { id: "3", type: ProductType.BEVERAGE, name: "Cafe Expresso", price: 8.90, categoryId: "2", preparationTime: 5 },
  { id: "4", type: ProductType.BEVERAGE, name: "Capuccino", price: 14.90, categoryId: "2", preparationTime: 7 },
  { id: "5", type: ProductType.FOOD, name: "Bolo de Chocolate", price: 22.90, categoryId: "3", preparationTime: 10 },
  { id: "6", type: ProductType.BOOK, name: "Clean Code", price: 129.90, author: "Robert C. Martin", isbn: "978-013235-088-4", categoryId: "1", stock: 5 },
  { id: "7", type: ProductType.BEVERAGE, name: "Cha Mate", price: 12.90, categoryId: "2", preparationTime: 3 },
  { id: "8", type: ProductType.FOOD, name: "Sanduiche Natural", price: 28.90, categoryId: "3", preparationTime: 8 },
];

export const ProductsView: React.FC = () => {
  const { showToast } = useToast();
  const [products] = useState<Product[]>(mockProducts);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.author?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchesType = selectedType === "all" || p.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleDelete = (product: Product) => {
    showToast(`${product.name} removido`, "success");
  };

  const handleEdit = (product: Product) => {
    showToast(`Editando ${product.name}`, "info");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Produtos
          </h2>
          <p className="text-white/50 mt-1">{products.length} produtos cadastrados</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium hover:opacity-90 transition-opacity">
          <Plus size={18} />
          <span>Novo Produto</span>
        </button>
      </div>

      <div className="flex gap-4 items-center">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Buscar produtos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500/50"
          />
        </div>
        <div className="flex gap-2">
          {[
            { id: "all", label: "Todos" },
            { id: ProductType.BOOK, label: "Livros" },
            { id: ProductType.BEVERAGE, label: "Bebidas" },
            { id: ProductType.FOOD, label: "Alimentos" },
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedType === type.id
                  ? "bg-gradient-to-r from-blue-500 to-violet-500 text-white"
                  : "bg-white/[0.03] text-white/50 hover:bg-white/[0.06]"
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th className="text-left p-4 text-sm font-medium text-white/50">Produto</th>
                <th className="text-left p-4 text-sm font-medium text-white/50">Tipo</th>
                <th className="text-left p-4 text-sm font-medium text-white/50">Preco</th>
                <th className="text-left p-4 text-sm font-medium text-white/50">Estoque</th>
                <th className="text-right p-4 text-sm font-medium text-white/50">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-white/[0.05] hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center">
                        <Package size={18} className="text-white/60" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{product.name}</p>
                        {product.author && (
                          <p className="text-xs text-white/40">{product.author}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      product.type === ProductType.BOOK ? "bg-amber-500/20 text-amber-400" :
                      product.type === ProductType.BEVERAGE ? "bg-blue-500/20 text-blue-400" :
                      "bg-green-500/20 text-green-400"
                    }`}>
                      {product.type === ProductType.BOOK ? "Livro" :
                       product.type === ProductType.BEVERAGE ? "Bebida" : "Alimento"}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-medium text-white">
                      R$ {product.price.toFixed(2).replace(".", ",")}
                    </span>
                  </td>
                  <td className="p-4">
                    {product.stock !== undefined ? (
                      <span className={`text-sm ${product.stock < 5 ? "text-red-400" : "text-white/60"}`}>
                        {product.stock} unid.
                      </span>
                    ) : (
                      <span className="text-sm text-white/30">-</span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.05] transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(product)}
                        className="p-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};