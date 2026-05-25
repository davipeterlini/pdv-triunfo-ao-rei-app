import React, { createContext, useContext, useState, useCallback } from "react";

type Language = "pt-BR" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  "pt-BR": {
    app_name: "PDV Triunfo ao Rei",
    welcome: "Bem-vindo ao PDV Triunfo",
    pos: "PDV",
    products: "Produtos",
    tables: "Mesas",
    orders: "Pedidos",
    customers: "Clientes",
    reports: "Relatorios",
    settings: "Configuracoes",
    sales: "Vendas",
    bookstore: "Livraria",
    cafe: "Cafe",
    all: "Todos",
    search: "Buscar...",
    add: "Adicionar",
    edit: "Editar",
    delete: "Excluir",
    save: "Salvar",
    cancel: "Cancelar",
    confirm: "Confirmar",
    logout: "Sair",
    login: "Entrar com Google",
    loading: "Carregando...",
    pending: "Pendente",
    preparing: "Preparando",
    ready: "Pronto",
    delivered: "Entregue",
    cancelled: "Cancelado",
    cash: "Dinheiro",
    credit: "Credito",
    debit: "Debito",
    pix: "PIX",
    gift: "Cartao Presente",
  },
  en: {
    app_name: "PDV Triunfo ao Rei",
    welcome: "Welcome to PDV Triunfo",
    pos: "POS",
    products: "Products",
    tables: "Tables",
    orders: "Orders",
    customers: "Customers",
    reports: "Reports",
    settings: "Settings",
    sales: "Sales",
    bookstore: "Bookstore",
    cafe: "Cafe",
    all: "All",
    search: "Search...",
    add: "Add",
    edit: "Edit",
    delete: "Delete",
    save: "Save",
    cancel: "Cancel",
    confirm: "Confirm",
    logout: "Logout",
    login: "Sign in with Google",
    loading: "Loading...",
    pending: "Pending",
    preparing: "Preparing",
    ready: "Ready",
    delivered: "Delivered",
    cancelled: "Cancelled",
    cash: "Cash",
    credit: "Credit",
    debit: "Debit",
    pix: "PIX",
    gift: "Gift Card",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("pt-BR");

  const t = useCallback(
    (key: string): string => {
      return translations[language][key] || key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};