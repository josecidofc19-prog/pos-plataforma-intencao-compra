import React from 'react';
import { usePos, PeriodFilter } from '../context/PosContext';
import {
  HeartHandshake,
  Clock,
  BellRing,
  ShoppingBag,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Package,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Plus,
  Boxes,
  Users,
  ChevronRight,
  DollarSign,
  Zap,
  Calendar,
  Layers,
  ArrowUpRight,
  Activity,
  UserCheck,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';

interface DashboardViewProps {
  onOpenNewIntentionModal: () => void;
  onOpenNewProductModal: () => void;
}

// Helper to format relative time in Portuguese
function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const diffMin = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMin / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMin < 2) return 'agora mesmo';
  if (diffMin < 60) return `há ${diffMin} min`;
  if (diffHours === 1) return 'há 1 hora';
  if (diffHours < 24) return `há ${diffHours} horas`;
  if (diffDays === 1) return 'ontem';
  return `há ${diffDays} dias`;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onOpenNewIntentionModal,
  onOpenNewProductModal,
}) => {
  const {
    store,
    products,
    intentions,
    metrics,
    opportunities,
    activityLogs,
    periodFilter,
    setPeriodFilter,
    setActiveView,
    addStock,
    setActiveWhatsAppIntention,
    setSelectedCustomerIdForDetail,
  } = usePos();

  // Multiplier for mock period filtering
  const periodMultiplier = periodFilter === 'today' ? 0.3 : periodFilter === '7d' ? 0.6 : periodFilter === '30d' ? 0.9 : 1;

  // Funnel Data
  const funnelStages = [
    {
      id: 'interessados',
      label: 'Clientes Interessados',
      count: Math.max(1, Math.round(intentions.length * 1.2 * periodMultiplier)),
      description: 'Visitantes que buscaram algo sem estoque',
      color: '#64748B',
      pct: '100%',
      icon: Users,
    },
    {
      id: 'registradas',
      label: 'Intenções Registradas',
      count: Math.max(1, Math.round(intentions.length * periodMultiplier)),
      description: 'Capturadas no balcão e via QR Code PÓS',
      color: '#6366F1',
      pct: `${Math.round((intentions.length / (intentions.length * 1.2 || 1)) * 100)}%`,
      icon: HeartHandshake,
    },
    {
      id: 'disponiveis',
      label: 'Estoque Disponível',
      count: Math.max(
        1,
        Math.round(
          intentions.filter(
            (i) =>
              i.status === 'produto_disponivel' ||
              i.status === 'cliente_avisado' ||
              i.status === 'aguardando_retorno' ||
              i.status === 'convertida'
          ).length * periodMultiplier
        )
      ),
      description: 'Produtos reabastecidos na loja física',
      color: '#8B5CF6',
      pct: '64%',
      icon: Boxes,
    },
    {
      id: 'avisados',
      label: 'Clientes Avisados',
      count: Math.max(
        1,
        Math.round(
          intentions.filter(
            (i) =>
              i.status === 'cliente_avisado' ||
              i.status === 'aguardando_retorno' ||
              i.status === 'convertida'
          ).length * periodMultiplier
        )
      ),
      description: 'Mensagem personalizada no WhatsApp',
      color: '#0EA5E9',
      pct: '48%',
      icon: MessageCircle,
    },
    {
      id: 'convertidas',
      label: 'Vendas Recuperadas',
      count: Math.max(1, Math.round(metrics.recoveredSalesCount * periodMultiplier)),
      description: 'Clientes que retornaram e faturaram',
      color: '#10B981',
      pct: `${metrics.conversionRate}%`,
      icon: ShoppingBag,
    },
  ];

  // Trend data for chart
  const weeklyTrends = [
    { day: 'Seg', intencoes: 6, conversao: 2, valor: 439.80 },
    { day: 'Ter', intencoes: 9, conversao: 3, valor: 689.70 },
    { day: 'Qua', intencoes: 5, conversao: 1, valor: 249.90 },
    { day: 'Qui', intencoes: 11, conversao: 4, valor: 878.60 },
    { day: 'Sex', intencoes: 14, conversao: 5, valor: 1120.50 },
    { day: 'Sáb', intencoes: 18, conversao: 7, valor: 1540.00 },
    { day: 'Dom', intencoes: 8, conversao: 3, valor: 590.00 },
  ];

  // Top 4 critical opportunities
  const topOpportunities = opportunities.slice(0, 4);

  // Recent 6 intentions
  const recentIntentions = [...intentions]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Bar: Title, Tagline & Period Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Painel de Inteligência de Demanda
            </span>
            <span className="text-[10px] font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200">
              {store.name}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
            Visão Geral de Oportunidades
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Descubra o que seus clientes querem comprar depois e transforme demanda reprimida em faturamento.
          </p>
        </div>

        {/* Period Selector Tabs & Fast Add */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
            {(['today', '7d', '30d', 'all'] as PeriodFilter[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setPeriodFilter(tab)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  periodFilter === tab
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'today' && 'Hoje'}
                {tab === '7d' && '7 Dias'}
                {tab === '30d' && '30 Dias'}
                {tab === 'all' && 'Tudo'}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenNewIntentionModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>+ Intenção</span>
          </button>
        </div>
      </div>

      {/* 6 Key Management KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* KPI 1: Intenções de Compra */}
        <div
          onClick={() => setActiveView('intentions')}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs hover:border-indigo-400 cursor-pointer transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Intenções
            </span>
            <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 group-hover:scale-110 transition-transform">
              <HeartHandshake className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {metrics.activeIntentions}
            </div>
            <div className="text-[11px] text-indigo-600 font-semibold mt-1 flex items-center gap-1">
              <span>{intentions.length} capturadas</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Clientes Aguardando */}
        <div
          onClick={() => setActiveView('intentions')}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs hover:border-amber-400 cursor-pointer transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Aguardando
            </span>
            <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600 group-hover:scale-110 transition-transform">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {metrics.awaitedProductsCount}
            </div>
            <div className="text-[11px] text-amber-700 font-semibold mt-1">
              Em falta no estoque
            </div>
          </div>
        </div>

        {/* KPI 3: Prontos p/ Avisar */}
        <div
          onClick={() => setActiveView('intentions')}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs hover:border-blue-400 cursor-pointer transition-all flex flex-col justify-between group relative overflow-hidden"
        >
          {metrics.customersToNotifyCount > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-500 animate-ping" />
          )}
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Para Avisar
            </span>
            <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform">
              <BellRing className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {metrics.customersToNotifyCount}
            </div>
            <div className="text-[11px] text-blue-600 font-semibold mt-1">
              Estoque liberado
            </div>
          </div>
        </div>

        {/* KPI 4: Vendas Recuperadas */}
        <div
          onClick={() => setActiveView('intentions')}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs hover:border-emerald-400 cursor-pointer transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Recuperadas
            </span>
            <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {metrics.recoveredSalesCount}
            </div>
            <div className="text-[11px] text-emerald-700 font-semibold mt-1">
              Vendas fechadas
            </div>
          </div>
        </div>

        {/* KPI 5: Receita Recuperada (R$) */}
        <div className="bg-gradient-to-br from-emerald-900 to-slate-900 text-white rounded-xl p-4 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
              Faturamento Salvo
            </span>
            <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-emerald-300 tracking-tight">
              R$ {metrics.recoveredSalesTotalValue.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </div>
            <div className="text-[10px] text-emerald-200/80 font-medium mt-1">
              Que seriam perdidos
            </div>
          </div>
        </div>

        {/* KPI 6: Taxa de Conversão */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Conversão
            </span>
            <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {metrics.conversionRate}%
            </div>
            <div className="text-[11px] text-indigo-600 font-semibold mt-1">
              Taxa de sucesso
            </div>
          </div>
        </div>
      </div>

      {/* Visual Conversion Funnel (5 Stages) */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-600" />
              <span>Funil de Recuperação de Demanda</span>
            </h2>
            <p className="text-xs text-slate-500">
              A jornada do desejo do cliente até a compra confirmada na loja física
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              Taxa Geral: {metrics.conversionRate}%
            </span>
          </div>
        </div>

        {/* 5-Step Visual Stepper */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
          {funnelStages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.id}
                className="relative bg-slate-50 border border-slate-200 rounded-xl p-3.5 hover:bg-white hover:border-indigo-300 hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-white"
                      style={{ backgroundColor: stage.color }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-black text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="text-xl font-black text-slate-900">
                    {stage.count}
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">
                    {stage.label}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-500 font-semibold">
                  <span>Passagem:</span>
                  <span className="font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded">
                    {stage.pct}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Section: Highlights & Chart + Strategic Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Weekly Trends & ROI Highlight Card */}
        <div className="lg:col-span-2 space-y-6">
          {/* Trend Chart */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-indigo-600" />
                  <span>Fluxo Semanal de Intenções e Vendas</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Intenções capturadas (Roxo) vs Vendas recuperadas (Verde)
                </p>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                +R$ 5.507 recuperados na semana
              </span>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorInt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorConv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '12px',
                      border: 'none',
                    }}
                    formatter={(value: any, name: any) => [
                      name === 'intencoes' ? `${value} intenções` : `${value} vendas`,
                      name === 'intencoes' ? 'Capturadas' : 'Recuperadas',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="intencoes"
                    stroke="#6366F1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorInt)"
                  />
                  <Area
                    type="monotone"
                    dataKey="conversao"
                    stroke="#10B981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorConv)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Strategic Opportunities Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>Oportunidades de Reposição Prioritária</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Produtos ordenados por demanda reprimida e valor potencial represado
                </p>
              </div>
              <button
                onClick={() => setActiveView('stock')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
              >
                <span>Ver estoque completo</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Produto</th>
                    <th className="py-3 px-4 text-center">Fila de Clientes</th>
                    <th className="py-3 px-4 text-center">Estoque</th>
                    <th className="py-3 px-4 text-right">Receita Represada</th>
                    <th className="py-3 px-4 text-right">Ação Imediata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {topOpportunities.map(({ product, interestedCount, readyToNotifyCount, repressedRevenue }) => (
                    <tr key={product.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                          />
                          <div>
                            <div className="font-bold text-slate-900">{product.name}</div>
                            <div className="text-[11px] text-slate-500">
                              {product.sku} • R$ {product.price.toFixed(2)}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
                          {interestedCount} {interestedCount === 1 ? 'cliente' : 'clientes'}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
                            product.stock === 0
                              ? 'bg-rose-100 text-rose-800'
                              : product.stock <= product.minStock
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {product.stock} un
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right font-black text-slate-900">
                        {repressedRevenue > 0 ? (
                          <span className="text-amber-700 font-bold">
                            R$ {repressedRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                        ) : (
                          <span className="text-slate-400">Atendido</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        {product.stock === 0 ? (
                          <button
                            onClick={() => addStock(product.id, 10)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold hover:bg-indigo-100 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Entrar +10</span>
                          </button>
                        ) : readyToNotifyCount > 0 ? (
                          <button
                            onClick={() => {
                              const target = intentions.find(
                                (i) => i.productId === product.id && i.status === 'produto_disponivel'
                              );
                              if (target) setActiveWhatsAppIntention(target);
                              else setActiveView('intentions');
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition-colors shadow-xs"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>Avisar ({readyToNotifyCount})</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => setActiveView('intentions')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 transition-colors"
                          >
                            <span>Ver Fila</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Feed of Recent Activity & Concept Anchor */}
        <div className="space-y-6">
          {/* ROI Highlight Card */}
          <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white rounded-2xl p-5 shadow-xs border border-indigo-800/40">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-3 border border-emerald-500/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>ROI do Lojista</span>
            </div>

            <h3 className="text-base font-bold text-white mb-1">
              Impacto do PÓS na sua Loja
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Cada intenção registrada é uma venda futura resgatada que iria para o concorrente.
            </p>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">
                  Vendas Salvas
                </span>
                <span className="text-xl font-black text-emerald-400">
                  {metrics.recoveredSalesCount}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">
                  Faturamento
                </span>
                <span className="text-lg font-black text-emerald-400">
                  +R$ {metrics.recoveredSalesTotalValue.toFixed(0)}
                </span>
              </div>
            </div>

            <button
              onClick={() => setActiveView('validation')}
              className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-all"
            >
              <span>Ver Pesquisa com 48 Lojistas</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Feed de Atividades Recentes */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-indigo-600" />
                  <span>Atividades Recentes</span>
                </h3>
                <p className="text-[11px] text-slate-500">
                  Atualizações em tempo real no sistema
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              {activityLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="flex items-start gap-3 text-xs">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      log.type === 'sale_converted'
                        ? 'bg-emerald-100 text-emerald-700'
                        : log.type === 'stock_added'
                        ? 'bg-indigo-100 text-indigo-700'
                        : log.type === 'customer_notified'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {log.type === 'sale_converted' && <ShoppingBag className="w-3.5 h-3.5" />}
                    {log.type === 'stock_added' && <Boxes className="w-3.5 h-3.5" />}
                    {log.type === 'customer_notified' && <MessageCircle className="w-3.5 h-3.5" />}
                    {log.type === 'intention_created' && <HeartHandshake className="w-3.5 h-3.5" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-slate-900 truncate">
                        {log.title}
                      </span>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap">
                        {formatRelativeTime(log.timestamp)}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                      {log.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
