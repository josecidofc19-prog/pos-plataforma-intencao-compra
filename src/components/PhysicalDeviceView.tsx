import React from 'react';
import { usePos } from '../context/PosContext';
import {
  Cpu,
  Wifi,
  Radio,
  Monitor,
  Zap,
  Sparkles,
  Layers,
  CheckCircle2,
  ExternalLink,
  QrCode,
  Shield,
  Clock,
} from 'lucide-react';

export const PhysicalDeviceView: React.FC = () => {
  const { setActiveView } = usePos();

  const hardwareSpecs = [
    {
      title: 'Display IPS Touch 3.5"',
      desc: 'Tela de alta definição com toque capacitivo para seleção rápida de desejos no balcão.',
      icon: Monitor,
    },
    {
      title: 'Módulo NFC (NTAG213)',
      desc: 'Aproximação instantânea com smartphones Android e iPhone para abrir a tela de interesse.',
      icon: Radio,
    },
    {
      title: 'Conexão Wi-Fi Dual Band',
      desc: 'Sincronização em tempo real com a nuvem do lojista sem necessidade de computador ligado.',
      icon: Wifi,
    },
    {
      title: 'Microcontrolador ESP32-S3',
      desc: 'Baixo consumo de energia, inicialização em menos de 1 segundo e alta durabilidade.',
      icon: Cpu,
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2 font-display">
          <Cpu className="w-6 h-6 text-indigo-600" />
          <span>Dispositivo Físico PÓS</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Um hardware compacto de balcão criado especificamente para capturar a intenção de compra no momento exato do atendimento.
        </p>
      </div>

      {/* Hero Showcase of Physical Device Concept */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text & Pitch Pitch */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-400/20">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Conexão Física & Digital (Phygital)</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight font-display">
              PÓS FÍSICO — O Ponto de Contato no Balcão
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              O dispositivo PÓS fica posicionado no caixa ou próximo aos provadores. Quando um cliente pergunta por um tamanho ou cor esgotada, o vendedor ou o próprio cliente aproxima o celular (NFC) ou escaneia o QR Code dinâmico na tela do totem.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                <span className="font-bold text-indigo-300 block mb-1">✓ Sem Fios & Compacto</span>
                Design elegante que ocupa menos de 10cm no balcão da loja.
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                <span className="font-bold text-emerald-300 block mb-1">✓ Plug & Play</span>
                Basta ligar na tomada e conectar ao Wi-Fi da loja em 30 segundos.
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => setActiveView('public_interest')}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-2"
              >
                <QrCode className="w-4 h-4" />
                <span>Simular Tela do Dispositivo</span>
              </button>

              <button
                onClick={() => setActiveView('pricing')}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all border border-white/10"
              >
                Ver Planos com Dispositivo
              </button>
            </div>
          </div>

          {/* Right Visual 2D/3D Device Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            {/* Visual Hardware Unit Render */}
            <div className="w-64 bg-slate-900 rounded-3xl p-4 border-4 border-slate-700 shadow-2xl relative">
              {/* Device Bezel & Screen */}
              <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 flex flex-col items-center text-center space-y-3 relative overflow-hidden">
                <div className="absolute top-2 w-12 h-1 bg-slate-700 rounded-full" />
                
                {/* Screen UI simulation */}
                <div className="w-full pt-2 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="font-bold text-white">PÓS Terminal</span>
                  <div className="flex items-center gap-1">
                    <Wifi className="w-3 h-3 text-emerald-400" />
                    <span>Online</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-indigo-950/80 border border-indigo-500/30 w-full">
                  <p className="text-[11px] font-extrabold text-indigo-200">
                    Procurava outro tamanho?
                  </p>
                  <p className="text-[9px] text-slate-400 mt-0.5">
                    Aproxime o celular ou aponte a câmera
                  </p>
                </div>

                {/* Simulated QR & NFC Area */}
                <div className="w-28 h-28 bg-white rounded-xl p-2 flex flex-col items-center justify-center shadow-inner relative group cursor-pointer">
                  <div className="w-24 h-24 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                    <QrCode className="w-16 h-16 text-indigo-400" />
                  </div>
                  <div className="absolute inset-0 bg-indigo-600/90 rounded-xl text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-2 text-center text-[10px] font-bold">
                    <Radio className="w-5 h-5 mb-1" />
                    <span>NFC Ativo</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] text-indigo-300 font-semibold">
                  <Radio className="w-3 h-3 animate-pulse text-indigo-400" />
                  <span>NFC + QR Code Habilitados</span>
                </div>
              </div>

              {/* Hardware Base Stand */}
              <div className="mt-3 flex items-center justify-between px-2 text-[10px] text-slate-400 font-mono">
                <span className="font-bold text-slate-300">PÓS Touch v1</span>
                <span>ESP32-S3</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hardware Architecture Specifications Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Especificações Técnicas Previstas (Hardware)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hardwareSpecs.map((spec, i) => {
            const Icon = spec.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs space-y-2 hover:border-indigo-300 transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-xs">{spec.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{spec.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
