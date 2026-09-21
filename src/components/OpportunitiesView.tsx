import React, { useState } from 'react';
import { usePos } from '../context/PosContext';
import {
  Zap,
  Boxes,
  Users,
  DollarSign,
  TrendingUp,
  Plus,
  MessageCircle,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Filter,
} from 'lucide-react';

export const OpportunitiesView: React.FC = () => {
  const {
    products,
    intentions,
    opportunities,
    repressedRevenueTotal,
    addStock,
    setActiveWhatsAppIntention,
    setActiveView,
  } = usePos();

  const [urgencyFilter, setUrgencyFilter] = useState<'all' | 'out_of_stock' | 'ready_to_notify'>('all');

  const filteredOpportunities = opportunities.filter((op) => {
    if (urgencyFilter === 'out_of_stock') return op.product.stock === 0 && op.interestedCount > 0;
    if (urgencyFilter === 'ready_to_notify') return op.readyToNotifyCount > 0;
    return true;
  });

  const totalWaitingCount = intentions.filter((i) => i.status === 'aguardando_produto').length;
  const totalReadyToNotifyCount = intentions.filter((i) => i.status === 'produto_disponivel').length;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-50 text-rose-700 px-2 py-0.5 rounded-full border border-rose-200">
              Inteligência de Compras & Reposição
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-500" />
            <span>Oportunidades & Demanda Reprimida</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            O PÓS analisa a fila de espera dos clientes e calcula exatamente quais produtos você deve reabastecer primeiro para maximizar o faturamento imediato.
          </p>
        </div>

        <button
          onClick={() => setActiveView('stock')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs"
        >
          <Boxes className="w-4 h-4 text-indigo-400" />
          <span>Ver Estoque Geral</span>
        </button>
      </div>

      {/* 3 Strategic Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Receita Reprimida Total */}
        <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white rounded-2xl p-5 shadow-xs border border-indigo-800/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                Demanda Reprimida
              </span>
              <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight">
              R$ {repressedRevenueTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <p className="text-xs text-slate-300 mt-3">
            Faturamento em potencial esperando pela chegada de produtos em falta.
          </p>
        </div>

        {/* Card 2: Clientes Aguardando Reposição */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Clientes em Espera
              </span>
              <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {totalWaitingCount} clientes
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3">
            Procuraram na sua loja mas não encontraram tamanho/cor ou modelo.
          </p>
        </div>

        {/* Card 3: Clientes Prontos para Receber Mensagem */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Prontos para Avisar
              </span>
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                <MessageCircle className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 tracking-tight">
              {totalReadyToNotifyCount} clientes
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3">
            Estoque foi reabastecido! Envie a mensagem no WhatsApp para fechar a venda.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setUrgencyFilter('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            urgencyFilter === 'all'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Todas as Oportunidades ({opportunities.length})
        </button>
        <button
          onClick={() => setUrgencyFilter('out_of_stock')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            urgencyFilter === 'out_of_stock'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'bg-white text-rose-700 border border-rose-200 hover:bg-rose-50'
          }`}
        >
          Esgotados com Demanda Alta
        </button>
        <button
          onClick={() => setUrgencyFilter('ready_to_notify')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            urgencyFilter === 'ready_to_notify'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50'
          }`}
        >
          Prontos para Disparo no WhatsApp
        </button>
      </div>

      {/* Opportunity Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredOpportunities.map(({ product, interestedCount, readyToNotifyCount, repressedRevenue, urgencyScore }) => {
          const waitingCustomers = intentions.filter(
            (i) => i.productId === product.id && i.status === 'aguardando_produto'
          );

          return (
            <div
              key={product.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Header of card */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        {product.name}
                      </h3>
                      <div className="text-xs text-slate-500">
                        {product.category} • Preço: <strong>R$ {product.price.toFixed(2)}</strong>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Tamanhos procurados: {product.sizes.join(', ')}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-black shrink-0 ${
                      product.stock === 0
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : product.stock <= product.minStock
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    }`}
                  >
                    {product.stock === 0 ? 'Esgotado' : `${product.stock} un em estoque`}
                  </span>
                </div>

                {/* Score & Potential Banner */}
                <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Demanda Reprimida
                    </span>
                    <span className="font-extrabold text-slate-900">
                      {waitingCustomers.length} {waitingCustomers.length === 1 ? 'cliente aguarda' : 'clientes aguardam'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Receita em Espera
                    </span>
                    <span className="font-black text-amber-700">
                      R$ {repressedRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                {/* Waiting customers previews */}
                {waitingCustomers.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-600">
                      Quem está esperando por este item:
                    </div>
                    <div className="space-y-1">
                      {waitingCustomers.slice(0, 2).map((c) => (
                        <div
                          key={c.id}
                          className="flex items-center justify-between text-xs bg-indigo-50/60 p-2 rounded-lg border border-indigo-100"
                        >
                          <span className="font-semibold text-indigo-950 truncate">
                            {c.customerName} {c.requestedSize ? `(Tam: ${c.requestedSize})` : ''}
                          </span>
                          <span className="text-[11px] text-indigo-700 font-medium">
                            {c.customerPhone}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => addStock(product.id, 10)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Dar Entrada (+10 un)</span>
                </button>

                {readyToNotifyCount > 0 && (
                  <button
                    onClick={() => {
                      const target = intentions.find(
                        (i) => i.productId === product.id && i.status === 'produto_disponivel'
                      );
                      if (target) setActiveWhatsAppIntention(target);
                    }}
                    className="inline-flex items-center gap-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Avisar ({readyToNotifyCount})</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
