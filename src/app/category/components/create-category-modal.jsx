import { useState } from "react";
import useCategory from "@/hooks/useCategory";

export default function CreateCategoryModal({ categories, setCategories }) {
  const { createCategory } = useCategory();
  const [newCategoryName, setNewCategoryName] = useState("");

  const handleCreate = async (e) => {
    e.preventDefault();
    
    if (!newCategoryName.trim()) {
      alert("Nama kategori tidak boleh kosong");
      return;
    }

    try {
      const newCategory = await createCategory({
        nama_kategori: newCategoryName,
      });
      setCategories((prev) => [...prev, newCategory]);
      setNewCategoryName("");
      document.getElementById("tambah_kategori").close();
    } catch (err) {
      console.error(err);
      alert("Gagal menambah kategori: " + (err.message || "Unknown error"));
    }
  };

  const handleClose = () => {
    setNewCategoryName("");
    document.getElementById("tambah_kategori").close();
  };

  return (
    <dialog id="tambah_kategori" className="modal">
      <div className="modal-box space-y-4">
        <h3 className="font-bold text-lg">Tambah Kategori</h3>
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="flex gap-x-2 items-center">
            <label htmlFor="nama_kategori" className="label min-w-fit">
              Nama Kategori
            </label>
            <input
              type="text"
              id="nama_kategori"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              className="input w-full"
              placeholder="Masukkan nama kategori"
              autoFocus
            />
          </div>
          <div className="modal-action">
            <button 
              type="submit" 
              className="btn btn-primary rounded-xl"
              disabled={!newCategoryName.trim()}
            >
              Simpan
            </button>
            <button
              type="button"
              className="btn btn-neutral rounded-xl"
              onClick={handleClose}
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}