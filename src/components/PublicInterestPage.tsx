import React, { useState } from 'react';
import { usePos } from '../context/PosContext';
import { IntentionType } from '../types';
import {
  Heart,
  Sparkles,
  CheckCircle2,
  Phone,
  User,
  Mail,
  ShieldCheck,
  ArrowLeft,
  Search,
  Store,
  Tag,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const PublicInterestPage: React.FC = () => {
  const { products, registerIntention, store, setActiveView } = usePos();

  const [selectedProduct, setSelectedProduct] = useState<string>(products[0]?.id || '');
  const [intentionType, setIntentionType] = useState<IntentionType>('tamanho');
  const [requestedSize, setRequestedSize] = useState<string>('G');
  const [requestedColor, setRequestedColor] = useState<string>('Preto');
  const [customerName, setCustomerName] = useState<string>('João');
  const [customerPhone, setCustomerPhone] = useState<string>('(11) 99999-9999');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [consentGiven, setConsentGiven] = useState<boolean>(true);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [searchProductQuery, setSearchProductQuery] = useState<string>('');

  const intentionOptions: { type: IntentionType; label: string; desc: string }[] = [
    {
      type: 'tamanho',
      label: 'Quero quando chegar meu tamanho',
      desc: 'Não achei o tamanho que veste perfeitamente em mim',
    },
    {
      type: 'cor',
      label: 'Quero quando chegar outra cor',
      desc: 'Gostei do modelo, mas procuro em outra tonalidade',
    },
    {
      type: 'estoque',
      label: 'Quero esse produto quando voltar ao estoque',
      desc: 'O produto está esgotado no momento',
    },
    {
      type: 'parecido',
      label: 'Quero produtos parecidos',
      desc: 'Me avise sobre lançamentos e peças similares',
    },
    {
      type: 'promocao',
      label: 'Quero ser avisado quando tiver promoção',
      desc: 'Quero receber ofertas e descontos especiais nesta categoria',
    },
    {
      type: 'novidade',
      label: 'Quero receber novidades da loja',
      desc: 'Quero ver os próximos lançamentos da coleção',
    },
  ];

  const currentProductObj = products.find((p) => p.id === selectedProduct) || products[0];

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchProductQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchProductQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !selectedProduct) {
      alert('Por favor, informe seu Nome, WhatsApp e selecione um produto.');
      return;
    }
    if (!consentGiven) {
      alert('Por favor, confirme o consentimento para podermos entrar em contato pelo WhatsApp.');
      return;
    }

    const selectedOption = intentionOptions.find((o) => o.type === intentionType);

    registerIntention({
      productId: selectedProduct,
      customerName,
      customerPhone,
      customerEmail,
      intentionType,
      intentionLabel: selectedOption?.label || 'Quero quando chegar novidade',
      requestedSize: intentionType === 'tamanho' || intentionType === 'estoque' ? requestedSize : undefined,
      requestedColor: intentionType === 'cor' ? requestedColor : undefined,
      notes,
    });

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.5 },
    });

    setSubmitted(true);
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setNotes('');
  };

  return (
    <div className="min-h-screen bg-slate-100 py-6 px-4 sm:px-6 flex flex-col items-center justify-center">
      {/* Return to Merchant Panel Bar */}
      <div className="w-full max-w-md mb-4 flex items-center justify-between">
        <button
          onClick={() => setActiveView('dashboard')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 bg-white px-3 py-1.5 rounded-full shadow-xs border border-slate-200"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar ao Painel do Lojista</span>
        </button>

        <span className="text-[11px] font-bold text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-200">
          Modo Totem / Cliente
        </span>
      </div>

      {/* Main Mobile Screen Container */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
        {/* Header with Store Branding */}
        <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-indigo-900 text-white p-6 relative overflow-hidden text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-bold mb-2">
            <Store className="w-3.5 h-3.5" />
            <span>{store.name}</span>
          </div>

          <h1 className="text-xl font-extrabold text-white tracking-tight">
            O que você gostaria de encontrar?
          </h1>
          <p className="text-xs text-indigo-200/90 mt-1 max-w-xs mx-auto">
            Deixe seu interesse e avisaremos pelo WhatsApp assim que o produto chegar na loja.
          </p>
        </div>

        {/* Form or Confirmation */}
        {submitted ? (
          <div className="p-8 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-black text-slate-900">
                Interesse Registrado com Sucesso! 🎉
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Obrigado, <strong>{customerName}</strong>! Registramos seu interesse no produto{' '}
                <strong className="text-indigo-900">{currentProductObj?.name}</strong>.
              </p>
              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-xs text-indigo-900 font-medium text-left mt-3">
                ✓ Avisaremos você no WhatsApp <strong>{customerPhone}</strong> assim que houver novidade.<br />
                ✓ Agora a loja sabe exatamente o que você procura!
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleResetForm}
                className="w-full py-3 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors shadow-xs"
              >
                Registrar Outro Interesse
              </button>

              <button
                onClick={() => setActiveView('intentions')}
                className="w-full py-2.5 rounded-xl text-xs font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors"
              >
                Ver esta intenção no Painel do Lojista →
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Step 1: Select Product */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2 flex items-center justify-between">
                <span>1. Escolha o Produto:</span>
                <span className="text-[10px] text-slate-400 font-normal">Toque para selecionar</span>
              </label>

              {/* Product Grid / Cards */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {filteredProducts.map((p) => {
                  const isSelected = selectedProduct === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        setSelectedProduct(p.id);
                        if (p.sizes.length > 0) setRequestedSize(p.sizes[0]);
                        if (p.color) setRequestedColor(p.color);
                      }}
                      className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-500/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 text-xs truncate">
                            {p.name}
                          </p>
                          <p className="text-[10px] text-slate-500">
                            {p.category} • R$ {p.price.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {isSelected ? (
                          <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-slate-300" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: What would you like? (Options) */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                2. O que você gostaria?
              </label>

              <div className="space-y-1.5">
                {intentionOptions.map((opt) => {
                  const isSelected = intentionType === opt.type;
                  return (
                    <label
                      key={opt.type}
                      className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/60 text-slate-900'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="intentionType"
                        checked={isSelected}
                        onChange={() => setIntentionType(opt.type)}
                        className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-slate-300"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-xs">{opt.label}</div>
                        <div className="text-[10px] text-slate-500 leading-tight">{opt.desc}</div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Specific Size / Color Options */}
            {(intentionType === 'tamanho' || intentionType === 'estoque') && currentProductObj && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <label className="block text-xs font-bold text-slate-800">
                  Qual tamanho você procura?
                </label>
                <div className="flex flex-wrap gap-2">
                  {currentProductObj.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRequestedSize(s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                        requestedSize === s
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                  <input
                    type="text"
                    placeholder="Outro tam..."
                    value={!currentProductObj.sizes.includes(requestedSize) ? requestedSize : ''}
                    onChange={(e) => setRequestedSize(e.target.value)}
                    className="px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs w-24 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>
            )}

            {intentionType === 'cor' && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <label className="block text-xs font-bold text-slate-800">
                  Qual cor você procura?
                </label>
                <input
                  type="text"
                  placeholder="Ex: Preto, Azul Marinho, Off-White..."
                  value={requestedColor}
                  onChange={(e) => setRequestedColor(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            )}

            {/* Step 3: Customer Details */}
            <div className="space-y-3 pt-1">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
                3. Seus Dados de Contato:
              </label>

              <div>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Seu Nome Completo"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp (ex: 11 99999-9999)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <textarea
                  placeholder="Alguma observação especial? (opcional)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {/* LGPD Consent Checkbox */}
              <label className="flex items-start gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                />
                <span className="text-[11px] text-slate-600 leading-tight">
                  Concordo em receber comunicações da loja relacionadas ao meu interesse via WhatsApp (Privacidade & LGPD garantidas).
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Quero Ser Avisado</span>
            </button>
          </form>
        )}
      </div>

      <p className="text-[11px] text-slate-400 mt-4 text-center">
        PÓS © 2026 — Inteligência de Intenção de Compra no Varejo
      </p>
    </div>
  );
};
