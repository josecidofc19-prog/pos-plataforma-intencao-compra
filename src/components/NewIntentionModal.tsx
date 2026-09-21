import React, { useState } from 'react';
import { usePos } from '../context/PosContext';
import { IntentionType, PriorityLevel } from '../types';
import { X, HeartHandshake, User, Phone, Tag, Sparkles } from 'lucide-react';

interface NewIntentionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewIntentionModal: React.FC<NewIntentionModalProps> = ({ isOpen, onClose }) => {
  const { products, registerIntention } = usePos();

  const [productId, setProductId] = useState(products[0]?.id || '');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [intentionType, setIntentionType] = useState<IntentionType>('tamanho');
  const [requestedSize, setRequestedSize] = useState('G');
  const [requestedColor, setRequestedColor] = useState('');
  const [priority, setPriority] = useState<PriorityLevel>('alta');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const currentProduct = products.find((p) => p.id === productId) || products[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !productId) {
      alert('Preencha os campos obrigatórios.');
      return;
    }

    const typeLabels: Record<IntentionType, string> = {
      tamanho: 'Quero quando chegar meu tamanho',
      cor: 'Quero quando chegar outra cor',
      estoque: 'Quero esse produto quando voltar ao estoque',
      parecido: 'Quero produtos parecidos',
      promocao: 'Quero ser avisado quando tiver promoção',
      novidade: 'Quero receber novidades',
      outro: 'Interesse geral',
    };

    registerIntention({
      productId,
      customerName,
      customerPhone,
      customerEmail,
      intentionType,
      intentionLabel: typeLabels[intentionType],
      requestedSize,
      requestedColor,
      priority,
      notes,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-indigo-400" />
            <div>
              <h2 className="font-bold text-base">Registrar Intenção no Balcão</h2>
              <p className="text-[11px] text-indigo-200">Entrada manual pelo lojista / vendedor</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
          {/* Select Product */}
          <div>
            <label className="block font-bold text-slate-700 mb-1">Produto Desejado *</label>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (Estoque: {p.stock} un - R$ {p.price.toFixed(2)})
                </option>
              ))}
            </select>
          </div>

          {/* Intention Type */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Motivo / Interesse *</label>
              <select
                value={intentionType}
                onChange={(e) => setIntentionType(e.target.value as IntentionType)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              >
                <option value="tamanho">Aguardando Tamanho</option>
                <option value="cor">Aguardando Outra Cor</option>
                <option value="estoque">Aguardando Reposição Geral</option>
                <option value="parecido">Quer Produto Parecido</option>
                <option value="promocao">Avisar em Promoção</option>
                <option value="novidade">Novidades da Coleção</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Prioridade</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              >
                <option value="alta">Alta (Cliente quente)</option>
                <option value="media">Média</option>
                <option value="normal">Normal</option>
              </select>
            </div>
          </div>

          {/* Size / Color */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Tamanho Solicitado</label>
              <input
                type="text"
                placeholder="Ex: G, 42, GG"
                value={requestedSize}
                onChange={(e) => setRequestedSize(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Cor Solicitada</label>
              <input
                type="text"
                placeholder="Ex: Preto, Off-White"
                value={requestedColor}
                onChange={(e) => setRequestedColor(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
          </div>

          {/* Customer info */}
          <div className="border-t border-slate-100 pt-3 space-y-3">
            <h3 className="font-bold text-slate-800">Dados do Cliente</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nome Completo *</label>
                <input
                  type="text"
                  required
                  placeholder="Nome do cliente"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="(11) 99999-9999"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Observações da conversa</label>
              <textarea
                rows={2}
                placeholder="Ex: Cliente tem viagem marcada na sexta-feira..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-xs"
            >
              Salvar Intenção
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
