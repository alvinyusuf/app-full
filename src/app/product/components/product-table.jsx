import { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import useProduct from "@/hooks/useProduct";
import useStock from "@/hooks/useStock";
import { customStyles } from "@/components/datatable-style";

export default function ProductTable({
  products,
  setProducts,
  categories,
  stocks,
  setStocks,
  onEdit,
  onCreateStock,
  onEditStock,
}) {
  const { deleteProduct } = useProduct();
  const { deleteStock } = useStock();
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);

  const filteredProducts = products.filter(
    (prod) =>
      prod.nama_produk &&
      prod.nama_produk.toLowerCase().includes(filterText.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!confirm("Yakin mau hapus produk ini?")) return;

    try {
      await deleteProduct(id);
      setProducts(products.filter((prod) => prod.id_produk !== id));
    } catch (err) {
      console.error(err);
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
          placeholder="Search produk"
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
            onClick={() => onEdit(row.id_produk)}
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
              onClick={() => onCreateStock(row.id_produk)}
            >
              Buat Stok
            </button>
          );
        }

        return (
          <div className="flex flex-col py-1 gap-1">
            <button
              className="btn btn-warning rounded-xl"
              onClick={() => onEditStock(stock.id_stok)}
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

  return (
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
  );
}
