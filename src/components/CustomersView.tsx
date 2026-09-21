import React, { useState } from 'react';
import { usePos } from '../context/PosContext';
import {
  Users,
  Search,
  Phone,
  Mail,
  ShoppingBag,
  HeartHandshake,
  UserCheck,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

export const CustomersView: React.FC = () => {
  const { customers, intentions, setSelectedCustomerIdForDetail } = usePos();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = customers.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      (c.email && c.email.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2 font-display">
            <Users className="w-6 h-6 text-indigo-600" />
            <span>Clientes & CRM de Intenção</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Base de clientes com visão cruzada entre histórico de compras e desejos pendentes.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por nome, telefone ou e-mail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Customers List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCustomers.map((customer) => {
          const customerIntentions = intentions.filter(
            (i) => i.customerId === customer.id || i.customerPhone === customer.phone
          );
          const convertedCount = customerIntentions.filter((i) => i.status === 'convertida').length;
          const activeIntentionsCount = customerIntentions.filter(
            (i) => i.status === 'aguardando_produto' || i.status === 'produto_disponivel' || i.status === 'cliente_avisado'
          ).length;

          return (
            <div
              key={customer.id}
              onClick={() => setSelectedCustomerIdForDetail(customer.id)}
              className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Top Info */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-700 font-extrabold flex items-center justify-center text-sm border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      {customer.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors">
                        {customer.name}
                      </h3>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Phone className="w-3 h-3 opacity-60" />
                        <span>{customer.phone}</span>
                      </div>
                    </div>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 transition-colors" />
                </div>

                {/* Metrics Pill Grid */}
                <div className="grid grid-cols-2 gap-2 my-3 text-xs">
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Compras</span>
                    <span className="font-extrabold text-slate-900">
                      {customer.purchaseHistory.length} faturadas
                    </span>
                  </div>

                  <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-100">
                    <span className="text-[10px] text-indigo-700 uppercase font-bold block">Desejos PÓS</span>
                    <span className="font-extrabold text-indigo-950">
                      {activeIntentionsCount} ativas ({customerIntentions.length} total)
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Consent and Tag */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1 text-emerald-600 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>LGPD Aceito</span>
                </span>
                <span className="text-indigo-600 font-bold group-hover:underline">
                  Ver detalhes →
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
