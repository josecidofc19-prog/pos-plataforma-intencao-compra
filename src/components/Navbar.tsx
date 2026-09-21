import React, { useState, useRef, useEffect } from 'react';
import { usePos } from '../context/PosContext';
import {
  Sparkles,
  ShoppingBag,
  Bell,
  RotateCcw,
  QrCode,
  Store,
  ExternalLink,
  Plus,
  HelpCircle,
  Check,
  ChevronRight,
  MessageCircle,
  Boxes,
  HeartHandshake,
  Clock,
} from 'lucide-react';

interface NavbarProps {
  onOpenNewIntentionModal: () => void;
  onOpenNewProductModal: () => void;
  showDemoGuide: boolean;
  setShowDemoGuide: (show: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenNewIntentionModal,
  onOpenNewProductModal,
  showDemoGuide,
  setShowDemoGuide,
}) => {
  const {
    store,
    setActiveView,
    resetDemoData,
    metrics,
    notifications,
    unreadNotificationCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
  } = usePos();

  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotificationsDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveView('dashboard')}
              className="flex items-center gap-3 text-left group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white font-extrabold text-sm shadow-xs group-hover:bg-indigo-600 transition-colors">
                <span>PÓS</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-slate-900 text-lg tracking-tight font-display">
                    PÓS
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200/60">
                    Plataforma de Intenção
                  </span>
                </div>
                <p className="text-xs text-slate-500 hidden sm:block">
                  {store.name} • {store.category}
                </p>
              </div>
            </button>
          </div>

          {/* Center Quick Stats / Notifications Badge */}
          <div className="hidden md:flex items-center gap-2.5">
            {metrics.customersToNotifyCount > 0 && (
              <button
                onClick={() => setActiveView('intentions')}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold hover:bg-amber-100 transition-colors"
              >
                <Bell className="w-3.5 h-3.5 text-amber-600" />
                <span>{metrics.customersToNotifyCount} clientes para avisar</span>
              </button>
            )}

            {metrics.recoveredSalesCount > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
                <ShoppingBag className="w-3.5 h-3.5 text-emerald-600" />
                <span>{metrics.recoveredSalesCount} vendas recuperadas</span>
              </div>
            )}
          </div>

          {/* Action Buttons & Notification Dropdown */}
          <div className="flex items-center gap-2">
            {/* Guide Toggle */}
            <button
              onClick={() => setShowDemoGuide(!showDemoGuide)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                showDemoGuide
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-xs'
              }`}
              title="Guia de Apresentação & Demonstração"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Roteiro Demo</span>
            </button>

            {/* Notification Bell Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
                className={`relative p-2 rounded-xl border transition-all ${
                  showNotificationsDropdown || unreadNotificationCount > 0
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-xs'
                }`}
                title="Notificações do Sistema"
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white rounded-full text-[10px] font-black flex items-center justify-center shadow-xs">
                    {unreadNotificationCount}
                  </span>
                )}
              </button>

              {/* Dropdown Menu */}
              {showNotificationsDropdown && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-4 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 font-display">Notificações</span>
                      {unreadNotificationCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold">
                          {unreadNotificationCount} novas
                        </span>
                      )}
                    </div>
                    {unreadNotificationCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold inline-flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Marcar lidas</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                    {notifications.length === 0 ? (
                      <div className="py-8 text-center text-slate-400 text-xs">
                        Nenhuma notificação recente.
                      </div>
                    ) : (
                      notifications.slice(0, 8).map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => {
                            markNotificationAsRead(notif.id);
                            if (notif.linkView) {
                              setActiveView(notif.linkView);
                              setShowNotificationsDropdown(false);
                            }
                          }}
                          className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-3 ${
                            notif.read
                              ? 'bg-slate-50/50 border-slate-100 text-slate-600'
                              : 'bg-indigo-50/60 border-indigo-200 text-slate-900 font-semibold'
                          } hover:bg-slate-100/80`}
                        >
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                              notif.type === 'stock_match'
                                ? 'bg-amber-100 text-amber-700'
                                : notif.type === 'sale_converted'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-indigo-100 text-indigo-700'
                            }`}
                          >
                            {notif.type === 'stock_match' && <Boxes className="w-3.5 h-3.5" />}
                            {notif.type === 'sale_converted' && <ShoppingBag className="w-3.5 h-3.5" />}
                            {notif.type === 'new_intention' && <HeartHandshake className="w-3.5 h-3.5" />}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="font-bold truncate">{notif.title}</span>
                              <span className="text-[10px] text-slate-400">
                                {new Date(notif.timestamp).toLocaleTimeString('pt-BR', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 leading-snug mt-0.5 line-clamp-2">
                              {notif.description}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Public Page / Totem Simulator Button */}
            <button
              onClick={() => setActiveView('public_interest')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all shadow-xs"
              title="Abrir Totem / Página pública que o cliente vê"
            >
              <QrCode className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Tela do Cliente</span>
              <ExternalLink className="w-3 h-3 opacity-50" />
            </button>

            {/* Quick Add Intention */}
            <button
              onClick={onOpenNewIntentionModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-xs active:scale-[0.98]"
            >
              <Plus className="w-3.5 h-3.5 text-indigo-400" />
              <span>Nova Intenção</span>
            </button>

            {/* Reset Demo Data Button */}
            <button
              onClick={() => {
                if (confirm('Deseja restaurar todos os dados de demonstração da Loja Ponto 10?')) {
                  resetDemoData();
                }
              }}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
              title="Restaurar dados originais de demonstração"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

