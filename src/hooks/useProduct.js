import { useState } from "react";
import useAuth from "./useAuth";

export default function useProduct() {
  const { fetchWithAuth } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createProduct = async (payload) => {
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      Object.entries(payload).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });

      const response = await fetch('/api/products', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!data.success) {
        setError(data.message || 'Failed to create product');
        throw new Error(data.message || 'Failed to create product');
      }

      setProducts((prev) => [...prev, data.data]);
      return data.data;
    } catch (error) {
      setError(error.message || 'Failed to create product');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth('/api/products');
      setProducts(response.data);
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to fetch products');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getProductById = async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth(`/api/products/${id}`);
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to fetch product');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (id, payload) => {
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      Object.entries(payload).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });

      const response = await fetch(`/api/products/${id}`, {
        method: 'PATCH',
        body: formData,
      });

      const data = await response.json();

      if (!data.success) {
        setError(data.message || 'Failed to update product');
        throw new Error(data.message || 'Failed to update product');
      }

      setProducts((prev) =>
        prev.map((product) =>
          product.id_product === id ? data.data : product
        )
      );
      return data.data;
    } catch (error) {
      setError(error.message || 'Failed to update product');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth(`/api/products/${id}`, {
        method: 'DELETE',
      });

      if (!response.success) {
        setError(response.message || 'Failed to delete product');
        throw new Error(response.message || 'Failed to delete product');
      }

      setProducts((prev) => prev.filter((product) => product.id_product !== id));
    } catch (error) {
      setError(error.message || 'Failed to delete product');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { createProduct, getProducts, getProductById, updateProduct, deleteProduct };
}