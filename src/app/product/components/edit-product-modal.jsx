import { useState, useEffect } from "react";
import useProduct from "@/hooks/useProduct";

export default function EditProductModal({
  isOpen,
  onClose,
  modalData,
  categories,
  products,
  setProducts,
}) {
  const { updateProduct } = useProduct();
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
    try {
      const updatedProduct = await updateProduct(modalData.id_produk, formData);
      setProducts((prev) =>
        prev.map((product) =>
          product.id_produk === updatedProduct.id_produk
            ? updatedProduct
            : product
        )
      );
      setIsEditing(false);
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  const handleClear = () => {
    setFormData(modalData);
  };

  if (!isOpen) return null;

  return (
    <dialog className="modal" open>
      <div className="modal-box space-y-4">
        <h3 className="font-bold text-lg">Edit Produk</h3>
        {modalData ? (
          <form className="space-y-2">
            <div className="flex gap-x-2">
              <label htmlFor="kategori" className="label w-1/4">
                Kategori
              </label>
              <select
                className="select w-3/4"
                id="kategori"
                value={formData?.id_kategori || ""}
                onChange={(e) =>
                  setFormData({ ...formData, id_kategori: e.target.value })
                }
                disabled={!isEditing}
              >
                {categories.map((category) => (
                  <option
                    key={category.id_kategori}
                    value={category.id_kategori}
                  >
                    {category.nama_kategori}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-x-2">
              <label htmlFor="nama_produk" className="label w-1/4">
                Nama Produk
              </label>
              <input
                type="text"
                id="nama_produk"
                value={formData?.nama_produk || ""}
                onChange={handleChange}
                disabled={!isEditing}
                className="input w-3/4"
              />
            </div>
            <div className="flex gap-x-2">
              <label htmlFor="kode_produk" className="label w-1/4">
                Kode Produk
              </label>
              <input
                type="text"
                id="kode_produk"
                value={formData?.kode_produk || ""}
                onChange={(e) =>
                  setFormData({ ...formData, kode_produk: e.target.value })
                }
                className="input w-3/4"
                disabled={!isEditing}
              />
            </div>
            <div className="flex gap-x-2">
              <label htmlFor="foto_produk" className="label w-1/4">
                Foto Produk
              </label>
              <div className="flex items-center gap-x-2">
                <div className="w-24 h-24 rounded-xl bg-gray-200">
                  <img
                    src={
                      formData?.foto_produk instanceof File
                        ? URL.createObjectURL(formData.foto_produk)
                        : formData?.foto_produk
                    }
                    alt="foto produk"
                    className="object-fill w-full h-full rounded-xl"
                  />
                </div>
                <input
                  type="file"
                  id="foto_produk"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      foto_produk: e.target.files[0],
                    })
                  }
                  className="file-input w-3/4"
                  disabled={!isEditing}
                />
              </div>
            </div>
            <div className="flex gap-x-2">
              <label htmlFor="tgl_register" className="label w-1/4">
                Tanggal Register
              </label>
              <input
                type="date"
                id="tgl_register"
                value={
                  formData?.tgl_register
                    ? new Date(formData.tgl_register)
                        .toISOString()
                        .split("T")[0]
                    : ""
                }
                onChange={(e) =>
                  setFormData({ ...formData, tgl_register: e.target.value })
                }
                className="input w-3/4"
                disabled={!isEditing}
              />
            </div>
          </form>
        ) : (
          <p>Loading detail...</p>
        )}
        <div className="modal-action">
          {isEditing ? (
            <>
              <button
                className="btn btn-primary rounded-xl"
                onClick={handleSave}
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
            <>
              <button
                className="btn btn-warning rounded-xl"
                onClick={handleStartEdit}
              >
                Edit
              </button>
            </>
          )}
          <button className="btn btn-neutral rounded-xl" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
