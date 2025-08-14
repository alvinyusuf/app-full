"use client";

import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import useProduct from "@/hooks/useProduct";
import useCategory from "@/hooks/useCategory";

export default function ProductPage() {
  const { getCategories } = useCategory();
  const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
  } = useProduct();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(null);

  const [modalData, setModalData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    id_kategori: "",
    nama_produk: "",
    kode_produk: "",
    foto_produk: null,
    tgl_register: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getProducts();
        const categoryData = await getCategories();
        setProducts(data);
        setCategories(categoryData);
        setForm({
          id_kategori: categoryData[0]?.id_kategori || "",
          nama_produk: "",
          kode_produk: "",
          foto_produk: null,
          tgl_register: new Date().toISOString().split("T")[0],
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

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
        id_kategori: "",
      });

      document.getElementById("tambah_produk").close();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = async (id) => {
    try {
      const data = await getProductById(id);
      setModalData(data);
      setFormData(data);
      setIsEditing(false);
      setModalOpen(true);
    } catch (err) {
      console.error(err);
    }
  };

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
      setModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClear = () => {
    setFormData(modalData);
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin mau hapus produk ini?")) return;

    try {
      await deleteProduct(id);
      setProducts(products.filter((prod) => prod.id_produk !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const columns = [
    { name: "No", selector: (row, index) => index + 1, width: "60px" },
    {
      name: "Nama Produk",
      selector: (row) => row.nama_produk,
      sortable: true,
    },
    {
      name: "Kode Produk",
      selector: (row) => row.kode_produk,
      sortable: true,
    },
    {
      name: "Kategori",
      selector: (row) => {
        const kategori = categories.find(
          (cat) => cat.id_kategori === row.id_kategori
        );
        return kategori ? kategori.nama_kategori : "-";
      },
      sortable: true,
    },
    {
      name: "Foto Produk",
      cell: (row) => (
        <div className="w-16 h-16">
          {row.foto_produk ? (
            <img
              src={row.foto_produk}
              alt="Foto Produk"
              className="object-cover w-full h-full rounded"
            />
          ) : (
            <span>-</span>
          )}
        </div>
      ),
    },
    {
      name: "Tanggal Register",
      selector: (row) => new Date(row.tgl_register).toLocaleDateString(),
      sortable: true,
    },
    {
      name: "Aksi",
      cell: (row) => (
        <div className="flex gap-2">
          <button
            className="btn btn-warning rounded-xl"
            onClick={() => handleEdit(row.id_produk)}
          >
            Edit
          </button>
          <button
            className="btn btn-error rounded-xl"
            onClick={() => handleDelete(row.id_produk)}
          >
            Hapus
          </button>
        </div>
      ),
    },
  ];

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="flex flex-col justify-center items-center gap-y-2 p-10">
      <div className="flex justify-end w-3/4">
        <button
          className="btn btn-primary rounded-xl"
          onClick={() => document.getElementById("tambah_produk").showModal()}
        >
          Tambah Produk
        </button>
      </div>

      <div className="w-5/6 rounded">
        <DataTable
          columns={columns}
          data={products}
          pagination
          highlightOnHover
          pointerOnHover
          responsive
          fixedHeader
        />
      </div>

      {modalOpen && (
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
              <button
                className="btn btn-neutral rounded-xl"
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}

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
    </div>
  );
}
