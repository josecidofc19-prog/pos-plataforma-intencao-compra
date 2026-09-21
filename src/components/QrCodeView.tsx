import React, { useEffect, useRef, useState } from 'react';
import { usePos } from '../context/PosContext';
import QRCode from 'qrcode';
import {
  QrCode as QrCodeIcon,
  Download,
  Printer,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Smartphone,
  Store,
  Share2,
} from 'lucide-react';

export const QrCodeView: React.FC = () => {
  const { store, setActiveView } = usePos();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const printRef = useRef<HTMLDivElement>(null);

  // Generate target URL for the customer
  const publicUrl = `${window.location.origin}/#interesse`;

  useEffect(() => {
    QRCode.toDataURL(
      publicUrl,
      {
        width: 360,
        margin: 2,
        color: {
          dark: '#0F172A',
          light: '#FFFFFF',
        },
      },
      (err, url) => {
        if (!err && url) {
          setQrDataUrl(url);
        }
      }
    );
  }, [publicUrl]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = `pos-qrcode-${store.slug}.png`;
    a.click();
  };

  const handlePrintDisplay = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2 font-display">
            <QrCodeIcon className="w-6 h-6 text-indigo-600" />
            <span>Meu PÓS & QR Code de Balcão</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Seu cliente escaneia no balcão da loja. O PÓS registra a intenção de compra instantaneamente.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadQR}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors shadow-xs"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Baixar Imagem QR</span>
          </button>

          <button
            onClick={handlePrintDisplay}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 transition-colors shadow-xs"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Display de Balcão</span>
          </button>
        </div>
      </div>

      {/* Grid: Preview Display Acrylic & Instructions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Mockup of Physical Counter Display */}
        <div className="lg:col-span-7 flex justify-center">
          <div
            ref={printRef}
            className="w-full max-w-md bg-white rounded-3xl p-8 border-2 border-slate-200 shadow-2xl relative overflow-hidden flex flex-col items-center text-center space-y-5 print:border-none print:shadow-none"
          >
            {/* Store Top Badge */}
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold">
              <Store className="w-4 h-4 text-indigo-600" />
              <span>{store.name}</span>
            </div>

            {/* Title Call to Action */}
            <div className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-widest text-indigo-600">
                Não encontrou seu tamanho ou cor?
              </span>
              <h2 className="text-2xl font-black text-slate-900 leading-tight font-display">
                Nós avisamos você quando chegar!
              </h2>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Escaneie o QR Code abaixo com a câmera do seu celular e garanta prioridade na próxima reposição.
              </p>
            </div>

            {/* QR Code Container */}
            <div className="p-4 bg-slate-50 rounded-2xl border-2 border-indigo-100 shadow-inner flex flex-col items-center">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="QR Code PÓS"
                  className="w-56 h-56 rounded-xl object-contain shadow-xs bg-white p-2"
                />
              ) : (
                <div className="w-56 h-56 rounded-xl bg-slate-200 animate-pulse flex items-center justify-center text-xs text-slate-400">
                  Gerando QR Code...
                </div>
              )}

              <div className="mt-3 flex items-center gap-1.5 text-slate-500 text-[11px] font-semibold">
                <Smartphone className="w-3.5 h-3.5 text-indigo-600" />
                <span>Aponte a câmera do celular</span>
              </div>
            </div>

            {/* Footer Brand */}
            <div className="pt-2 border-t border-slate-100 w-full flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-1.5 font-black text-slate-800 text-sm">
                <div className="w-6 h-6 rounded-md bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                  PÓS
                </div>
                <span>PÓS</span>
              </div>
              <span className="text-[10px] text-slate-400">
                Intenção de Compra no Varejo
              </span>
            </div>
          </div>
        </div>

        {/* Right: How to Use & Link Tools */}
        <div className="lg:col-span-5 space-y-4">
          {/* Link Sharing Card */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Share2 className="w-4 h-4 text-indigo-600" />
              <span>Link Direto da Página Pública</span>
            </h3>
            <p className="text-xs text-slate-500">
              Você também pode enviar este link no direct do Instagram ou na bio da loja:
            </p>

            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={publicUrl}
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 font-mono truncate"
              />
              <button
                onClick={handleCopyLink}
                className="p-2 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 transition-colors"
                title="Copiar Link"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <button
              onClick={() => setActiveView('public_interest')}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Testar Tela do Cliente no Navegador</span>
            </button>
          </div>

          {/* Tips Card for Store Counter */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Como posicionar no balcão:</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">1</span>
                <span><strong>No caixa e no provador:</strong> Lugares onde o cliente acabou de experimentar e não encontrou a cor/tamanho ideal.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">2</span>
                <span><strong>Display Acrílico:</strong> Imprima em papel fotográfico e coloque em suporte acrílico A5 ou A6.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">3</span>
                <span><strong>Dispositivo Físico PÓS:</strong> Veja a seção do hardware inteligente de balcão com tela interativa.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
