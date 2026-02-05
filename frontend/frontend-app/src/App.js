import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const divisions = ['office', 'personal'];
const categories = ['fuel', 'movie', 'food', 'loan', 'medical', 'other'];

function App() {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({
    type: 'income',
    division: 'office',
    category: 'fuel',
    amount: '',
    description: '',
    date: '',
  });
  const [filter, setFilter] = useState({ division: '', category: '', start: '', end: '' });
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
  fetchTransactions();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);
  const fetchTransactions = async () => {
    const params = {};
    if (filter.division) params.division = filter.division;
    if (filter.category) params.category = filter.category;
    if (filter.start && filter.end) {
      params.start = filter.start;
      params.end = filter.end;
    }
    const res = await axios.get(`${API_URL}/transactions`, { params });
    setTransactions(res.data);
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFilterChange = e => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (editId) {
      await axios.put(`${API_URL}/transaction/${editId}`, form);
    } else {
      await axios.post(`${API_URL}/transaction`, form);
    }
    setShowModal(false);
    setForm({ type: 'income', division: 'office', category: 'fuel', amount: '', description: '', date: '' });
    setEditId(null);
    fetchTransactions();
  };

  const handleEdit = tx => {
    setForm({
      type: tx.type,
      division: tx.division,
      category: tx.category,
      amount: tx.amount,
      description: tx.description,
      date: tx.date ? tx.date.substring(0, 10) : '',
    });
    setEditId(tx._id);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-bold text-black mb-2">💰 Money Manager</h1>
          <p className="text-gray-600">Track your income, expenses and transfers efficiently</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Filter Section */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
            <h2 className="text-white text-lg font-semibold mb-4">Filter Transactions</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <select name="division" value={filter.division} onChange={handleFilterChange} className="bg-white text-gray-800 p-3 rounded-lg border-2 border-transparent focus:border-yellow-400 focus:outline-none transition">
                <option value="">All Divisions</option>
                {divisions.map(d => <option key={d} value={d} className="capitalize">{d}</option>)}
              </select>
              <select name="category" value={filter.category} onChange={handleFilterChange} className="bg-white text-gray-800 p-3 rounded-lg border-2 border-transparent focus:border-yellow-400 focus:outline-none transition">
                <option value="">All Categories</option>
                {categories.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
              <input type="date" name="start" value={filter.start} onChange={handleFilterChange} className="bg-white text-gray-800 p-3 rounded-lg border-2 border-transparent focus:border-yellow-400 focus:outline-none transition" placeholder="Start Date" />
              <input type="date" name="end" value={filter.end} onChange={handleFilterChange} className="bg-white text-gray-800 p-3 rounded-lg border-2 border-transparent focus:border-yellow-400 focus:outline-none transition" placeholder="End Date" />
              <button onClick={fetchTransactions} className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-6 py-3 rounded-lg transition transform hover:scale-105 shadow-md">
                🔍 Filter
              </button>
            </div>
          </div>

          {/* Add Transaction Button */}
          <div className="p-6 bg-gray-50 border-b border-gray-200">
            <button 
              onClick={() => { setShowModal(true); setEditId(null); }} 
              className="bg-gray-900 hover:bg-gray-800 text-white font-bold px-6 py-3 rounded-lg shadow-lg transform hover:scale-105 transition"
            >
              ➕ Add New Transaction
            </button>
          </div>

          {/* Transactions Table */}
          <div className="overflow-x-auto">
            {transactions.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <p className="text-xl">📭 No transactions found. Start by adding one!</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-100 to-purple-100 border-b-2 border-blue-300">
                    <th className="text-left p-4 font-semibold text-gray-700">📅 Date</th>
                    <th className="text-left p-4 font-semibold text-gray-700">📊 Type</th>
                    <th className="text-left p-4 font-semibold text-gray-700">🏢 Division</th>
                    <th className="text-left p-4 font-semibold text-gray-700">🏷️ Category</th>
                    <th className="text-left p-4 font-semibold text-gray-700">📝 Description</th>
                    <th className="text-right p-4 font-semibold text-gray-700">💵 Amount</th>
                    <th className="text-center p-4 font-semibold text-gray-700">⚙️ Action</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx, idx) => (
                    <tr key={tx.id || idx} className="border-b hover:bg-blue-50 transition">
                      <td className="p-4 text-gray-700">{tx.date ? tx.date.substring(0, 10) : 'N/A'}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${tx.type === 'income' ? 'bg-green-100 text-green-800' : tx.type === 'expense' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                          {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                        </span>
                      </td>
                      <td className="p-4 text-gray-700 capitalize">{tx.division}</td>
                      <td className="p-4 text-gray-700 capitalize">{tx.category}</td>
                      <td className="p-4 text-gray-700">{tx.description}</td>
                      <td className={`p-4 text-right font-bold text-lg ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                        {tx.type === 'income' ? '+' : '-'}₹{parseFloat(tx.amount).toFixed(2)}
                      </td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => handleEdit(tx)} 
                          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition transform hover:scale-105"
                        >
                          ✏️ Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-2xl w-96 border-2 border-blue-200">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {editId ? '✏️ Edit' : '➕ Add'} Transaction
            </h2>
            
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Transaction Type</label>
              <select name="type" value={form.type} onChange={handleChange} className="border-2 border-gray-300 focus:border-blue-500 focus:outline-none p-3 w-full rounded-lg transition">
                <option value="income">📈 Income</option>
                <option value="expense">📉 Expense</option>
                <option value="transfer">🔄 Transfer</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Division</label>
              <select name="division" value={form.division} onChange={handleChange} className="border-2 border-gray-300 focus:border-blue-500 focus:outline-none p-3 w-full rounded-lg transition capitalize">
                {divisions.map(d => <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>)}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Category</label>
              <select name="category" value={form.category} onChange={handleChange} className="border-2 border-gray-300 focus:border-blue-500 focus:outline-none p-3 w-full rounded-lg transition capitalize">
                {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Amount (₹)</label>
              <input name="amount" type="number" step="0.01" placeholder="0.00" value={form.amount} onChange={handleChange} className="border-2 border-gray-300 focus:border-blue-500 focus:outline-none p-3 w-full rounded-lg transition" required />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Description</label>
              <input name="description" placeholder="Enter description..." value={form.description} onChange={handleChange} className="border-2 border-gray-300 focus:border-blue-500 focus:outline-none p-3 w-full rounded-lg transition" />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">Date</label>
              <input name="date" type="date" value={form.date} onChange={handleChange} className="border-2 border-gray-300 focus:border-blue-500 focus:outline-none p-3 w-full rounded-lg transition" required />
            </div>

            <div className="flex gap-3">
              <button 
                type="submit" 
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold px-4 py-3 rounded-lg transition transform hover:scale-105 shadow-lg"
              >
                💾 Save
              </button>
              <button 
                type="button" 
                onClick={() => setShowModal(false)} 
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold px-4 py-3 rounded-lg transition"
              >
                ❌ Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
