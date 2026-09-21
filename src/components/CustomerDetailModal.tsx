import React from 'react';
import { usePos } from '../context/PosContext';
import {
  X,
  User,
  Phone,
  Mail,
  Calendar,
  ShoppingBag,
  HeartHandshake,
  MessageCircle,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const CustomerDetailModal: React.FC = () => {
  const {
    customers,
    intentions,
    selectedCustomerIdForDetail,
    setSelectedCustomerIdForDetail,
    setActiveWhatsAppIntention,
  } = usePos();

  if (!selectedCustomerIdForDetail) return null;

  const customer = customers.find((c) => c.id === selectedCustomerIdForDetail);
  if (!customer) return null;

  const customerIntentions = intentions.filter(
    (i) => i.customerId === customer.id || i.customerPhone === customer.phone
  );

  const totalSpent = customer.purchaseHistory.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white relative">
          <button
            onClick={() => setSelectedCustomerIdForDetail(null)}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
              {customer.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{customer.name}</h2>
              <div className="flex flex-wrap items-center gap-3 text-xs text-indigo-200/80 mt-1">
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  {customer.phone}
                </span>
                {customer.email && (
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" />
                    {customer.email}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Cliente desde {new Date(customer.createdAt).toLocaleDateString('pt-BR')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Philosophical Section: COMPROU vs QUER COMPRAR */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Concept Banner */}
          <div className="p-3 bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200/70 rounded-xl flex items-center justify-between text-xs text-indigo-900">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>
                <strong>Visão PÓS:</strong> Comparando o histórico passado com o desejo futuro do cliente.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Column 1: O QUE O CLIENTE JÁ COMPROU */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4 text-slate-400" />
                  <span>O que o cliente comprou</span>
                </h3>
                <span className="text-xs font-bold text-slate-700">
                  {customer.purchaseHistory.length} itens (R$ {totalSpent.toFixed(2)})
                </span>
              </div>

              {customer.purchaseHistory.length === 0 ? (
                <div className="p-6 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-center text-xs text-slate-400">
                  Nenhuma compra anterior faturada. O primeiro contato foi através de uma intenção!
                </div>
              ) : (
                <div className="space-y-2">
                  {customer.purchaseHistory.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between"
                    >
                      <div>
                        <div className="font-bold text-slate-800">{item.productName}</div>
                        <div className="text-[11px] text-slate-500">
                          {item.date} • {item.size && `Tam: ${item.size}`} {item.color && `• ${item.color}`}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-slate-900">R$ {item.price.toFixed(2)}</span>
                        {item.recoveredFromIntention && (
                          <span className="block text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded mt-0.5">
                            Recuperada via PÓS
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Column 2: O QUE O CLIENTE QUER COMPRAR (PÓS) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-indigo-200 pb-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4 text-indigo-600" />
                  <span>O que o cliente quer comprar</span>
                </h3>
                <span className="text-xs font-bold text-indigo-900 bg-indigo-50 px-2 py-0.5 rounded-full">
                  {customerIntentions.length} intenções
                </span>
              </div>

              {customerIntentions.length === 0 ? (
                <div className="p-6 rounded-xl bg-indigo-50/50 border border-dashed border-indigo-200 text-center text-xs text-indigo-400">
                  Nenhuma intenção ativa no momento.
                </div>
              ) : (
                <div className="space-y-2">
                  {customerIntentions.map((int) => (
                    <div
                      key={int.id}
                      className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-bold text-indigo-950">{int.productName}</div>
                          <div className="text-[11px] text-indigo-700 font-medium mt-0.5">
                            &ldquo;{int.intentionLabel}&rdquo;
                          </div>
                          {(int.requestedSize || int.requestedColor) && (
                            <div className="text-[10px] text-slate-600 mt-0.5">
                              {int.requestedSize && <span>Tamanho: <strong>{int.requestedSize}</strong> </span>}
                              {int.requestedColor && <span>Cor: <strong>{int.requestedColor}</strong></span>}
                            </div>
                          )}
                        </div>

                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            int.status === 'convertida'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : int.status === 'produto_disponivel'
                              ? 'bg-amber-100 text-amber-900 border-amber-300'
                              : 'bg-white text-slate-700 border-slate-300'
                          }`}
                        >
                          {int.status === 'aguardando_produto' && 'Aguardando Estoque'}
                          {int.status === 'produto_disponivel' && 'Disponível na Loja'}
                          {int.status === 'cliente_avisado' && 'Avisado'}
                          {int.status === 'convertida' && 'Convertida ✓'}
                          {int.status === 'sem_resposta' && 'Sem Resposta'}
                          {int.status === 'perdida' && 'Perdida'}
                        </span>
                      </div>

                      <div className="pt-2 border-t border-indigo-200/60 flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">{new Date(int.createdAt).toLocaleDateString('pt-BR')}</span>
                        <button
                          onClick={() => {
                            setSelectedCustomerIdForDetail(null);
                            setActiveWhatsAppIntention(int);
                          }}
                          className="font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 bg-white px-2 py-1 rounded-md border border-emerald-200 shadow-2xs"
                        >
                          <MessageCircle className="w-3 h-3 text-emerald-600" />
                          <span>Avisar no WhatsApp</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Customer Notes */}
          {customer.notes && (
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <span className="font-bold text-slate-700 block mb-0.5">Observações Internas da Loja:</span>
              <p className="text-slate-600">{customer.notes}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end">
          <button
            onClick={() => setSelectedCustomerIdForDetail(null)}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Fechar Perfil
          </button>
        </div>
      </div>
    </div>
  );
};
