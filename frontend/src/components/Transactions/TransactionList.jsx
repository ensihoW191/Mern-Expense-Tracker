import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FaTrash, FaEdit, FaSave, FaTimes } from "react-icons/fa";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

import {
  listTransactionsAPI,
  updateTransactionAPI,
  deleteTransactionAPI,
} from "../../services/transactions/transactionService";

import { listCategoriesAPI } from "../../services/category/categoryService";

const TransactionList = () => {
  const queryClient = useQueryClient();

  //! Filtering state
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    type: "",
    category: "",
  });

  //! Editing state
  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    type: "",
    amount: "",
    category: "",
    date: "",
    description: "",
  });

  //! Handle Filter Change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  //! Handle Edit Form Change
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  //! Format date for date input
  const formatDate = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = new Date();

  const maxDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1,
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  //! Fetch Categories
  const { data: categoriesData } = useQuery({
    queryFn: listCategoriesAPI,
    queryKey: ["list-categories"],
  });

  //! Fetch Transactions
  const {
    data: transactions,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryFn: () => listTransactionsAPI(filters),
    queryKey: ["list-transactions", filters],
  });

  //! Update Transaction Mutation
  const updateMutation = useMutation({
    mutationFn: updateTransactionAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["list-transactions"],
      });
      setEditingId(null);
    },
  });

  //! Delete Transaction Mutation
  const deleteMutation = useMutation({
    mutationFn: deleteTransactionAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["list-transactions"],
      });
    },
  });

  //! Start Editing
  const handleUpdateTransaction = (transaction) => {
    setEditingId(transaction._id);

    setEditForm({
      type: transaction.type,
      amount: transaction.amount,
      category: transaction.category,
      date: formatDate(transaction.date),
      description: transaction.description || "",
    });
  };

  //! Save Updated Transaction
  const handleSave = (id) => {
    if (
      !editForm.type ||
      !editForm.category ||
      !editForm.date ||
      !editForm.amount ||
      Number(editForm.amount) <= 0
    ) {
      alert("Please fill in all required fields with a valid amount.");
      return;
    }

    updateMutation.mutate({
      id,
      ...editForm,
      amount: Number(editForm.amount),
    });
  };

  //! Delete Transaction
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="my-4 p-4 shadow-lg rounded-lg bg-white">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Start Date */}
        <input
          type="date"
          name="startDate"
          value={filters.startDate}
          onChange={handleFilterChange}
          max={maxDate}
          className="p-2 rounded-lg border border-gray-300"
        />

        {/* End Date */}
        <input
          type="date"
          name="endDate"
          value={filters.endDate}
          onChange={handleFilterChange}
          max={maxDate}
          className="p-2 rounded-lg border border-gray-300"
        />

        {/* Type */}
        <div className="relative">
          <select
            name="type"
            value={filters.type}
            onChange={handleFilterChange}
            className="w-full p-2 rounded-lg border border-gray-300 appearance-none"
          >
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <ChevronDownIcon className="w-5 h-5 absolute right-2 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>

        {/* Category */}
        <div className="relative">
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="w-full p-2 rounded-lg border border-gray-300 appearance-none"
          >
            <option value="">All Categories</option>
            <option value="Uncategorized">Uncategorized</option>

            {categoriesData?.map((category) => (
              <option key={category._id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>

          <ChevronDownIcon className="w-5 h-5 absolute right-2 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>
      </div>

      {/* Transaction List */}
      <div className="mt-6 bg-gray-50 p-4 rounded-lg shadow-inner">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">
          Filtered Transactions
        </h3>

        {isLoading && <p>Loading transactions...</p>}

        {isError && (
          <p className="text-red-500">
            {error?.response?.data?.message || "Failed to load transactions"}
          </p>
        )}

        {updateMutation.isError && (
          <p className="text-red-500 mb-3">
            {updateMutation.error?.response?.data?.message ||
              "Failed to update transaction"}
          </p>
        )}

        {deleteMutation.isError && (
          <p className="text-red-500 mb-3">
            {deleteMutation.error?.response?.data?.message ||
              "Failed to delete transaction"}
          </p>
        )}

        {!isLoading && !isError && transactions?.length === 0 && (
          <p className="text-gray-500">No transactions found.</p>
        )}

        <ul className="space-y-3">
          {transactions?.map((transaction) => (
            <li
              key={transaction._id}
              className="bg-white p-4 rounded-md shadow border border-gray-200"
            >
              {editingId === transaction._id ? (
                /* Edit Form */
                <div className="space-y-3">
                  <select
                    name="type"
                    value={editForm.type}
                    onChange={handleEditChange}
                    className="w-full p-2 border rounded"
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>

                  <input
                    type="number"
                    name="amount"
                    value={editForm.amount}
                    onChange={handleEditChange}
                    placeholder="Enter amount"
                    min="0.01"
                    step="0.01"
                    className="w-full p-2 border rounded"
                  />

                  <input
                    type="date"
                    name="date"
                    value={editForm.date}
                    onChange={handleEditChange}
                    max={maxDate}
                    className="w-full p-2 border rounded"
                  />

                  <select
                    name="category"
                    value={editForm.category}
                    onChange={handleEditChange}
                    className="w-full p-2 border rounded"
                  >
                    <option value="Uncategorized">Uncategorized</option>

                    {categoriesData?.map((category) => (
                      <option key={category._id} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>

                  <textarea
                    name="description"
                    value={editForm.description}
                    onChange={handleEditChange}
                    placeholder="Description"
                    className="w-full p-2 border rounded"
                  />

                  <div className="flex gap-4">
                    <button
                      onClick={() => handleSave(transaction._id)}
                      disabled={updateMutation.isPending}
                      className="flex items-center gap-2 bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded disabled:opacity-50"
                    >
                      <FaSave />
                      {updateMutation.isPending ? "Saving..." : "Save"}
                    </button>

                    <button
                      onClick={() => setEditingId(null)}
                      className="flex items-center gap-2 bg-gray-500 hover:bg-gray-700 text-white px-4 py-2 rounded"
                    >
                      <FaTimes />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                /* Normal Transaction Display */
                <div className="flex justify-between items-center gap-4">
                  <div>
                    <span className="font-medium text-gray-600">
                      {new Date(transaction.date).toLocaleDateString("en-GB")}
                    </span>

                    <span
                      className={`ml-2 px-2 inline-flex text-xs font-semibold rounded-full ${
                        transaction.type === "income"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {transaction.type.charAt(0).toUpperCase() +
                        transaction.type.slice(1)}
                    </span>

                    <span className="ml-2 text-gray-800">
                      {transaction.category} - $
                      {Number(transaction.amount).toLocaleString()}
                    </span>

                    <span className="text-sm text-gray-600 italic ml-2">
                      {transaction.description}
                    </span>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleUpdateTransaction(transaction)}
                      className="text-blue-500 hover:text-blue-700"
                      title="Edit transaction"
                    >
                      <FaEdit />
                    </button>

                    <button
                      onClick={() => handleDelete(transaction._id)}
                      disabled={deleteMutation.isPending}
                      className="text-red-500 hover:text-red-700"
                      title="Delete transaction"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TransactionList;
