import React, { useState } from 'react';
import { usePos } from '../context/PosContext';
import {
  Boxes,
  Plus,
  ArrowUpRight,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  PackageX,
  Users,
  Search,
  BellRing,
  History,
} from 'lucide-react';

interface StockViewProps {
  onOpenNewProductModal: () => void;
}

export const StockView: React.FC<StockViewProps> = ({ onOpenNewProductModal }) => {
  const { products, intentions, stockMovements, addStock, setActiveWhatsAppIntention, setActiveView } = usePos();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStockFilter, setSelectedStockFilter] = useState<string>('todos');
  const [customStockModalProdId, setCustomStockModalProdId] = useState<string | null>(null);
  const [customQtyInput, setCustomQtyInput] = useState<number>(10);

  const filteredProducts = products.filter((product) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      product.name.toLowerCase().includes(q) ||
      product.sku.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q);

    if (!matchesSearch) return false;

    if (selectedStockFilter === 'esgotado') return product.stock === 0;
    if (selectedStockFilter === 'baixo') return product.stock > 0 && product.stock <= product.minStock;
    if (selectedStockFilter === 'com_demanda') {
      const waiting = intentions.filter((i) => i.productId === product.id && i.status === 'aguardando_produto').length;
      return waiting > 0;
    }
    if (selectedStockFilter === 'disponivel') return product.stock > product.minStock;
    return true;
  });

  const getStockStatus = (stock: number, minStock: number) => {
    if (stock === 0) {
      return {
        label: 'Esgotado',
        color: 'bg-rose-50 text-rose-700 border-rose-200',
        icon: PackageX,
      };
    }
    if (stock <= minStock) {
      return {
        label: 'Estoque Baixo',
        color: 'bg-amber-50 text-amber-700 border-amber-200',
        icon: AlertTriangle,
      };
    }
    return {
      label: 'Disponível',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      icon: CheckCircle2,
    };
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2 font-display">
            <Boxes className="w-6 h-6 text-indigo-600" />
            <span>Estoque & Demanda Conhecida</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Estoque no PÓS não é apenas quantidade física: é a ponte entre a reposição e a demanda já registrada.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenNewProductModal}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4 text-indigo-400" />
            <span>Cadastrar Novo Produto</span>
          </button>
        </div>
      </div>

      {/* Conceptual Banner: Demanda Conhecida */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white shadow-xs">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-300 shrink-0">
            <Sparkles className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white mb-1">
              Conceito de Demanda Conhecida
            </h3>
            <p className="text-xs text-indigo-100/80 leading-relaxed max-w-3xl">
              Ao adicionar estoque de um produto com clientes aguardando, o PÓS identifica automaticamente os contatos e dispara a notificação para você avisá-los pelo WhatsApp com 1 clique.
            </p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar produto por nome, SKU ou categoria..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {[
            { id: 'todos', label: 'Todos os Produtos' },
            { id: 'com_demanda', label: 'Com Demanda Aguardando' },
            { id: 'esgotado', label: 'Esgotados' },
            { id: 'baixo', label: 'Estoque Baixo' },
            { id: 'disponivel', label: 'Abastecidos' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedStockFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedStockFilter === f.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Stock Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Produto & Detalhes</th>
                <th className="py-3 px-4 text-center">Estoque Físico</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Interessados (Demanda)</th>
                <th className="py-3 px-4 text-right">Entrada Rápida de Estoque</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((product) => {
                const waitingIntentions = intentions.filter(
                  (i) => i.productId === product.id && i.status === 'aguardando_produto'
                );
                const totalInterested = intentions.filter(
                  (i) =>
                    i.productId === product.id &&
                    (i.status === 'aguardando_produto' ||
                      i.status === 'produto_disponivel' ||
                      i.status === 'cliente_avisado')
                ).length;

                const statusInfo = getStockStatus(product.stock, product.minStock);
                const StatusIcon = statusInfo.icon;

                return (
                  <tr key={product.id} className="hover:bg-slate-50/70 transition-colors">
                    {/* Produto */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-slate-900 text-sm">
                            {product.name}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            SKU: {product.sku} • {product.category} • R$ {product.price.toFixed(2)}
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5">
                            Tamanhos: {product.sizes.join(', ')} • Cor: {product.color}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Estoque Atual */}
                    <td className="py-3.5 px-4 text-center">
                      <span className="text-base font-black text-slate-900">
                        {product.stock}
                      </span>
                      <span className="text-[11px] text-slate-500 block">
                        mínimo: {product.minStock} un
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${statusInfo.color}`}
                      >
                        <StatusIcon className="w-3.5 h-3.5" />
                        <span>{statusInfo.label}</span>
                      </span>
                    </td>

                    {/* Demanda Conhecida */}
                    <td className="py-3.5 px-4 text-center">
                      {waitingIntentions.length > 0 ? (
                        <button
                          onClick={() => setActiveView('intentions')}
                          className="inline-flex flex-col items-center p-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 transition-colors"
                        >
                          <span className="text-xs font-extrabold flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-indigo-600" />
                            {waitingIntentions.length} aguardando
                          </span>
                          <span className="text-[10px] text-indigo-600 font-medium">
                            {totalInterested} interessados total
                          </span>
                        </button>
                      ) : totalInterested > 0 ? (
                        <span className="text-xs font-semibold text-slate-600">
                          {totalInterested} atendidos/avisados
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400 font-medium">
                          Nenhuma intenção
                        </span>
                      )}
                    </td>

                    {/* Ações de Entrada de Estoque */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => addStock(product.id, 1)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
                          title="Adicionar +1 unidade"
                        >
                          +1
                        </button>
                        <button
                          onClick={() => addStock(product.id, 5)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
                          title="Adicionar +5 unidades"
                        >
                          +5
                        </button>
                        <button
                          onClick={() => addStock(product.id, 10)}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1"
                          title="Adicionar +10 unidades (Simular Reposição)"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                          <span>+10</span>
                        </button>
                        <button
                          onClick={() => {
                            setCustomStockModalProdId(product.id);
                            setCustomQtyInput(15);
                          }}
                          className="px-2 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium"
                          title="Outra quantidade personalizada"
                        >
                          Outro
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Movements History */}
      {stockMovements.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
            <History className="w-4 h-4 text-indigo-600" />
            <span>Histórico Recente de Entradas de Estoque</span>
          </h2>
          <div className="space-y-2">
            {stockMovements.slice(0, 5).map((mov) => (
              <div
                key={mov.id}
                className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs"
              >
                <div>
                  <span className="font-bold text-slate-900">{mov.productName}</span>
                  <span className="text-slate-500 ml-2">
                    Entrada: <strong className="text-emerald-700">+{mov.quantityAdded} un</strong> (Estoque: {mov.previousStock} → {mov.newStock})
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-500">
                  {mov.matchedIntentionsCount > 0 && (
                    <span className="font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                      {mov.matchedIntentionsCount} clientes notificados
                    </span>
                  )}
                  <span>{new Date(mov.date).toLocaleTimeString('pt-BR')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Custom Qty Modal */}
      {customStockModalProdId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Entrada de Estoque Personalizada
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Informe a quantidade que está entrando na loja para este produto:
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Quantidade a adicionar
                </label>
                <input
                  type="number"
                  min="1"
                  value={customQtyInput}
                  onChange={(e) => setCustomQtyInput(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setCustomStockModalProdId(null)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    addStock(customStockModalProdId, customQtyInput);
                    setCustomStockModalProdId(null);
                  }}
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white"
                >
                  Confirmar Entrada
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
