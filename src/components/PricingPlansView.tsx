import React, { useState } from 'react';
import { usePos } from '../context/PosContext';
import {
  CreditCard,
  Check,
  Sparkles,
  Cpu,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export const PricingPlansView: React.FC = () => {
  const { setActiveView } = usePos();
  const [ticketMedio, setTicketMedio] = useState<number>(180);
  const [recuperacoesMes, setRecuperacoesMes] = useState<number>(5);

  const totalRecuperado = ticketMedio * recuperacoesMes;
  const planoCusto = 149;
  const lucroLiquido = totalRecuperado - planoCusto;
  const roi = Math.round((lucroLiquido / planoCusto) * 100);

  const plans = [
    {
      name: 'Plano Básico',
      price: 'R$ 49',
      period: '/mês',
      desc: 'Ideal para lojas individuais iniciando no registro digital de intenções.',
      features: [
        'Display QR Code de balcão para impressão',
        'Até 100 intenções registradas por mês',
        'Simulador e link direto de WhatsApp',
        'Gestão básica de estoque e demanda',
        '1 usuário lojista',
      ],
      popular: false,
      cta: 'Assinar Básico',
      color: 'border-slate-200 bg-white',
    },
    {
      name: 'Plano Profissional',
      price: 'R$ 99',
      period: '/mês',
      desc: 'Para lojas que desejam métricas avançadas e recuperação intensiva.',
      features: [
        'Tudo do Plano Básico',
        'Intenções de compra ILIMITADAS',
        'Alertas automáticos de entrada de estoque',
        'Dashboard completo de conversão e funil',
        'Histórico cruzado de compras vs desejos',
        'Até 5 usuários / vendedores',
      ],
      popular: true,
      cta: 'Assinar Profissional',
      color: 'border-indigo-500 bg-indigo-50/30 ring-2 ring-indigo-500/20',
    },
    {
      name: 'Plano + Dispositivo PÓS',
      price: 'R$ 149',
      period: '/mês',
      desc: 'Solução Phygital completa: Hardware inteligente de balcão incluso.',
      features: [
        'Tudo do Plano Profissional',
        '1 Dispositivo Físico PÓS Touch de balcão (comodato)',
        'Suporte a aproximação NFC + QR Code dinâmico',
        'Display de alta definição no balcão da loja',
        'Garantia total e substituição do hardware',
        'Suporte prioritário via WhatsApp',
      ],
      popular: false,
      cta: 'Quero com Dispositivo',
      color: 'border-purple-300 bg-purple-50/20',
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Modelo de Negócio Sustentável</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
          Planos & Precificação PÓS
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Combinação de software SaaS em nuvem e hardware inteligente de balcão com retorno sobre investimento garantido no primeiro mês.
        </p>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-3xl p-6 border shadow-xs flex flex-col justify-between relative transition-all hover:shadow-md ${plan.color}`}
          >
            {plan.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-xs">
                Mais Escolhido
              </div>
            )}

            <div>
              <div className="mb-4">
                <h3 className="font-extrabold text-slate-900 text-base">{plan.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{plan.desc}</p>
              </div>

              <div className="flex items-baseline gap-1 my-4 pb-4 border-b border-slate-200/80">
                <span className="text-3xl font-black text-slate-900">{plan.price}</span>
                <span className="text-xs text-slate-500 font-semibold">{plan.period}</span>
              </div>

              <ul className="space-y-2.5 text-xs text-slate-600 mb-6">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => alert(`Plano ${plan.name} selecionado para apresentação de modelo de negócio!`)}
              className={`w-full py-3 rounded-xl text-xs font-bold transition-all shadow-xs ${
                plan.popular
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Interactive ROI Calculator */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-indigo-900/50">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-display">
                Calculadora Interativa de Retorno (ROI) do Lojista
              </h3>
              <p className="text-xs text-indigo-200">
                Veja como recuperar apenas poucas vendas por mês cobre o custo do sistema de forma exponencial:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white/5 p-6 rounded-2xl border border-white/10">
            {/* Sliders */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-300">Ticket Médio da sua loja (R$):</span>
                  <span className="text-emerald-400">R$ {ticketMedio}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="10"
                  value={ticketMedio}
                  onChange={(e) => setTicketMedio(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-300">Vendas Recuperadas com o PÓS por mês:</span>
                  <span className="text-indigo-400">{recuperacoesMes} vendas</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={recuperacoesMes}
                  onChange={(e) => setRecuperacoesMes(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Outcome */}
            <div className="bg-white/10 rounded-xl p-4 flex flex-col justify-center space-y-2 text-center">
              <span className="text-[11px] uppercase font-bold text-slate-300">
                Faturamento Recuperado Estimado
              </span>
              <div className="text-3xl font-black text-emerald-400">
                +R$ {totalRecuperado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} /mês
              </div>
              <p className="text-xs text-slate-300">
                Lucro Líquido adicional: <strong className="text-white">R$ {lucroLiquido.toFixed(2)}</strong> (ROI de <span className="text-emerald-400 font-bold">{roi}%</span>)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
