import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

const divisions = ["office", "personal"];
const categories = ["fuel", "movie", "food", "loan", "medical", "other"];

function App() {
  const [transactions, setTransactions] = useState([]);

  const [form, setForm] = useState({
    type: "income",
    division: "office",
    category: "fuel",
    amount: "",
    description: "",
    date: "",
  });

  const [filter, setFilter] = useState({
    division: "",
    category: "",
    start: "",
    end: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchTransactions();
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFilterChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API_URL}/transaction/${editId}`, form);
    } else {
      await axios.post(`${API_URL}/transaction`, form);
    }

    setShowModal(false);
    setEditId(null);
    setForm({
      type: "income",
      division: "office",
      category: "fuel",
      amount: "",
      description: "",
      date: "",
    });

    fetchTransactions();
  };

  const handleEdit = (tx) => {
    setForm({
      type: tx.type,
      division: tx.division,
      category: tx.category,
      amount: tx.amount,
      description: tx.description,
      date: tx.date ? tx.date.substring(0, 10) : "",
    });

    setEditId(tx._id);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">
        <h1 className="text-2xl font-bold mb-4">Money Manager</h1>

        {/* Filters */}
        <div className="flex gap-2 mb-4">
          <select
            name="division"
            value={filter.division}
            onChange={handleFilterChange}
            className="border p-1"
          >
            <option value="">All Divisions</option>
            {divisions.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            name="category"
            value={filter.category}
            onChange={handleFilterChange}
            className="border p-1"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <input
            type="date"
            name="start"
            value={filter.start}
            onChange={handleFilterChange}
            className="border p-1"
          />
          <input
            type="date"
            name="end"
            value={filter.end}
            onChange={handleFilterChange}
            className="border p-1"
          />

          <button
            onClick={fetchTransactions}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Filter
          </button>
        </div>

        {/* Add Button */}
        <button
          onClick={() => {
            setShowModal(true);
            setEditId(null);
          }}
          className="bg-green-500 text-white px-4 py-2 rounded mb-4"
        >
          Add Transaction
        </button>

        {/* Table */}
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th>Date</th>
              <th>Type</th>
              <th>Division</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Edit</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((tx) => (
              <tr key={tx._id} className="border-t text-center">
                <td>{tx.date ? tx.date.substring(0, 10) : ""}</td>
                <td>{tx.type}</td>
                <td>{tx.division}</td>
                <td>{tx.category}</td>
                <td>{tx.description}</td>
                <td>{tx.amount}</td>
                <td>
                  <button
                    onClick={() => handleEdit(tx)}
                    className="text-blue-500"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded shadow w-96"
          >
            <h2 className="text-xl font-bold mb-2">
              {editId ? "Edit" : "Add"} Transaction
            </h2>

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="border p-1 w-full mb-2"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <select
              name="division"
              value={form.division}
              onChange={handleChange}
              className="border p-1 w-full mb-2"
            >
              {divisions.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="border p-1 w-full mb-2"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <input
              name="amount"
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={handleChange}
              className="border p-1 w-full mb-2"
              required
            />

            <input
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              className="border p-1 w-full mb-2"
            />

            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className="border p-1 w-full mb-4"
              required
            />

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;