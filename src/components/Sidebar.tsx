import React from 'react';
import { usePos } from '../context/PosContext';
import {
  LayoutDashboard,
  HeartHandshake,
  Boxes,
  Tag,
  Users,
  QrCode,
  Cpu,
  GraduationCap,
  CreditCard,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Zap,
  BarChart3,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeView, setActiveView, metrics, opportunities } = usePos();

  const urgentOpportunitiesCount = opportunities.filter((o) => o.product.stock === 0 && o.interestedCount > 0).length;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard Geral',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'intentions',
      label: 'Intenções de Compra',
      icon: HeartHandshake,
      badge: metrics.customersToNotifyCount > 0 ? `${metrics.customersToNotifyCount} p/ avisar` : null,
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      id: 'opportunities',
      label: 'Oportunidades de Compra',
      icon: Zap,
      badge: urgentOpportunitiesCount > 0 ? `${urgentOpportunitiesCount} urgentes` : null,
      badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    {
      id: 'stock',
      label: 'Estoque Inteligente',
      icon: Boxes,
      badge: metrics.awaitedProductsCount > 0 ? `${metrics.awaitedProductsCount} em falta` : null,
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    {
      id: 'analytics',
      label: 'Métricas & Análises',
      icon: BarChart3,
      badge: null,
    },
    {
      id: 'products',
      label: 'Catálogo de Produtos',
      icon: Tag,
      badge: null,
    },
    {
      id: 'customers',
      label: 'Clientes & Desejos',
      icon: Users,
      badge: null,
    },
    {
      id: 'qrcode',
      label: 'Meu PÓS & QR Code',
      icon: QrCode,
      badge: 'Balcão',
      badgeColor: 'bg-slate-100 text-slate-700 border-slate-200',
    },
    {
      id: 'device',
      label: 'Dispositivo Físico',
      icon: Cpu,
      badge: 'Hardware',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    {
      id: 'validation',
      label: 'Validação & Pesquisa',
      icon: GraduationCap,
      badge: 'Dados',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'pricing',
      label: 'Planos & Modelo',
      icon: CreditCard,
      badge: null,
    },
  ];

  return (
    <aside className="w-64 shrink-0 hidden lg:block bg-white border-r border-slate-200/80 min-h-[calc(100vh-4rem)] p-4">
      <div className="space-y-6">
        {/* Core Value Proposition Card */}
        <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span className="font-display">Diferencial PÓS</span>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-600">
            Trabalhamos com a <strong className="text-slate-900 font-semibold">intenção de compra futura</strong> do consumidor, não apenas o histórico passado.
          </p>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Menu Operacional
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-slate-500'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0 ml-1.5">
                  {item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-md border font-semibold whitespace-nowrap ${
                        isActive
                          ? 'bg-white/20 text-white border-white/30'
                          : item.badgeColor
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-indigo-200" />}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Public Screen Simulator */}
        <div className="pt-4 border-t border-slate-200/80">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Ponto de Contato
          </div>
          <button
            onClick={() => setActiveView('public_interest')}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold border transition-all text-left ${
              activeView === 'public_interest'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-slate-50 text-slate-800 border-slate-200/80 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-900'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`p-1.5 rounded-lg shrink-0 ${activeView === 'public_interest' ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'}`}>
                <QrCode className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-xs truncate">Tela do Cliente</p>
                <p className={`text-[10px] truncate ${activeView === 'public_interest' ? 'text-emerald-100' : 'text-slate-500'}`}>Totem & QR Mobile</p>
              </div>
            </div>
            <ExternalLink className="w-3.5 h-3.5 opacity-70 shrink-0" />
          </button>
        </div>
      </div>
    </aside>
  );
};

