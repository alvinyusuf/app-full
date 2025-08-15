"use client";

import { useEffect, useState, useMemo } from "react";
import useCategory from "@/hooks/useCategory";
import DataTable from "react-data-table-component";
import { customStyles } from "@/components/datatable-style";
import Loading from "@/components/loading";
import Error from "@/components/error";

export default function CategoryPage() {
  const {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
  } = useCategory();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(null);

  const [modalData, setModalData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [newCategoryName, setNewCategoryName] = useState("");

  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);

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

  const filteredCategories = categories.filter(
    cat =>
      cat.nama_kategori &&
      cat.nama_kategori.toLowerCase().includes(filterText.toLowerCase())
  );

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
    }
  };

  const handleEdit = async (id) => {
    try {
      const data = await getCategoryById(id);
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
      setModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClear = () => {
    setFormData(modalData);
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin mau hapus kategori ini?")) return;

    try {
      await deleteCategory(id);
      setCategories(categories.filter((cat) => cat.id_kategori !== id));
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
      name: "Nama Kategori",
      selector: (row) => row.nama_kategori,
      sortable: true,
    },
    {
      name: "Aksi",
      cell: (row) => (
        <div className="flex gap-2">
          <button
            className="btn btn-warning rounded-xl"
            onClick={() => handleEdit(row.id_kategori)}
          >
            Edit
          </button>
          <button
            className="btn btn-error rounded-xl"
            onClick={() => handleDelete(row.id_kategori)}
          >
            Hapus
          </button>
        </div>
      ),
    },
  ];

  if (loading) return <Loading />;
  // if (error) return <p>Error: {error}</p>;
  if (error) return <Error message={error} />;

  return (
    <div className="flex flex-col justify-center items-center gap-y-2 p-10">
      <div className="flex justify-end w-1/2">
        <button
          className="btn btn-primary rounded-xl"
          onClick={() => document.getElementById("tambah_kategori").showModal()}
        >
          Tambah Kategori
        </button>
      </div>

      <div className="w-1/2">
        <DataTable
          columns={columns}
          data={filteredCategories}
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
            <h3 className="font-bold text-lg">Edit Kategori</h3>
            {modalData ? (
              <div className="flex gap-x-2">
                <label htmlFor="nama_kategori" className="label">
                  Nama Kategori
                </label>
                <input
                  type="text"
                  id="nama_kategori"
                  value={formData?.nama_kategori || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="input w-full"
                />
              </div>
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

      <dialog id="tambah_kategori" className="modal">
        <div className="modal-box space-y-4">
          <h3 className="font-bold text-lg">Tambah Kategori</h3>
          <form onSubmit={handleCreate}>
            <div className="flex gap-x-2">
              <label htmlFor="nama_kategori" className="label">
                Nama Kategori
              </label>
              <input
                type="text"
                id="nama_kategori"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="input w-full"
              />
            </div>
            <div className="modal-action">
              <button className="btn btn-primary rounded-xl">Simpan</button>
              <button
                type="button"
                className="btn btn-neutral rounded-xl"
                onClick={() =>
                  document.getElementById("tambah_kategori").close()
                }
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
