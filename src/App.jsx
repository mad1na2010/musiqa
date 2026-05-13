import React, { useState } from 'react';

// Hooks
import { useLocalStorage } from './hooks/useLocalStorage';
import { useFinanceData } from './hooks/useFinanceData';

// UI Components
import { StatCard } from './components/StatCard';
import { Card } from './components/Card';
import TransactionForm from './components/TransactionForm';
import TransactionList from './features/TransactionList';
import Analytics from './features/Analytics';

// Icons
import { Plus, LayoutGrid, X } from 'lucide-react';

function App() {
  const [transactions, setTransactions] = useLocalStorage('finance_data', []);
  const { totalIncome, totalExpenses, balance, categoryData } = useFinanceData(transactions);
  const [showForm, setShowForm] = useState(false);

  const handleAdd = (newTransaction) => {
    setTransactions([newTransaction, ...transactions]);
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Ushbu amalni o'chirishni tasdiqlaysizmi?")) {
      setTransactions(transactions.filter(t => t.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-mesh transition-colors duration-500 pb-20">
      <div className="max-w-7xl mx-auto px-4 py-12 md:px-8">
        
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h1 className="text-5xl md:text-6xl font-[900] text-slate-900 dark:text-white tracking-tighter mb-3">
              Fin<span className="text-indigo-600">Flow.</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 font-semibold text-lg">
              Smart analytics for your personal wealth
            </p>
          </div>

          <button 
            onClick={() => setShowForm(!showForm)}
            className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all shadow-xl active:scale-95 ${
              showForm 
                ? "bg-slate-200 text-slate-800 hover:bg-slate-300" 
                : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-500/20"
            }`}
          >
            {showForm ? <X size={22}/> : <Plus size={22}/>}
            {showForm ? "Yopish" : "Add Transaction"}
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <StatCard type="balance" title="Total Balance" amount={balance} />
              <div className="grid grid-cols-2 gap-4">
                <StatCard type="income" title="Income" amount={totalIncome} />
                <StatCard type="expense" title="Expenses" amount={totalExpenses} />
              </div>
            </div>

            {showForm && (
              <Card title="New Transaction" className="border-indigo-100 bg-indigo-50/50 dark:bg-indigo-900/10 border-2">
                <TransactionForm onAdd={handleAdd} />
              </Card>
            )}
            
            <Card title="Expenses Analytics" className="min-h-[450px] flex flex-col justify-center shadow-lg border-2 border-white dark:border-slate-700">
              <div className="flex-1 w-full flex items-center justify-center">
                <Analytics data={categoryData} />
              </div>
              {categoryData.length === 0 && (
                <div className="text-center py-6">
                  <p className="text-slate-600 dark:text-slate-400 font-bold italic bg-slate-100 dark:bg-slate-800 p-3 rounded-xl inline-block">
                    No expense data yet.
                  </p>
                </div>
              )}
            </Card>
          </div>

          <div className="lg:col-span-8">
            <Card title="Recent Transactions" className="min-h-[600px] flex flex-col shadow-lg border-2 border-white dark:border-slate-700">
              <div className="flex-1">
                <TransactionList 
                  transactions={transactions} 
                  onDelete={handleDelete} 
                />
                {transactions.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full text-center py-20">
                    <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-full mb-4">
                      <LayoutGrid size={48} className="text-slate-300" />
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 font-bold text-xl">
                      Hali hech qanday amal bajarilmagan.
                    </p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;