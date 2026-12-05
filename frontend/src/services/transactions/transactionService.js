import axios from "axios";
import { BASE_URL } from "../../utils/url";
import { getUserFromStorage } from "../../utils/getUserFromStorage";

const getAuthHeaders = () => ({
  Authorization: `Bearer ${getUserFromStorage()}`,
});

//! Add
export const addTransactionAPI = async ({
  type,
  category,
  date,
  description,
  amount,
}) => {
  const response = await axios.post(
    `${BASE_URL}/transactions/create`,
    {
      category,
      date,
      description,
      amount,
      type,
    },
    {
      headers: getAuthHeaders(),
    },
  );
  //Return a promise
  return response.data;
};

//! Update Transaction
export const updateTransactionAPI = async ({
  id,
  type,
  category,
  date,
  description,
  amount,
}) => {
  const response = await axios.put(
    `${BASE_URL}/transactions/update/${id}`,
    {
      category,
      date,
      description,
      amount,
      type,
    },
    {
      headers: getAuthHeaders(),
    },
  );

  return response.data;
};

//! Delete Transaction
export const deleteTransactionAPI = async (id) => {
  const response = await axios.delete(`${BASE_URL}/transactions/delete/${id}`, {
    headers: getAuthHeaders(),
  });

  return response.data;
};

//! lists
export const listTransactionsAPI = async ({
  category,
  type,
  startDate,
  endDate,
}) => {
  const response = await axios.get(`${BASE_URL}/transactions/lists`, {
    params: { category, endDate, startDate, type },
    headers: getAuthHeaders(),
  });
  //Return a promise
  return response.data;
};
