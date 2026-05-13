import React, { useState } from 'react';

const CATEGORIES = {
  income: ['Oylik', 'Bonus', 'Sovga', 'Boshqa'],
  expense: ['Ovqat', 'Transport', 'Ijara', 'Oyin-kulgi', 'Sogliq', 'Boshqa']
};

const TransactionForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'expense', // default holatda xarajat
    category: 'Ovqat'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Ma'lumotlarni tekshirish
    if (!formData.title || !formData.amount) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    // Yangi obyekt yaratish
    const newTransaction = {
      ...formData,
      id: Date.now(), // Takrorlanmas ID
      amount: parseFloat(formData.amount), // Raqamga o'tkazish
      date: new Date().toISOString()
    };

    onAdd(newTransaction); // App.jsx dagi handleAdd funksiyasini chaqirish

    // Formani tozalash
    setFormData({ title: '', amount: '', type: 'expense', category: 'Ovqat' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Nomi</label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          className="w-full p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          placeholder="Masalan: Bozorlik"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Summa</label>
          <input
            type="number"
            required
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
            className="w-full p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            placeholder="0.00"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Turi</label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value, category: CATEGORIES[e.target.value][0]})}
            className="w-full p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          >
            <option value="expense">Xarajat (-)</option>
            <option value="income">Kirim (+)</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-[0.98]"
      >
        Qo'shish
      </button>
    </form>
  );
};

export default TransactionForm;