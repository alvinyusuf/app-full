import { useState, useEffect } from "react";
import useCategory from "@/hooks/useCategory";

export default function EditCategoryModal({
  isOpen,
  onClose,
  modalData,
  categories,
  setCategories,
}) {
  const { updateCategory } = useCategory();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    if (modalData) {
      setFormData(modalData);
      setIsEditing(false);
    }
  }, [modalData]);

  const handleStartEdit = () => setIsEditing(true);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSave = async () => {
    if (!formData?.nama_kategori?.trim()) {
      alert("Nama kategori tidak boleh kosong");
      return;
    }

    try {
      const updatedCategory = await updateCategory(
        modalData.id_kategori,
        formData
      );
      setCategories((prev) =>
        prev.map((category) =>
          category.id_kategori === updatedCategory.id_kategori
            ? updatedCategory
            : category
        )
      );
      setIsEditing(false);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Gagal mengupdate kategori: " + (err.message || "Unknown error"));
    }
  };

  const handleClear = () => {
    setFormData(modalData);
  };

  const handleClose = () => {
    setIsEditing(false);
    setFormData(modalData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <dialog className="modal" open>
      <div className="modal-box space-y-4">
        <h3 className="font-bold text-lg">Edit Kategori</h3>
        {modalData ? (
          <div className="space-y-4">
            <div className="flex gap-x-2 items-center">
              <label htmlFor="nama_kategori" className="label min-w-fit">
                Nama Kategori
              </label>
              <input
                type="text"
                id="nama_kategori"
                value={formData?.nama_kategori || ""}
                onChange={handleChange}
                disabled={!isEditing}
                className={`input w-full ${
                  !isEditing ? "input-disabled" : ""
                }`}
                placeholder="Masukkan nama kategori"
              />
            </div>
          </div>
        ) : (
          <div className="flex justify-center py-4">
            <span className="loading loading-spinner loading-md"></span>
            <span className="ml-2">Loading detail...</span>
          </div>
        )}
        
        <div className="modal-action">
          {isEditing ? (
            <>
              <button
                className="btn btn-primary rounded-xl"
                onClick={handleSave}
                disabled={!formData?.nama_kategori?.trim()}
              >
                Simpan
              </button>
              <button
                className="btn btn-error rounded-xl"
                onClick={handleClear}
              >
                Reset
              </button>
            </>
          ) : (
            <button
              className="btn btn-warning rounded-xl"
              onClick={handleStartEdit}
            >
              Edit
            </button>
          )}
          <button
            className="btn btn-neutral rounded-xl"
            onClick={handleClose}
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}