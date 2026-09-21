import React from 'react';
import { usePos } from '../context/PosContext';
import {
  Sparkles,
  BellRing,
  MessageCircle,
  X,
  ArrowRight,
  PackageCheck,
  Phone,
  Tag,
} from 'lucide-react';

export const StockArrivalAlertModal: React.FC = () => {
  const { stockAlert, setStockAlert, setActiveWhatsAppIntention, setActiveView } = usePos();

  if (!stockAlert) return null;

  const { product, quantityAdded, matchedIntentions } = stockAlert;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-indigo-950 p-6 text-white relative">
          <button
            onClick={() => setStockAlert(null)}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black mb-3 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>Nova Oportunidade PÓS</span>
          </div>

          <h2 className="text-xl font-extrabold text-white leading-tight">
            {quantityAdded} unidades de {product.name} entraram no estoque!
          </h2>

          <p className="text-xs text-indigo-200 mt-1">
            Identificamos <strong>{matchedIntentions.length} {matchedIntentions.length === 1 ? 'cliente que demonstrou' : 'clientes que demonstraram'}</strong> interesse prévio neste produto.
          </p>
        </div>

        {/* Modal Body: List of Interested Customers */}
        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Clientes Interessados Aguardando:</span>
            <span className="text-indigo-600 font-extrabold">{matchedIntentions.length} encontrados</span>
          </div>

          <div className="space-y-2.5">
            {matchedIntentions.map((intention) => (
              <div
                key={intention.id}
                className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-indigo-300 transition-all flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-xs truncate">
                      {intention.customerName}
                    </span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-0.5">
                      <Phone className="w-2.5 h-2.5 opacity-50" />
                      {intention.customerPhone}
                    </span>
                  </div>

                  <div className="text-[11px] text-indigo-700 font-medium mt-0.5">
                    &ldquo;{intention.intentionLabel}&rdquo;
                    {intention.requestedSize && (
                      <span className="ml-1 font-bold text-slate-800">
                        (Tam: {intention.requestedSize})
                      </span>
                    )}
                    {intention.requestedColor && (
                      <span className="ml-1 text-slate-600">
                        (Cor: {intention.requestedColor})
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setStockAlert(null);
                    setActiveWhatsAppIntention(intention);
                  }}
                  className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Avisar</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => {
              setStockAlert(null);
              setActiveView('intentions');
            }}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            <span>Ver todas as intenções</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setStockAlert(null)}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
};
