"use client";

import { useEffect, useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import useProduct from "@/hooks/useProduct";
import useCategory from "@/hooks/useCategory";
import useStock from "@/hooks/useStock";
import { customStyles } from "@/components/datatable-style";
import Loading from "@/components/loading";
import Error from "@/components/error";

export default function ProductPage() {
  const { getCategories } = useCategory();
  const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
  } = useProduct();
  const { createStock, getStocks, getStockById, updateStock, deleteStock } =
    useStock();

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(null);

  const [modalData, setModalData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [stockModalOpen, setStockModalOpen] = useState(false);
  const [currentProductId, setCurrentProductId] = useState(null);
  const [currentStockId, setCurrentStockId] = useState(null);
  const [stockForm, setStockForm] = useState({
    id_produk: currentProductId,
    jumlah_barang: 0,
    tgl_update: new Date().toISOString().split("T")[0],
  });

  const [editStockModalOpen, setEditStockModalOpen] = useState(false);
  const [currentEditStockId, setCurrentEditStockId] = useState(null);
  const [editStockForm, setEditStockForm] = useState({
    id_produk: null,
    jumlah_barang: 0,
    tgl_update: new Date().toISOString().split("T")[0],
  });

  const [form, setForm] = useState({
    id_kategori: "",
    nama_produk: "",
    kode_produk: "",
    foto_produk: null,
    tgl_register: new Date().toISOString().split("T")[0],
  });

  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);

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

  const filteredProducts = products.filter(
    prod =>
      prod.nama_produk &&
      prod.nama_produk.toLowerCase().includes(filterText.toLowerCase())
  );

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

  const handleCreateStock = async (e) => {
    e.preventDefault();

    if (!currentProductId) {
      alert("Produk tidak ditemukan");
      return;
    }

    if (!stockForm.jumlah_barang || stockForm.jumlah_barang <= 0) {
      alert("Jumlah barang harus lebih dari 0");
      return;
    }

    try {
      const payload = {
        id_produk: currentProductId,
        jumlah_barang: stockForm.jumlah_barang,
        tgl_update: stockForm.tgl_update,
      };

      const newStock = await createStock(payload);

      setStocks((prev) => [...prev, newStock]);

      setStockForm({
        id_produk: currentProductId,
        jumlah_barang: 0,
        tgl_update: new Date().toISOString().split("T")[0],
      });
      setStockModalOpen(false);
    } catch (error) {
      console.error("Error creating stock:", error);
      alert(error.message || "Failed to create stock");
    }
  };

  const handleEditStock = async (stockId) => {
    try {
      const stockData = await getStockById(stockId);
      setCurrentEditStockId(stockId);
      setEditStockForm({
        id_produk: stockData.id_produk,
        jumlah_barang: stockData.jumlah_barang,
        tgl_update: stockData.tgl_update,
      });
      setEditStockModalOpen(true);
    } catch (err) {
      console.error("Error fetching stock:", err);
    }
  };

  const handleSaveStock = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await updateStock(currentEditStockId, editStockForm);

      setStocks((prev) =>
        prev.map((s) => (s.id_stok === response.id_stok ? response : s))
      );

      setEditStockModalOpen(false);
    } catch (err) {
      console.error("Gagal update stok:", err);
      setError(err.message || "Gagal update stok");
      alert(err.message || "Gagal update stok");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStock = async (id) => {
    if (!confirm("Yakin mau hapus stok ini?")) return;

    try {
      await deleteStock(parseInt(id));
      setStocks(stocks.filter((stock) => stock.id_stok !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const SubHeaderComponent = useMemo(() => {
    const handleClear = () => {
      if (filterText) {
        setResetPaginationToggle(!resetPaginationToggle);
        setFilterText("");
      }
    };

    return (
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            placeholder="Search kategori"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="input"
          />
          <button className="btn btn-secondary" onClick={handleClear}>
            Clear
          </button>
        </div>
      );
    }, [filterText, resetPaginationToggle]);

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
      name: "Stok",
      selector: (row) => {
        const stock = stocks.find((s) => s.id_produk === row.id_produk);
        return stock ? stock.jumlah_barang : 0;
      },
      sortable: true,
    },
    {
      name: "Tanggal Update Stok",
      selector: (row) => {
        const stock = stocks.find((s) => s.id_produk === row.id_produk);
        return stock ? new Date(stock.tgl_update).toLocaleDateString() : "-";
      },
      sortable: true,
    },
    {
      name: "Aksi",
      cell: (row) => (
        <div className="flex flex-col p-1 gap-1">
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
    {
      name: "Aksi Stok",
      cell: (row) => {
        const stock = stocks.find((s) => s.id_produk === row.id_produk);

        if (!stock) {
          return (
            <button
              className="btn btn-primary rounded-xl"
              onClick={() => {
                setCurrentProductId(row.id_produk);
                setStockModalOpen(true);
              }}
            >
              Buat Stok
            </button>
          );
        }

        return (
          <div className="flex flex-col py-1 gap-1">
            <button
              className="btn btn-warning rounded-xl"
              onClick={() => handleEditStock(stock.id_stok)}
            >
              Edit
            </button>
            <button
              className="btn btn-error rounded-xl"
              onClick={() => handleDeleteStock(stock.id_stok)}
            >
              Hapus
            </button>
          </div>
        );
      },
    },
  ];

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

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

      <div className="w-full">
        <DataTable
          columns={columns}
          data={filteredProducts}
          pagination
          paginationResetDefaultPage={resetPaginationToggle}
          highlightOnHover
          pointerOnHover
          responsive
          fixedHeader
          subHeader
          subHeaderComponent={SubHeaderComponent}
          theme="dark"
          customStyles={customStyles}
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
      {stockModalOpen && (
        <dialog className="modal" open>
          <div className="modal-box space-y-4">
            <h3 className="font-bold text-lg">Tambah Stok</h3>
            <form onSubmit={handleCreateStock} className="space-y-2">
              <div className="flex gap-x-2">
                <label htmlFor="nama_produk" className="label w-1/4">
                  Nama Produk
                </label>
                <input
                  type="text"
                  id="nama_produk"
                  value={
                    products.find((p) => p.id_produk === currentProductId)
                      ?.nama_produk || ""
                  }
                  className="input w-3/4"
                  disabled
                />
              </div>
              <div className="flex gap-x-2">
                <label htmlFor="jumlah_barang" className="label w-1/4">
                  Jumlah Barang
                </label>
                <input
                  type="text"
                  id="jumlah_barang"
                  value={stockForm.jumlah_barang}
                  onChange={(e) =>
                    setStockForm({
                      ...stockForm,
                      jumlah_barang: parseInt(e.target.value),
                    })
                  }
                  className="input w-3/4"
                />
              </div>
              <div className="flex gap-x-2">
                <label htmlFor="tgl_update" className="label w-1/4">
                  Tanggal Update
                </label>
                <input
                  type="date"
                  id="tgl_update"
                  value={stockForm.tgl_update}
                  onChange={(e) =>
                    setStockForm({ ...stockForm, tgl_update: e.target.value })
                  }
                  className="input w-3/4"
                />
              </div>
              <div className="modal-action">
                <button className="btn btn-primary rounded-xl">Simpan</button>
                <button
                  type="button"
                  className="btn btn-neutral rounded-xl"
                  onClick={() => setStockModalOpen(false)}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </dialog>
      )}
      {editStockModalOpen && (
        <dialog className="modal" open>
          <div className="modal-box space-y-4">
            <h3 className="font-bold text-lg">Edit Stok</h3>
            <form onSubmit={handleSaveStock} className="space-y-2">
              <div className="flex gap-x-2">
                <label htmlFor="nama_produk" className="label w-1/4">
                  Nama Produk
                </label>
                <input
                  type="text"
                  id="nama_produk"
                  value={
                    products.find(
                      (p) => p.id_produk === editStockForm.id_produk
                    )?.nama_produk || ""
                  }
                  className="input w-3/4"
                  disabled
                />
              </div>
              <div className="flex gap-x-2">
                <label htmlFor="jumlah_barang" className="label w-1/4">
                  Jumlah Barang
                </label>
                <input
                  type="number"
                  id="jumlah_barang"
                  value={editStockForm.jumlah_barang}
                  onChange={(e) =>
                    setEditStockForm({
                      ...editStockForm,
                      jumlah_barang: parseInt(e.target.value),
                    })
                  }
                  className="input w-3/4"
                />
              </div>
              <div className="flex gap-x-2">
                <label htmlFor="tgl_update" className="label w-1/4">
                  Tanggal Update
                </label>
                <input
                  type="date"
                  id="tgl_update"
                  value={
                    editStockForm.tgl_update
                      ? new Date(editStockForm.tgl_update)
                          .toISOString()
                          .split("T")[0]
                      : ""
                  }
                  onChange={(e) =>
                    setEditStockForm({
                      ...editStockForm,
                      tgl_update: e.target.value,
                    })
                  }
                  className="input w-3/4"
                />
              </div>
              <div className="modal-action">
                <button className="btn btn-primary rounded-xl">Simpan</button>
                <button
                  type="button"
                  className="btn btn-neutral rounded-xl"
                  onClick={() => setEditStockModalOpen(false)}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </dialog>
      )}
    </div>
  );
}
