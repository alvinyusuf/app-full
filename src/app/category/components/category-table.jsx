import { useState, useMemo } from "react";
import DataTable from "react-data-table-component";
import useCategory from "@/hooks/useCategory";
import { customStyles } from "@/components/datatable-style";

export default function CategoryTable({ categories, setCategories, onEdit }) {
  const { deleteCategory } = useCategory();
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);

  const filteredCategories = categories.filter(
    (cat) =>
      cat.nama_kategori &&
      cat.nama_kategori.toLowerCase().includes(filterText.toLowerCase())
  );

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
            onClick={() => onEdit(row.id_kategori)}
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

  return (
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
  );
}
