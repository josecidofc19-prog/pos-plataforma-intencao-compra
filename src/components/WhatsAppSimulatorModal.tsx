import React, { useState, useEffect } from 'react';
import { usePos } from '../context/PosContext';
import {
  MessageCircle,
  X,
  Send,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  ShoppingBag,
  Store,
  Edit3,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const WhatsAppSimulatorModal: React.FC = () => {
  const {
    activeWhatsAppIntention,
    setActiveWhatsAppIntention,
    updateIntentionStatus,
    markIntentionAsConverted,
    store,
  } = usePos();

  const [messageText, setMessageText] = useState('');
  const [hasSent, setHasSent] = useState(false);
  const [conversionCustomValue, setConversionCustomValue] = useState<number>(0);
  const [showConversionFollowUp, setShowConversionFollowUp] = useState(false);

  useEffect(() => {
    if (activeWhatsAppIntention) {
      const { customerName, productName, requestedSize, requestedColor } = activeWhatsAppIntention;
      const firstName = customerName.split(' ')[0];
      
      const sizeNote = requestedSize ? ` no tamanho ${requestedSize}` : '';
      const colorNote = requestedColor ? ` na cor ${requestedColor}` : '';

      const template = `Olá, ${firstName}! 👋 Aqui é da ${store.name}.\n\nVocê pediu para avisarmos quando chegasse a *${productName}*${sizeNote}${colorNote}.\n\nAcabou de chegar uma nova remessa no nosso estoque! 🎉\n\nQuer que eu reserve uma unidade exclusiva para você passar aqui e experimentar?`;

      setMessageText(template);
      setConversionCustomValue(activeWhatsAppIntention.productPrice);
      setHasSent(activeWhatsAppIntention.status === 'cliente_avisado' || activeWhatsAppIntention.status === 'convertida');
      setShowConversionFollowUp(activeWhatsAppIntention.status === 'cliente_avisado');
    }
  }, [activeWhatsAppIntention, store.name]);

  if (!activeWhatsAppIntention) return null;

  const handleSimulateSend = () => {
    updateIntentionStatus(activeWhatsAppIntention.id, 'cliente_avisado', {
      notifiedMessage: messageText,
    });
    setHasSent(true);
    setShowConversionFollowUp(true);
  };

  const handleOpenRealWhatsApp = () => {
    const rawPhone = activeWhatsAppIntention.customerPhone.replace(/\D/g, '');
    const fullPhone = rawPhone.length === 11 ? `55${rawPhone}` : rawPhone;
    const encoded = encodeURIComponent(messageText);
    window.open(`https://wa.me/${fullPhone}?text=${encoded}`, '_blank');
    handleSimulateSend();
  };

  const handleMarkBought = () => {
    markIntentionAsConverted(activeWhatsAppIntention.id, conversionCustomValue);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    setTimeout(() => {
      setActiveWhatsAppIntention(null);
    }, 1200);
  };

  const handleMarkNotBought = () => {
    updateIntentionStatus(activeWhatsAppIntention.id, 'perdida', {
      lostReason: 'Cliente desistiu ou comprou em outro local após contato.',
    });
    setActiveWhatsAppIntention(null);
  };

  const handleMarkNoReply = () => {
    updateIntentionStatus(activeWhatsAppIntention.id, 'sem_resposta');
    setActiveWhatsAppIntention(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header (WhatsApp Brand Bar) */}
        <div className="bg-[#075E54] text-white p-4 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
              {activeWhatsAppIntention.customerName.charAt(0)}
            </div>
            <div>
              <div className="font-bold text-sm leading-tight">
                {activeWhatsAppIntention.customerName}
              </div>
              <div className="text-[11px] text-emerald-200">
                {activeWhatsAppIntention.customerPhone} • {store.name}
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveWhatsAppIntention(null)}
            className="text-white/80 hover:text-white p-1 rounded hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Intention Summary Pill */}
        <div className="bg-emerald-50/80 px-4 py-2 border-b border-emerald-100 flex items-center justify-between text-xs">
          <span className="text-emerald-950 font-semibold">
            Interesse: <strong>{activeWhatsAppIntention.productName}</strong> ({activeWhatsAppIntention.intentionLabel})
          </span>
          <span className="text-[10px] font-bold bg-white text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
            R$ {activeWhatsAppIntention.productPrice.toFixed(2)}
          </span>
        </div>

        {/* Body (WhatsApp Chat Background) */}
        <div className="p-4 bg-[#ECE5DD] flex-1 overflow-y-auto space-y-4">
          <div className="text-center">
            <span className="text-[10px] bg-white/90 text-slate-600 px-2.5 py-1 rounded-full shadow-2xs font-medium">
              Simulador de Mensagem PÓS
            </span>
          </div>

          {/* Outgoing Message Bubble */}
          <div className="flex justify-end">
            <div className="max-w-[85%] bg-[#DCF8C6] text-slate-800 p-3 rounded-xl rounded-tr-none shadow-xs border border-emerald-200/50 text-xs">
              <textarea
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                rows={5}
                className="w-full bg-transparent border-none resize-none focus:outline-none text-xs text-slate-800 leading-relaxed"
                placeholder="Escreva a mensagem personalizada..."
              />
              <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1 pt-1 border-t border-emerald-200/30">
                <span className="flex items-center gap-1 text-slate-500">
                  <Edit3 className="w-2.5 h-2.5" />
                  Clique no texto para editar
                </span>
                <span>{new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} ✓✓</span>
              </div>
            </div>
          </div>

          {/* If Sent, show follow-up conversion actions */}
          {showConversionFollowUp && (
            <div className="bg-white rounded-xl p-4 shadow-md border border-slate-200 space-y-3 animate-in fade-in">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Resultado do Contato (Fluxo de Conversão)</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-tight">
                Após avisar o cliente, registre o que aconteceu para alimentar as métricas de vendas recuperadas:
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={handleMarkBought}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xs transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Comprou! (Recuperada)</span>
                </button>

                <button
                  onClick={() => {
                    updateIntentionStatus(activeWhatsAppIntention.id, 'cliente_avisado');
                    setActiveWhatsAppIntention(null);
                  }}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs border border-indigo-200 transition-colors"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Ainda Negociando</span>
                </button>

                <button
                  onClick={handleMarkNoReply}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs transition-colors"
                >
                  <span>Sem Resposta</span>
                </button>

                <button
                  onClick={handleMarkNotBought}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium text-xs transition-colors"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Não Comprou</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
          <button
            onClick={handleOpenRealWhatsApp}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            title="Abrir WhatsApp Web / App real"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Abrir WhatsApp Real</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveWhatsAppIntention(null)}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Fechar
            </button>
            <button
              onClick={handleSimulateSend}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Simular Envio e Avisar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
