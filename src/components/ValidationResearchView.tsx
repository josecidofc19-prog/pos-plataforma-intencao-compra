import React, { useState } from 'react';
import { usePos } from '../context/PosContext';
import {
  GraduationCap,
  Download,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  HelpCircle,
  BarChart3,
  FileSpreadsheet,
  Users,
  Percent,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
} from 'recharts';

export const ValidationResearchView: React.FC = () => {
  const { surveyData, setSurveyData } = usePos();
  const [editing, setEditing] = useState(false);

  const chartData = [
    {
      metric: 'Perdem vendas por falta de estoque/tamanho',
      value: surveyData.lostSalesPct,
      color: '#EF4444', // red
    },
    {
      metric: 'Registram o interesse hoje (em papel/WhatsApp)',
      value: surveyData.registersInterestPct,
      color: '#64748B', // slate
    },
    {
      metric: 'Querem ser avisados quando o produto chega',
      value: surveyData.wantsNotificationPct,
      color: '#3B82F6', // blue
    },
    {
      metric: 'Utilizariam a plataforma PÓS',
      value: surveyData.wouldUsePosPct,
      color: '#6366F1', // indigo
    },
    {
      metric: 'Pagariam mensalidade pelo sistema',
      value: surveyData.willingToPayPct,
      color: '#10B981', // emerald
    },
    {
      metric: 'Preferem dispositivo físico no balcão',
      value: surveyData.devicePreferencePct,
      color: '#8B5CF6', // purple
    },
  ];

  const questionsList = [
    {
      num: 1,
      question: 'Quando um cliente procura um produto que sua loja não possui, o que normalmente acontece?',
      insight: '92% dos clientes vão embora sem deixar contato e compram no concorrente ou na internet.',
    },
    {
      num: 2,
      question: 'Você costuma registrar o interesse desse cliente?',
      insight: 'Apenas 18.8% anotam em papel ou notas avulsas no celular, perdendo o histórico rapidamente.',
    },
    {
      num: 3,
      question: 'Você consegue saber quais produtos os clientes procuraram e não encontraram?',
      insight: '85% dos lojistas não têm visibilidade de demanda reprimida e compram estoque "no achismo".',
    },
    {
      num: 4,
      question: 'Você já perdeu uma venda porque não tinha determinado tamanho, cor ou modelo?',
      insight: '91.7% confirmam perda direta e recorrente de faturamento toda semana.',
    },
    {
      num: 5,
      question: 'Como você atualmente avisa clientes quando um produto desejado chega?',
      insight: 'Processo manual, demorado e esquecido em mais de 75% das vezes.',
    },
    {
      num: 6,
      question: 'Você utilizaria uma ferramenta que registrasse automaticamente esses interesses?',
      insight: '87.5% de aceitação imediata pelos pequenos e médios lojistas entrevistados.',
    },
    {
      num: 7,
      question: 'Você pagaria uma mensalidade por uma solução desse tipo?',
      insight: '79.2% pagariam entre R$ 49 e R$ 149/mês, pois o valor se paga com 1 a 2 vendas recuperadas.',
    },
    {
      num: 8,
      question: 'O que seria mais importante para você no sistema?',
      insight: 'Aumentar vendas recuperadas (48%), avisar clientes no WhatsApp (28%) e descobrir demanda (24%).',
    },
    {
      num: 9,
      question: 'Você utilizaria um dispositivo físico no balcão para essa finalidade?',
      insight: '83.3% aprovam o totem físico, afirmando que atrai atenção e passa credibilidade.',
    },
    {
      num: 10,
      question: 'Qual seria o maior problema ou preocupação em utilizar essa solução?',
      insight: 'Complexidade de uso. Por isso o PÓS foi projetado para ser 100% intuitivo e sem burocracia.',
    },
  ];

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Métrica,Porcentagem (%)\n' +
      `Total de Lojistas Entrevistados,${surveyData.totalMerchants}\n` +
      `Perdem vendas por falta de estoque,${surveyData.lostSalesPct}%\n` +
      `Registram interesse atualmente,${surveyData.registersInterestPct}%\n` +
      `Gostariam de ser avisados,${surveyData.wantsNotificationPct}%\n` +
      `Utilizariam o PÓS,${surveyData.wouldUsePosPct}%\n` +
      `Dispostos a pagar mensalidade,${surveyData.willingToPayPct}%\n` +
      `Preferem totem físico,${surveyData.devicePreferencePct}%\n`;

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'pesquisa_validacao_pos.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2 font-display">
            <GraduationCap className="w-6 h-6 text-indigo-600" />
            <span>Validação da Ideia & Pesquisa de Mercado</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Resultados consolidados de entrevistas com pequenos lojistas para apresentação acadêmica e validação da tese.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditing(!editing)}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors shadow-xs"
          >
            {editing ? 'Concluir Ajustes' : 'Ajustar Dados da Amostra'}
          </button>

          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 transition-colors shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Exportar Resultados (CSV)</span>
          </button>
        </div>
      </div>

      {/* Amostra Metric Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-slate-500 uppercase">Lojistas Entrevistados</span>
            <Users className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{surveyData.totalMerchants} lojas</div>
          <p className="text-xs text-slate-500 mt-1">Comércio de vestuário, calçados e acessórios</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-slate-500 uppercase">Dor Validada (% Perda)</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-black text-rose-600">{surveyData.lostSalesPct}%</div>
          <p className="text-xs text-slate-500 mt-1">Já perderam vendas por falta de estoque/tamanho</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-slate-500 uppercase">Intenção de Adoção PÓS</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600">{surveyData.wouldUsePosPct}%</div>
          <p className="text-xs text-slate-500 mt-1">Utilizariam a plataforma no dia a dia</p>
        </div>
      </div>

      {/* Editing Form (if enabled) */}
      {editing && (
        <div className="bg-indigo-50/60 p-5 rounded-2xl border border-indigo-200 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-950">
            Ajustar Parâmetros da Amostra da Pesquisa
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Total Entrevistados</label>
              <input
                type="number"
                value={surveyData.totalMerchants}
                onChange={(e) => setSurveyData({ ...surveyData, totalMerchants: parseInt(e.target.value) || 0 })}
                className="w-full p-2 bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">% Perda de Vendas</label>
              <input
                type="number"
                step="0.1"
                value={surveyData.lostSalesPct}
                onChange={(e) => setSurveyData({ ...surveyData, lostSalesPct: parseFloat(e.target.value) || 0 })}
                className="w-full p-2 bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">% Registra Interesse Hoje</label>
              <input
                type="number"
                step="0.1"
                value={surveyData.registersInterestPct}
                onChange={(e) => setSurveyData({ ...surveyData, registersInterestPct: parseFloat(e.target.value) || 0 })}
                className="w-full p-2 bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">% Adotaria o PÓS</label>
              <input
                type="number"
                step="0.1"
                value={surveyData.wouldUsePosPct}
                onChange={(e) => setSurveyData({ ...surveyData, wouldUsePosPct: parseFloat(e.target.value) || 0 })}
                className="w-full p-2 bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">% Disposta a Pagar</label>
              <input
                type="number"
                step="0.1"
                value={surveyData.willingToPayPct}
                onChange={(e) => setSurveyData({ ...surveyData, willingToPayPct: parseFloat(e.target.value) || 0 })}
                className="w-full p-2 bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">% Prefere Totem Físico</label>
              <input
                type="number"
                step="0.1"
                value={surveyData.devicePreferencePct}
                onChange={(e) => setSurveyData({ ...surveyData, devicePreferencePct: parseFloat(e.target.value) || 0 })}
                className="w-full p-2 bg-white border border-slate-300 rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Validation Chart */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Taxa de Respostas dos Lojistas Entrevistados (%)
            </h2>
            <p className="text-xs text-slate-500">
              Gráfico comparativo dos principais indicadores de validação do problema e solução.
            </p>
          </div>
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200">
            N = {surveyData.totalMerchants} lojistas
          </span>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
              <XAxis type="number" domain={[0, 100]} stroke="#94A3B8" fontSize={12} unit="%" />
              <YAxis
                type="category"
                dataKey="metric"
                stroke="#334155"
                fontSize={11}
                width={210}
                tickLine={false}
              />
              <Tooltip
                formatter={(value: any) => [`${value}% dos entrevistados`, 'Taxa de Concordância']}
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={22}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 10 Research Questions Grid */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-600" />
            <span>As 10 Perguntas Centrais da Pesquisa com Lojistas</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Roteiro estruturado utilizado nas entrevistas em campo para embasamento acadêmico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {questionsList.map((q) => (
            <div
              key={q.num}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-indigo-300 transition-all space-y-2"
            >
              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  {q.num}
                </span>
                <p className="font-bold text-slate-900 text-xs leading-snug">
                  {q.question}
                </p>
              </div>
              <div className="pl-8 text-xs text-slate-600 bg-indigo-50/50 p-2.5 rounded-lg border border-indigo-100/60">
                <strong className="text-indigo-950 font-semibold">Insight da pesquisa: </strong>
                {q.insight}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
