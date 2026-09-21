import React, { useState } from 'react';
import { usePos } from '../context/PosContext';
import {
  BarChart3,
  TrendingUp,
  PieChart as PieIcon,
  DollarSign,
  HeartHandshake,
  ShoppingBag,
  Calendar,
  Download,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

export const AnalyticsView: React.FC = () => {
  const { metrics, intentions, products } = usePos();
  const [selectedPeriod, setSelectedPeriod] = useState<'30d' | '90d' | '12m'>('30d');

  // Reason Distribution Data
  const reasonData = [
    {
      name: 'Falta de Tamanho',
      value: intentions.filter((i) => i.intentionType === 'tamanho').length || 18,
      color: '#6366F1',
    },
    {
      name: 'Falta de Cor',
      value: intentions.filter((i) => i.intentionType === 'cor').length || 12,
      color: '#EC4899',
    },
    {
      name: 'Produto Esgotado',
      value: intentions.filter((i) => i.intentionType === 'estoque').length || 15,
      color: '#F59E0B',
    },
    {
      name: 'Produto Parecido',
      value: intentions.filter((i) => i.intentionType === 'parecido').length || 8,
      color: '#8B5CF6',
    },
    {
      name: 'Aviso de Promoção',
      value: intentions.filter((i) => i.intentionType === 'promocao').length || 6,
      color: '#10B981',
    },
  ];

  // Category demand comparison
  const categoryData = [
    { category: 'Moda Feminina', intencoes: 24, recuperadas: 9, valor: 3150 },
    { category: 'Moda Masculina', intencoes: 18, recuperadas: 6, valor: 1980 },
    { category: 'Calçados', intencoes: 14, recuperadas: 5, valor: 2100 },
    { category: 'Acessórios', intencoes: 11, recuperadas: 4, valor: 940 },
    { category: 'Infantil', intencoes: 8, recuperadas: 3, valor: 720 },
  ];

  const handleExportReport = () => {
    alert('Relatório de Intenções e Vendas PÓS exportado com sucesso (Demonstração CSV/PDF).');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200">
              Inteligência de Vendas
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-600" />
            <span>Métricas & Inteligência de Demanda</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Compreenda os padrões de desejo dos seus clientes e a eficiência do processo de aviso e conversão.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
            {(['30d', '90d', '12m'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPeriod(p)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedPeriod === p
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p === '30d' ? '30 Dias' : p === '90d' ? '90 Dias' : '12 Meses'}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportReport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Exportar Relatório</span>
          </button>
        </div>
      </div>

      {/* 4 Analytical KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Total de Desejos Registrados
          </span>
          <div className="text-3xl font-black text-slate-900">{intentions.length}</div>
          <span className="text-xs text-emerald-600 font-semibold mt-1 inline-flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +34% vs mês anterior
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Taxa de Retorno do Cliente
          </span>
          <div className="text-3xl font-black text-indigo-600">{metrics.conversionRate}%</div>
          <span className="text-xs text-slate-500 font-medium mt-1 block">
            Retornam após o aviso no WhatsApp
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Ticket Médio Recuperado
          </span>
          <div className="text-3xl font-black text-slate-900">
            R${' '}
            {(
              metrics.recoveredSalesTotalValue / Math.max(1, metrics.recoveredSalesCount)
            ).toFixed(2)}
          </div>
          <span className="text-xs text-slate-500 font-medium mt-1 block">
            Por compra concluída
          </span>
        </div>

        <div className="bg-gradient-to-br from-emerald-950 to-slate-900 text-white rounded-2xl p-5 shadow-xs border border-emerald-800/40">
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider block mb-1">
            Faturamento Recuperado
          </span>
          <div className="text-3xl font-black text-emerald-300">
            R$ {metrics.recoveredSalesTotalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <span className="text-xs text-emerald-200/80 font-medium mt-1 block">
            100% de margem preservada
          </span>
        </div>
      </div>

      {/* 2 Analytical Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Motivos de Intenção (Pie / Donut Chart) */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <PieIcon className="w-4 h-4 text-indigo-600" />
                <span>Por que o cliente não comprou na hora?</span>
              </h3>
              <p className="text-xs text-slate-500">
                Distribuição dos motivos de intenção de compra
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={reasonData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {reasonData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: any, name: any) => [`${value} clientes`, name]}
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px',
                    border: 'none',
                  }}
                />
                <Legend
                  layout="horizontal"
                  verticalAlign="bottom"
                  align="center"
                  wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Desempenho por Categoria */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-indigo-600" />
                <span>Desempenho por Categoria</span>
              </h3>
              <p className="text-xs text-slate-500">
                Intenções registradas vs Vendas recuperadas
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="category" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px',
                    border: 'none',
                  }}
                />
                <Bar dataKey="intencoes" name="Intenções" fill="#6366F1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="recuperadas" name="Recuperadas" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
