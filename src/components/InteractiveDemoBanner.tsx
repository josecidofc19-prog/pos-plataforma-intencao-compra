import React from 'react';
import { usePos } from '../context/PosContext';
import {
  Sparkles,
  ArrowRight,
  UserCheck,
  Eye,
  PackagePlus,
  MessageSquare,
  CheckCircle2,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';

interface InteractiveDemoBannerProps {
  onClose: () => void;
}

export const InteractiveDemoBanner: React.FC<InteractiveDemoBannerProps> = ({ onClose }) => {
  const { runAutomatedDemoStep, resetDemoData, setActiveView } = usePos();

  const steps = [
    {
      step: 1,
      title: '1. Registro Totem',
      desc: 'Cliente quer Jaqueta Jeans G',
      action: () => runAutomatedDemoStep(1),
      btnLabel: 'Simular Totem',
      icon: UserCheck,
    },
    {
      step: 2,
      title: '2. Painel Lojista',
      desc: 'Intenção capturada em tempo real',
      action: () => {
        setActiveView('intentions');
      },
      btnLabel: 'Ver Intenções',
      icon: Eye,
    },
    {
      step: 3,
      title: '3. Chegada Estoque',
      desc: 'Alerta instantâneo de oportunidade',
      action: () => runAutomatedDemoStep(3),
      btnLabel: '+10 Jaquetas',
      icon: PackagePlus,
    },
    {
      step: 4,
      title: '4. Aviso WhatsApp',
      desc: 'Mensagem pronta para o cliente',
      action: () => runAutomatedDemoStep(4),
      btnLabel: 'Abrir WhatsApp',
      icon: MessageSquare,
    },
    {
      step: 5,
      title: '5. Venda Recuperada',
      desc: 'Conversão concluída e KPIs atualizados',
      action: () => runAutomatedDemoStep(5),
      btnLabel: 'Marcar Compra',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="bg-slate-950 text-white border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300 font-display">
                Roteiro de Demonstração Interativa PÓS
              </h3>
              <p className="text-xs text-slate-400">
                Execute os 5 passos interativos para demonstrar o ciclo de intenção até a recuperação de receita:
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto">
            <button
              onClick={() => {
                resetDemoData();
                setActiveView('dashboard');
              }}
              className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar Dados</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              title="Fechar guia"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Steps Horizontal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-slate-900/90 border border-slate-800 hover:border-indigo-500/50 rounded-xl p-3 flex flex-col justify-between transition-all group"
              >
                <div className="mb-2.5">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-xs font-bold text-white">
                      {item.title}
                    </span>
                    <Icon className="w-3.5 h-3.5 text-indigo-400" />
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    {item.desc}
                  </p>
                </div>
                <button
                  onClick={item.action}
                  className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all shadow-xs active:scale-[0.98]"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>{item.btnLabel}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

