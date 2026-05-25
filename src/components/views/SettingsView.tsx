import React from "react";
import { User, Bell, Shield, Palette, Globe } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

export const SettingsView: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const settingsSections = [
    {
      title: "Conta",
      items: [
        { icon: User, label: "Editar Perfil", description: "Atualize suas informacoes" },
        { icon: Shield, label: "Seguranca", description: "Alterar senha, 2FA" },
      ],
    },
    {
      title: "Preferencias",
      items: [
        { icon: Globe, label: "Idioma", description: language === "pt-BR" ? "Portugues (Brasil)" : "English" },
        { icon: Bell, label: "Notificacoes", description: "Configure alertas" },
        { icon: Palette, label: "Aparencia", description: "Tema escuro ativado" },
      ],
    },
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Configuracoes
        </h2>
        <p className="text-white/50 mt-1">Gerencie suas preferencias</p>
      </div>

      {settingsSections.map((section) => (
        <div key={section.title} className="glass-card p-5">
          <h3 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {section.title}
          </h3>
          <div className="space-y-2">
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className="w-full flex items-center justify-between p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 rounded-lg bg-blue-500/10">
                      <Icon size={18} className="text-blue-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-white">{item.label}</p>
                      <p className="text-xs text-white/40">{item.description}</p>
                    </div>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="text-white/20">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="glass-card p-5">
        <h3 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Idioma
        </h3>
        <div className="flex gap-3">
          <button
            onClick={() => setLanguage("pt-BR")}
            className={`flex-1 p-4 rounded-xl border transition-all ${
              language === "pt-BR"
                ? "border-blue-500/50 bg-blue-500/10"
                : "border-white/[0.08] hover:bg-white/[0.03]"
            }`}
          >
            <p className="text-sm font-medium text-white">Portugues (Brasil)</p>
            <p className="text-xs text-white/40 mt-1">pt-BR</p>
          </button>
          <button
            onClick={() => setLanguage("en")}
            className={`flex-1 p-4 rounded-xl border transition-all ${
              language === "en"
                ? "border-blue-500/50 bg-blue-500/10"
                : "border-white/[0.08] hover:bg-white/[0.03]"
            }`}
          >
            <p className="text-sm font-medium text-white">English</p>
            <p className="text-xs text-white/40 mt-1">en</p>
          </button>
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Sobre
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-white/50">Versao</span>
            <span className="text-white">0.1.0</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/50">Build</span>
            <span className="text-white">development</span>
          </div>
        </div>
      </div>
    </div>
  );
};