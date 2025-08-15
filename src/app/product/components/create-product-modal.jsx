import { useState } from "react";
import useProduct from "@/hooks/useProduct";

export default function CreateProductModal({ categories, products, setProducts }) {
  const { createProduct } = useProduct();
  
  const [form, setForm] = useState({
    id_kategori: categories[0]?.id_kategori || "",
    nama_produk: "",
    kode_produk: "",
    foto_produk: null,
    tgl_register: new Date().toISOString().split("T")[0],
  });

  const handleCreate = async (e) => {
    e.preventDefault();
    
    if (!form.nama_produk.trim()) {
      alert("Nama produk tidak boleh kosong");
      return;
    }

    if (!form.kode_produk.trim()) {
      alert("Kode produk tidak boleh kosong");
      return;
    }

    if (!form.foto_produk) {
      alert("Foto produk tidak boleh kosong");
      return;
    }

    if (!form.tgl_register) {
      alert("Tanggal register tidak boleh kosong");
      return;
    }

    try {
      const newProduct = await createProduct(form);
      setProducts((prev) => [...prev, newProduct]);

      setForm({
        nama_produk: "",
        kode_produk: "",
        foto_produk: null,
        tgl_register: new Date().toISOString().split("T")[0],
        id_kategori: categories[0]?.id_kategori || "",
      });

      document.getElementById("tambah_produk").close();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <dialog id="tambah_produk" className="modal">
      <div className="modal-box space-y-4">
        <h3 className="font-bold text-lg">Tambah Produk</h3>
        <form onSubmit={handleCreate} className="space-y-2">
          <div className="flex gap-x-2">
            <label htmlFor="kategori" className="label w-1/4">
              Kategori
            </label>
            <select
              className="select w-3/4"
              id="kategori"
              value={form.id_kategori}
              onChange={(e) =>
                setForm({ ...form, id_kategori: e.target.value })
              }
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
              value={form.nama_produk}
              onChange={(e) =>
                setForm({ ...form, nama_produk: e.target.value })
              }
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
              value={form.kode_produk}
              onChange={(e) =>
                setForm({ ...form, kode_produk: e.target.value })
              }
              className="input w-3/4"
            />
          </div>
          <div className="flex gap-x-2">
            <label htmlFor="foto_produk" className="label w-1/4">
              Foto Produk
            </label>
            <input
              type="file"
              id="foto_produk"
              onChange={(e) =>
                setForm({ ...form, foto_produk: e.target.files[0] })
              }
              className="file-input w-3/4"
            />
          </div>
          <div className="flex gap-x-2">
            <label htmlFor="tgl_register" className="label w-1/4">
              Tanggal Register
            </label>
            <input
              type="date"
              id="tgl_register"
              value={form.tgl_register}
              onChange={(e) =>
                setForm({ ...form, tgl_register: e.target.value })
              }
              className="input w-3/4"
            />
          </div>
          <div className="modal-action">
            <button className="btn btn-primary rounded-xl">Simpan</button>
            <button
              type="button"
              className="btn btn-neutral rounded-xl"
              onClick={() => document.getElementById("tambah_produk").close()}
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}