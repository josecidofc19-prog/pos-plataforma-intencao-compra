import React, { useState } from 'react';
import { usePos } from '../context/PosContext';
import { IntentionStatus, PriorityLevel, IntentionType, PurchaseIntention } from '../types';
import {
  HeartHandshake,
  Search,
  Filter,
  MessageCircle,
  CheckCircle2,
  XCircle,
  Clock,
  BellRing,
  Plus,
  User,
  Phone,
  Tag,
  ExternalLink,
  ChevronDown,
  Trash2,
  LayoutGrid,
  List,
  AlertCircle,
  DollarSign,
  Send,
  MoreHorizontal,
  ArrowRight,
  Sparkles,
  CheckSquare,
  Square,
  ShoppingBag,
} from 'lucide-react';

interface IntentionsViewProps {
  onOpenNewIntentionModal: () => void;
}

export const IntentionsView: React.FC<IntentionsViewProps> = ({ onOpenNewIntentionModal }) => {
  const {
    intentions,
    updateIntentionStatus,
    markIntentionAsConverted,
    deleteIntention,
    setActiveWhatsAppIntention,
    setSelectedCustomerIdForDetail,
    metrics,
  } = usePos();

  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('todas');
  const [priorityFilter, setPriorityFilter] = useState<string>('todas');
  const [typeFilter, setTypeFilter] = useState<string>('todos');
  const [selectedIntentionIds, setSelectedIntentionIds] = useState<string[]>([]);
  const [conversionModalIntention, setConversionModalIntention] = useState<PurchaseIntention | null>(null);
  const [conversionCustomValue, setConversionCustomValue] = useState<number>(0);

  const filterTabs = [
    { id: 'todas', label: 'Todas', count: intentions.length },
    {
      id: 'aguardando_produto',
      label: 'Aguardando Reposição',
      count: intentions.filter((i) => i.status === 'aguardando_produto').length,
    },
    {
      id: 'produto_disponivel',
      label: 'Estoque Disponível (Avisar)',
      count: intentions.filter((i) => i.status === 'produto_disponivel').length,
      highlight: true,
    },
    {
      id: 'cliente_avisado',
      label: 'Cliente Avisado',
      count: intentions.filter((i) => i.status === 'cliente_avisado').length,
    },
    {
      id: 'aguardando_retorno',
      label: 'Aguardando Retorno',
      count: intentions.filter((i) => i.status === 'aguardando_retorno').length,
    },
    {
      id: 'convertida',
      label: 'Vendas Recuperadas',
      count: intentions.filter((i) => i.status === 'convertida').length,
      success: true,
    },
    {
      id: 'sem_resposta',
      label: 'Sem Resposta',
      count: intentions.filter((i) => i.status === 'sem_resposta').length,
    },
    {
      id: 'perdida',
      label: 'Perdidas',
      count: intentions.filter((i) => i.status === 'perdida').length,
    },
  ];

  const filteredIntentions = intentions.filter((item) => {
    // Search
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      item.customerName.toLowerCase().includes(q) ||
      item.productName.toLowerCase().includes(q) ||
      item.customerPhone.includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.requestedSize && item.requestedSize.toLowerCase().includes(q)) ||
      (item.requestedColor && item.requestedColor.toLowerCase().includes(q)) ||
      (item.intentionLabel && item.intentionLabel.toLowerCase().includes(q));

    // Status filter
    const matchesStatus = statusFilter === 'todas' || item.status === statusFilter;

    // Priority filter
    const matchesPriority = priorityFilter === 'todas' || item.priority === priorityFilter;

    // Type filter
    const matchesType = typeFilter === 'todos' || item.intentionType === typeFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesType;
  });

  const getStatusBadge = (status: IntentionStatus) => {
    switch (status) {
      case 'aguardando_produto':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            <Clock className="w-3 h-3 text-slate-500" />
            <span>Aguardando Estoque</span>
          </span>
        );
      case 'produto_disponivel':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-300 animate-pulse">
            <BellRing className="w-3 h-3 text-amber-600" />
            <span>Pronto p/ Avisar</span>
          </span>
        );
      case 'cliente_avisado':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-200">
            <MessageCircle className="w-3 h-3 text-blue-600" />
            <span>Cliente Avisado</span>
          </span>
        );
      case 'aguardando_retorno':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-800 border border-purple-200">
            <Clock className="w-3 h-3 text-purple-600" />
            <span>Aguardando Retorno</span>
          </span>
        );
      case 'convertida':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Venda Recuperada</span>
          </span>
        );
      case 'perdida':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
            <XCircle className="w-3 h-3 text-rose-500" />
            <span>Perdida</span>
          </span>
        );
      case 'sem_resposta':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
            <span>Sem Resposta</span>
          </span>
        );
      default:
        return null;
    }
  };

  const getPriorityBadge = (priority: PriorityLevel) => {
    switch (priority) {
      case 'alta':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
            Alta
          </span>
        );
      case 'media':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            Média
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-normal bg-slate-50 text-slate-600 border border-slate-200">
            Normal
          </span>
        );
    }
  };

  const toggleSelectAll = () => {
    if (selectedIntentionIds.length === filteredIntentions.length) {
      setSelectedIntentionIds([]);
    } else {
      setSelectedIntentionIds(filteredIntentions.map((i) => i.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIntentionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenConversionModal = (intention: PurchaseIntention) => {
    setConversionModalIntention(intention);
    setConversionCustomValue(intention.productPrice);
  };

  const handleConfirmConversion = () => {
    if (conversionModalIntention) {
      markIntentionAsConverted(conversionModalIntention.id, conversionCustomValue);
      setConversionModalIntention(null);
    }
  };

  // Kanban Columns
  const kanbanColumns: { id: IntentionStatus; title: string; color: string }[] = [
    { id: 'aguardando_produto', title: '1. Aguardando Estoque', color: 'border-slate-400' },
    { id: 'produto_disponivel', title: '2. Pronto p/ Avisar', color: 'border-amber-400' },
    { id: 'cliente_avisado', title: '3. Cliente Avisado', color: 'border-blue-400' },
    { id: 'aguardando_retorno', title: '4. Aguardando Retorno', color: 'border-purple-400' },
    { id: 'convertida', title: '5. Venda Recuperada ✓', color: 'border-emerald-500' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header with Title, Stats & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200">
              CRM de Intenção de Compra
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
            Intenções & Clientes em Fila
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Gerencie cada oportunidade desde o cadastro até o pós-aviso e fechamento da venda.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* View mode toggle */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                viewMode === 'list'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Visualização em Lista"
            >
              <List className="w-4 h-4" />
              <span className="hidden md:inline">Lista</span>
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              className={`p-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                viewMode === 'kanban'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Visualização em Kanban"
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden md:inline">Kanban</span>
            </button>
          </div>

          <button
            onClick={onOpenNewIntentionModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Nova Intenção</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-4">
        {/* Horizontal Status Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-100 text-xs no-scrollbar">
          {filterTabs.map((tab) => {
            const isSelected = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xs'
                    : tab.highlight
                    ? 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
                    : tab.success
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200/80 text-slate-700'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filter Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar cliente, produto, telefone..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
            />
          </div>

          {/* Priority Select */}
          <div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-slate-700"
            >
              <option value="todas">Todas as Prioridades</option>
              <option value="alta">Prioridade Alta</option>
              <option value="media">Prioridade Média</option>
              <option value="normal">Prioridade Normal</option>
            </select>
          </div>

          {/* Intention Type Select */}
          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-slate-700"
            >
              <option value="todos">Todos os Motivos</option>
              <option value="tamanho">Falta de Tamanho</option>
              <option value="cor">Falta de Cor</option>
              <option value="estoque">Produto Esgotado</option>
              <option value="parecido">Produto Parecido</option>
              <option value="promocao">Aviso de Promoção</option>
              <option value="novidade">Aviso de Novidade</option>
            </select>
          </div>

          {/* Counter Summary */}
          <div className="flex items-center justify-end text-xs text-slate-500 font-semibold px-2">
            Mostrando {filteredIntentions.length} de {intentions.length} intenções
          </div>
        </div>

        {/* Batch selection bar */}
        {selectedIntentionIds.length > 0 && (
          <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center justify-between text-xs animate-in fade-in">
            <span className="font-bold text-indigo-900">
              {selectedIntentionIds.length} {selectedIntentionIds.length === 1 ? 'intenção selecionada' : 'intenções selecionadas'}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const firstSelected = intentions.find((i) => selectedIntentionIds.includes(i.id));
                  if (firstSelected) setActiveWhatsAppIntention(firstSelected);
                }}
                className="px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-500 transition-colors inline-flex items-center gap-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Avisar Selecionados</span>
              </button>
              <button
                onClick={() => setSelectedIntentionIds([])}
                className="px-3 py-1.5 bg-white text-slate-700 border border-slate-300 font-medium rounded-lg hover:bg-slate-50"
              >
                Desmarcar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Content: List View or Kanban Board */}
      {viewMode === 'list' ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 w-10 text-center">
                    <button onClick={toggleSelectAll} className="p-1">
                      {selectedIntentionIds.length > 0 &&
                      selectedIntentionIds.length === filteredIntentions.length ? (
                        <CheckSquare className="w-4 h-4 text-indigo-600" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400" />
                      )}
                    </button>
                  </th>
                  <th className="py-3 px-4">Cliente & Contato</th>
                  <th className="py-3 px-4">Produto Desejado</th>
                  <th className="py-3 px-4">Especificação do Desejo</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Prioridade</th>
                  <th className="py-3 px-4 text-right">Ações Rápidas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredIntentions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400">
                      Nenhuma intenção encontrada com os filtros selecionados.
                    </td>
                  </tr>
                ) : (
                  filteredIntentions.map((item) => {
                    const isSelected = selectedIntentionIds.includes(item.id);
                    return (
                      <tr
                        key={item.id}
                        className={`hover:bg-slate-50/80 transition-colors ${
                          isSelected ? 'bg-indigo-50/40' : ''
                        }`}
                      >
                        {/* Checkbox */}
                        <td className="py-3.5 px-4 text-center">
                          <button
                            onClick={() => toggleSelectOne(item.id)}
                            className="p-1 text-slate-400 hover:text-indigo-600"
                          >
                            {isSelected ? (
                              <CheckSquare className="w-4 h-4 text-indigo-600" />
                            ) : (
                              <Square className="w-4 h-4" />
                            )}
                          </button>
                        </td>

                        {/* Customer */}
                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => setSelectedCustomerIdForDetail(item.customerId)}
                            className="font-bold text-slate-900 hover:text-indigo-600 text-left block"
                          >
                            {item.customerName}
                          </button>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{item.customerPhone}</span>
                          </div>
                        </td>

                        {/* Product */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            {item.productImageUrl && (
                              <img
                                src={item.productImageUrl}
                                alt={item.productName}
                                referrerPolicy="no-referrer"
                                className="w-8 h-8 rounded-lg object-cover border border-slate-200 shrink-0"
                              />
                            )}
                            <div>
                              <div className="font-semibold text-slate-900">{item.productName}</div>
                              <div className="text-[11px] text-slate-500">
                                R$ {item.productPrice.toFixed(2)}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Specific desire */}
                        <td className="py-3.5 px-4">
                          <div className="inline-block bg-slate-100 px-2 py-0.5 rounded text-[11px] font-medium text-slate-800">
                            {item.intentionLabel}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-1">
                            {item.requestedSize && <span className="mr-2">Tam: <strong>{item.requestedSize}</strong></span>}
                            {item.requestedColor && <span>Cor: <strong>{item.requestedColor}</strong></span>}
                          </div>
                        </td>

                        {/* Status */}
                        <td className="py-3.5 px-4 text-center">
                          {getStatusBadge(item.status)}
                        </td>

                        {/* Priority */}
                        <td className="py-3.5 px-4 text-center">
                          {getPriorityBadge(item.priority)}
                        </td>

                        {/* Quick Actions */}
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {/* WhatsApp Trigger */}
                            <button
                              onClick={() => setActiveWhatsAppIntention(item)}
                              className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                              title="Avisar no WhatsApp"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </button>

                            {/* Mark Converted */}
                            {item.status !== 'convertida' && (
                              <button
                                onClick={() => handleOpenConversionModal(item)}
                                className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 transition-colors"
                                title="Marcar como Venda Recuperada"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                            )}

                            {/* Status Changer Dropdown */}
                            <select
                              value={item.status}
                              onChange={(e) => updateIntentionStatus(item.id, e.target.value as IntentionStatus)}
                              className="text-[11px] bg-slate-50 border border-slate-200 rounded-lg p-1 text-slate-700 focus:outline-none"
                            >
                              <option value="aguardando_produto">Aguardando Estoque</option>
                              <option value="produto_disponivel">Produto Disponível</option>
                              <option value="cliente_avisado">Cliente Avisado</option>
                              <option value="aguardando_retorno">Aguardando Retorno</option>
                              <option value="convertida">Convertida</option>
                              <option value="sem_resposta">Sem Resposta</option>
                              <option value="perdida">Perdida</option>
                            </select>

                            {/* Delete */}
                            <button
                              onClick={() => {
                                if (confirm(`Remover intenção de ${item.customerName}?`)) {
                                  deleteIntention(item.id);
                                }
                              }}
                              className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                              title="Excluir"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Kanban Board View */
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
          {kanbanColumns.map((col) => {
            const colIntentions = intentions.filter((i) => i.status === col.id);
            return (
              <div
                key={col.id}
                className="bg-slate-100/70 border border-slate-200 rounded-2xl p-3 flex flex-col min-h-[500px]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                  <span className="text-xs font-bold text-slate-800">{col.title}</span>
                  <span className="text-[11px] font-bold bg-white text-slate-700 px-2 py-0.5 rounded-full shadow-xs border border-slate-200">
                    {colIntentions.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                  {colIntentions.length === 0 ? (
                    <div className="h-32 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 text-xs text-center p-3">
                      Nenhum item nesta etapa
                    </div>
                  ) : (
                    colIntentions.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs hover:border-indigo-300 transition-all flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-1 mb-2">
                            <button
                              onClick={() => setSelectedCustomerIdForDetail(item.customerId)}
                              className="font-bold text-xs text-slate-900 hover:text-indigo-600 text-left truncate"
                            >
                              {item.customerName}
                            </button>
                            {getPriorityBadge(item.priority)}
                          </div>

                          <div className="text-xs font-semibold text-slate-800 mb-1">
                            {item.productName}
                          </div>

                          <div className="p-2 bg-slate-50 rounded-lg text-[11px] text-slate-600 mb-2.5">
                            <span className="block font-medium text-indigo-700">
                              {item.intentionLabel}
                            </span>
                            {item.requestedSize && <span>Tam: {item.requestedSize} </span>}
                            {item.requestedColor && <span>• Cor: {item.requestedColor}</span>}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                          <span className="font-bold text-slate-900">
                            R$ {item.productPrice.toFixed(2)}
                          </span>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setActiveWhatsAppIntention(item)}
                              className="p-1 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                              title="Avisar WhatsApp"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </button>

                            {item.status !== 'convertida' && (
                              <button
                                onClick={() => handleOpenConversionModal(item)}
                                className="p-1 rounded bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200"
                                title="Marcar como Convertida"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal: Confirm Sale Conversion */}
      {conversionModalIntention && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Registrar Venda Recuperada!
                </h3>
                <p className="text-xs text-slate-500">
                  Cliente retornou e concluiu a compra
                </p>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs mb-4 space-y-1">
              <div><strong>Cliente:</strong> {conversionModalIntention.customerName}</div>
              <div><strong>Produto:</strong> {conversionModalIntention.productName}</div>
              <div><strong>Especificação:</strong> {conversionModalIntention.intentionLabel}</div>
            </div>

            <div className="space-y-3 mb-5">
              <label className="block text-xs font-bold text-slate-700">
                Valor Final Faturado (R$):
              </label>
              <input
                type="number"
                step="0.01"
                value={conversionCustomValue}
                onChange={(e) => setConversionCustomValue(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <p className="text-[11px] text-slate-500">
                Esse valor será adicionado ao total de faturamento salvo pelo PÓS.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setConversionModalIntention(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmConversion}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs"
              >
                Confirmar Venda (+R$ {conversionCustomValue.toFixed(2)})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
