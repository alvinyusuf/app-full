import { useState } from "react";
import useAuth from "./useAuth";

export default function useStock() {
  const { fetchWithAuth } = useAuth();
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const createStock = async (payload) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth('/api/stocks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.success) {
        setError(response.message || 'Failed to create stock');
        throw new Error(response.message || 'Failed to create stock');
      }

      setStocks((prev) => [...prev, response.data]);
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to create stock');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getStocks = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth('/api/stocks');
      setStocks(response.data);
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to fetch stocks');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getStockById = async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth(`/api/stocks/${id}`);
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to fetch stock');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateStock = async (id, payload) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth(`/api/stocks/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.success) {
        setError(response.message || 'Failed to update stock');
        throw new Error(response.message || 'Failed to update stock');
      }

      setStocks((prev) =>
        prev.map((stock) =>
          stock.id_stock === id ? response.data : stock
        )
      );
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to update stock');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteStock = async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth(`/api/stocks/${id}`, {
        method: 'DELETE',
      });

      if (!response.success) {
        setError(response.message || 'Failed to delete stock');
        throw new Error(response.message || 'Failed to delete stock');
      }

      setStocks((prev) => prev.filter((stock) => stock.id_stock !== id));
    } catch (error) {
      setError(error.message || 'Failed to delete stock');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { createStock, getStocks, getStockById, updateStock, deleteStock };
}