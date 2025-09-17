'use client';
import { useState } from 'react';

type Expense = {
  id: number;
  amount: number;
  description: string;
  category: string;
  date: string;
};

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [form, setForm] = useState<Omit<Expense, 'id'>>({
    amount: 0,
    description: '',
    category: '',
    date: ''
  });
  const [budget, setBudget] = useState<number>(2000);

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = budget - totalSpent;
  const budgetUsedPercent = Math.min((totalSpent / budget) * 100, 100);

  const handleAdd = () => {
    const { amount, description, category, date } = form;
    if (!amount || !description || !category) {
      alert('Please fill all fields');
      return;
    }

    const newExpense: Expense = {
      id: Date.now(),
      amount,
      description,
      category,
      date: date || new Date().toISOString().split('T')[0]
    };

    setExpenses([...expenses, newExpense]);
    setForm({ amount: 0, description: '', category: '', date: '' });
  };

  const handleDelete = (id: number) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 font-sans text-gray-800">
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-6 sm:mb-8 text-indigo-600">💸 Expense Tracker</h1>

      {/* Budget Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-indigo-50 p-4 rounded-lg shadow-sm text-center">
          <p className="text-sm text-gray-500">Monthly Budget</p>
          <h3 className="text-xl sm:text-2xl font-semibold text-indigo-700">₹{budget}</h3>
        </div>
        <div className="bg-red-50 p-4 rounded-lg shadow-sm text-center">
          <p className="text-sm text-gray-500">Spent</p>
          <h3 className="text-xl sm:text-2xl font-semibold text-red-600">₹{totalSpent}</h3>
        </div>
        <div className={`p-4 rounded-lg shadow-sm text-center ${remaining < 0 ? 'bg-orange-100' : 'bg-green-50'}`}>
          <p className="text-sm text-gray-500">Remaining</p>
          <h3 className={`text-xl sm:text-2xl font-semibold ${remaining < 0 ? 'text-orange-600' : 'text-green-600'}`}>
            ₹{remaining}
          </h3>
        </div>
      </div>

      {/* Budget Progress Bar */}
      <div className="mb-8">
        <p className="text-sm text-gray-600 mb-1">Budget Usage</p>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-indigo-500 h-4 rounded-full transition-all duration-300"
            style={{ width: `${budgetUsedPercent}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">{budgetUsedPercent.toFixed(1)}% used</p>
      </div>

      {/* Expense Form */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mb-10">
        <input
          type="number"
          placeholder="Amount"
          value={form.amount === 0 ? '' : form.amount}
          onChange={(e) => {
            const value = e.target.value;
            setForm({ ...form, amount: value === '' ? 0 : parseFloat(value) });
          }}
          className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="">Category</option>
          <option value="Food & Dining">Food & Dining</option>
          <option value="Transportation">Transportation</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Bills & Utilities">Bills & Utilities</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Education">Education</option>
          <option value="Travel">Travel</option>
          <option value="Groceries">Groceries</option>
          <option value="Subscriptions">Subscriptions</option>
          <option value="Other">Other</option>
        </select>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={handleAdd}
          className="bg-indigo-500 text-white rounded-md px-4 py-2 hover:bg-indigo-600 transition"
        >
          Add
        </button>
      </div>

      {/* Category Summary */}
      {expenses.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-700">Spending by Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(categoryTotals)
              .sort(([, a], [, b]) => b - a)
              .map(([category, total]) => (
                <div key={category} className="bg-gray-100 p-4 rounded-lg shadow-sm">
                  <p className="text-sm text-gray-500">{category}</p>
                  <h3 className="text-lg font-semibold text-indigo-700">₹{total.toFixed(2)}</h3>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Expense List */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-700">Recent Expenses</h2>
        {expenses.length === 0 ? (
          <p className="text-gray-500 italic">No expenses yet. Start tracking!</p>
        ) : (
          <div className="space-y-3">
            {expenses.map((exp) => (
              <div
                key={exp.id}
                className="grid grid-cols-1 sm:grid-cols-5 gap-2 sm:gap-4 items-center bg-white p-3 rounded-md shadow-sm border hover:shadow-md transition"
              >
                <span className="font-medium text-indigo-700">₹{exp.amount}</span>
                <span className="truncate">{exp.description}</span>
                <span className="text-sm text-gray-600">{exp.category}</span>
                <span className="text-sm text-gray-500">{exp.date}</span>
                <button
                  onClick={() => handleDelete(exp.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
