import React, { useState } from "react";
import { Search, ShoppingCart, Trash2, CreditCard, Banknote, QrCode, Gift } from "lucide-react";
import type { CartItem, Product, PaymentMethod, ProductType } from "../../types";
import { useToast } from "../../contexts/ToastContext";

const mockProducts: Product[] = [
  { id: "1", type: ProductType.BOOK, name: "O Senhor dos Aneis", price: 89.90, author: "J.R.R. Tolkien", isbn: "978-853361617-4", categoryId: "1", stock: 12 },
  { id: "2", type: ProductType.BOOK, name: "Harry Potter e a Pedra Filosofal", price: 59.90, author: "J.K. Rowling", isbn: "978-853251-101-0", categoryId: "1", stock: 8 },
  { id: "3", type: ProductType.BEVERAGE, name: "Cafe Expresso", price: 8.90, categoryId: "2", preparationTime: 5 },
  { id: "4", type: ProductType.BEVERAGE, name: "Capuccino", price: 14.90, categoryId: "2", preparationTime: 7 },
  { id: "5", type: ProductType.FOOD, name: "Bolo de Chocolate", price: 22.90, categoryId: "3", preparationTime: 10, ingredients: ["Farinha", "Chocolate", "Ovos"] },
  { id: "6", type: ProductType.BOOK, name: "Clean Code", price: 129.90, author: "Robert C. Martin", isbn: "978-013235-088-4", categoryId: "1", stock: 5 },
  { id: "7", type: ProductType.BEVERAGE, name: "Cha Mate", price: 12.90, categoryId: "2", preparationTime: 3 },
  { id: "8", type: ProductType.FOOD, name: "Sanduiche Natural", price: 28.90, categoryId: "3", preparationTime: 8, ingredients: ["Pao Integral", "Frango", "Alface"] },
];

export const POSView: React.FC = () => {
  const { showToast } = useToast();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTable, setSelectedTable] = useState<string>("");

  const categories = [
    { id: "all", label: "Todos" },
    { id: "book", label: "Livros" },
    { id: "beverage", label: "Bebidas" },
    { id: "food", label: "Alimentos" },
  ];

  const filteredProducts = mockProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.author?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchesCategory = selectedCategory === "all" || p.type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`${product.name} adicionado`, "success");
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const paymentMethods: { id: PaymentMethod; label: string; icon: React.ElementType }[] = [
    { id: PaymentMethod.CASH, label: "Dinheiro", icon: Banknote },
    { id: PaymentMethod.CREDIT, label: "Credito", icon: CreditCard },
    { id: PaymentMethod.DEBIT, label: "Debito", icon: CreditCard },
    { id: PaymentMethod.PIX, label: "PIX", icon: QrCode },
    { id: PaymentMethod.GIFT, label: "Vale", icon: Gift },
  ];

  const finishSale = (paymentMethod: PaymentMethod) => {
    if (cart.length === 0) {
      showToast("Adicione itens ao carrinho", "warning");
      return;
    }
    showToast(`Venda concluida - ${paymentMethod}`, "success");
    setCart([]);
  };

  return (
    <div className="flex gap-6 h-[calc(100vh-8rem)]">
      {/* Products Panel */}
      <div className="flex-1 flex flex-col glass-card">
        <div className="p-4 border-b border-white/[0.08]">
          <h3 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Produtos
          </h3>
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                placeholder="Buscar produto..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500/50"
              />
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r from-blue-500 to-violet-500 text-white"
                    : "bg-white/[0.03] text-white/50 hover:bg-white/[0.06]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.05] hover:border-white/[0.1] transition-all text-left group"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    product.type === ProductType.BOOK ? "bg-amber-500/20 text-amber-400" :
                    product.type === ProductType.BEVERAGE ? "bg-blue-500/20 text-blue-400" :
                    "bg-green-500/20 text-green-400"
                  }`}>
                    {product.type === ProductType.BOOK ? "Livro" :
                     product.type === ProductType.BEVERAGE ? "Bebida" : "Alimento"}
                  </span>
                  {product.stock !== undefined && (
                    <span className="text-xs text-white/30">{product.stock}</span>
                  )}
                </div>
                <p className="text-sm font-medium text-white group-hover:text-blue-300 transition-colors line-clamp-2">
                  {product.name}
                </p>
                {product.author && (
                  <p className="text-xs text-white/40 mt-1">{product.author}</p>
                )}
                <p className="text-lg font-bold text-white mt-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Panel */}
      <div className="w-80 flex flex-col glass-card">
        <div className="p-4 border-b border-white/[0.08]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Carrinho
            </h3>
            <span className="text-sm text-white/40">{cart.length} itens</span>
          </div>
          <select
            value={selectedTable}
            onChange={(e) => setSelectedTable(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-blue-500/50"
          >
            <option value="">Sem mesa</option>
            <option value="1">Mesa 1</option>
            <option value="2">Mesa 2</option>
            <option value="3">Mesa 3</option>
          </select>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingCart size={48} className="text-white/10 mb-3" />
              <p className="text-white/30 text-sm">Carrinho vazio</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02]">
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{item.product.name}</p>
                  <p className="text-xs text-white/40">R$ {item.product.price.toFixed(2).replace(".", ",")}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.product.id, -1)}
                    className="w-6 h-6 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-white/60 text-sm"
                  >
                    -
                  </button>
                  <span className="text-sm font-medium text-white w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, 1)}
                    className="w-6 h-6 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-white/60 text-sm"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-1 text-red-400/60 hover:text-red-400"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="p-4 border-t border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-white/50">Total</span>
            <span className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              R$ {cartTotal.toFixed(2).replace(".", ",")}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => finishSale(method.id)}
                  className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
                >
                  <Icon size={16} className="text-white/60" />
                  <span className="text-xs text-white/60">{method.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};