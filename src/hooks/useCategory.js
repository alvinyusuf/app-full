import { useState } from "react";
import useAuth from "./useAuth";

export default function useCategory() {
  const { fetchWithAuth } = useAuth();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const createCategory = async (payload) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth('/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.success) {
        setError(response.message || 'Failed to create category');
        throw new Error(response.message || 'Failed to create category');
      }

      setCategories((prev) => [...prev, response.data]);
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to create category');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getCategories = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth('/api/categories');
      setCategories(response.data);
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to fetch categories');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getCategoryById = async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth(`/api/categories/${id}`);
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to fetch category');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateCategory = async (id, payload) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth(`/api/categories/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.success) {
        setError(response.message || 'Failed to update category');
        throw new Error(response.message || 'Failed to update category');
      }

      setCategories((prev) =>
        prev.map((category) =>
          category.id_kategori === id ? response.data : category
        )
      );
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to update category');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth(`/api/categories/${id}`, {
        method: 'DELETE',
      });

      if (!response.success) {
        setError(response.message || 'Failed to delete category');
        throw new Error(response.message || 'Failed to delete category');
      }

      setCategories((prev) => prev.filter((category) => category.id_kategori !== id));
    } catch (error) {
      setError(error.message || 'Failed to delete category');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { createCategory, getCategories, getCategoryById, updateCategory, deleteCategory };
}