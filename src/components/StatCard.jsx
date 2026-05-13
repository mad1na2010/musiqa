import React from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

// MUHIM: Mana shu 'icons' obyekti funksiyadan tashqarida turishi kerak
const icons = { 
  balance: Wallet, 
  income: TrendingUp, 
  expense: TrendingDown 
};

export const StatCard = ({ type, title, amount }) => {
  // Bu yerda biz icons obyektidan kerakli ikonkani tanlab olamiz
  const Icon = icons[type] || Wallet;
  
  // Ranglar xaritasi - matnlar ko'rinishi uchun to'qroq ranglar tanlandi
  const colorMap = {
    balance: 'bg-indigo-600 shadow-indigo-200',
    income: 'bg-emerald-600 shadow-emerald-200',
    expense: 'bg-rose-600 shadow-rose-200'
  };

  // Pul birligini formatlash (USD)
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-[1.5rem] flex items-center gap-4 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all">
      <div className={`p-3 rounded-xl text-white ${colorMap[type] || 'bg-slate-500'}`}>
        <Icon size={24} strokeWidth={2.5} />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
          {title}
        </p>
        <h3 className="text-xl font-black text-slate-900 dark:text-white leading-none">
          {formattedAmount}
        </h3>
      </div>
    </div>
  );
};