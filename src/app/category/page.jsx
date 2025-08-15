"use client";

import { useEffect, useState } from "react";
import useCategory from "@/hooks/useCategory";
import Loading from "@/components/loading";
import Error from "@/components/error";
import CategoryTable from "./components/category-table";
import CreateCategoryModal from "./components/create-category-modal";
import EditCategoryModal from "./components/edit-category-modal";

export default function CategoryPage() {
  const { getCategories, getCategoryById } = useCategory();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Modal states
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editModalData, setEditModalData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getCategories();
        setCategories(data);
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
      const data = await getCategoryById(id);
      setEditModalData(data);
      setEditModalOpen(true);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <div className="flex flex-col justify-center items-center gap-y-2 px-2 py-10 md:p-10">
      <div className="flex justify-end w-full md:w-1/2">
        <button
          className="btn btn-primary rounded-xl"
          onClick={() => document.getElementById("tambah_kategori").showModal()}
        >
          Tambah Kategori
        </button>
      </div>

      <div className="w-full md:w-1/2">
        <CategoryTable
          categories={categories}
          setCategories={setCategories}
          onEdit={handleEdit}
        />
      </div>

      <CreateCategoryModal
        categories={categories}
        setCategories={setCategories}
      />

      {editModalOpen && (
        <EditCategoryModal
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          modalData={editModalData}
          categories={categories}
          setCategories={setCategories}
        />
      )}
    </div>
  );
}
