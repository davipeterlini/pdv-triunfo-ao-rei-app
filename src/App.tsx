import React, { lazy, Suspense, useState } from "react";
import { Header } from "./components/layout/Header";
import { Sidebar } from "./components/layout/Sidebar";
import { LoginScreen } from "./components/auth/LoginScreen";
import { useAuth } from "./contexts/AuthContext";
import type { View } from "./types";

const HomeView = lazy(() => import("./components/views/HomeView").then((m) => ({ default: m.HomeView })));
const POSView = lazy(() => import("./components/views/POSView").then((m) => ({ default: m.POSView })));
const ProductsView = lazy(() => import("./components/views/ProductsView").then((m) => ({ default: m.ProductsView })));
const TablesView = lazy(() => import("./components/views/TablesView").then((m) => ({ default: m.TablesView })));
const OrdersView = lazy(() => import("./components/views/OrdersView").then((m) => ({ default: m.OrdersView })));
const CustomersView = lazy(() => import("./components/views/CustomersView").then((m) => ({ default: m.CustomersView })));
const ReportsView = lazy(() => import("./components/views/ReportsView").then((m) => ({ default: m.ReportsView })));
const SettingsView = lazy(() => import("./components/views/SettingsView").then((m) => ({ default: m.SettingsView })));

const App: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState<View>("home");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0f172a]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
          <p className="text-white/50 text-sm">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  const renderView = () => {
    switch (currentView) {
      case "home":
        return <HomeView />;
      case "pos":
        return <POSView />;
      case "products":
        return <ProductsView />;
      case "tables":
        return <TablesView />;
      case "orders":
        return <OrdersView />;
      case "customers":
        return <CustomersView />;
      case "reports":
        return <ReportsView />;
      case "settings":
        return <SettingsView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0f172a] text-white overflow-hidden">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-full">
                <div className="w-8 h-8 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
              </div>
            }
          >
            {renderView()}
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default App;