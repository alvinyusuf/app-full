"use client";

import { useEffect, useState } from "react";
import useProduct from "@/hooks/useProduct";
import useCategory from "@/hooks/useCategory";
import useStock from "@/hooks/useStock";
import Loading from "@/components/loading";
import Error from "@/components/error";
import CreateProductModal from "./components/create-product-modal";
import EditStockModal from "./components/edit-stock-modal";
import EditProductModal from "./components/edit-product-modal";
import ProductTable from "./components/product-table";
import CreateStockModal from "./components/create-stock-modal";

export default function ProductPage() {
  const { getCategories } = useCategory();
  const { getProducts, getProductById } = useProduct();
  const { getStocks } = useStock();

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Modal states
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editModalData, setEditModalData] = useState(null);
  const [stockModalOpen, setStockModalOpen] = useState(false);
  const [currentProductId, setCurrentProductId] = useState(null);
  const [editStockModalOpen, setEditStockModalOpen] = useState(false);
  const [currentEditStockId, setCurrentEditStockId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getProducts();
        const categoryData = await getCategories();
        const stockData = await getStocks();
        setProducts(data);
        setCategories(categoryData);
        setStocks(stockData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleEdit = async (id) => {
    try {
      const data = await getProductById(id);
      setEditModalData(data);
      setEditModalOpen(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateStock = (productId) => {
    setCurrentProductId(productId);
    setStockModalOpen(true);
  };

  const handleEditStock = (stockId) => {
    setCurrentEditStockId(stockId);
    setEditStockModalOpen(true);
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <div className="flex flex-col justify-center items-center gap-y-2 px-2 py-10 md:p-10">
      <div className="flex justify-end w-full">
        <button
          className="btn btn-primary rounded-xl"
          onClick={() => document.getElementById("tambah_produk").showModal()}
        >
          Tambah Produk
        </button>
      </div>

      <div className="w-full">
        <ProductTable
          products={products}
          setProducts={setProducts}
          categories={categories}
          stocks={stocks}
          setStocks={setStocks}
          onEdit={handleEdit}
          onCreateStock={handleCreateStock}
          onEditStock={handleEditStock}
        />
      </div>

      <CreateProductModal
        categories={categories}
        products={products}
        setProducts={setProducts}
      />

      {editModalOpen && (
        <EditProductModal
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          modalData={editModalData}
          categories={categories}
          products={products}
          setProducts={setProducts}
        />
      )}

      {stockModalOpen && (
        <CreateStockModal
          isOpen={stockModalOpen}
          onClose={() => setStockModalOpen(false)}
          currentProductId={currentProductId}
          products={products}
          stocks={stocks}
          setStocks={setStocks}
        />
      )}

      {editStockModalOpen && (
        <EditStockModal
          isOpen={editStockModalOpen}
          onClose={() => setEditStockModalOpen(false)}
          currentEditStockId={currentEditStockId}
          products={products}
          stocks={stocks}
          setStocks={setStocks}
        />
      )}
    </div>
  );
}
