import { useState, useEffect } from "react";
import useStock from "@/hooks/useStock";

export default function EditStockModal({
  isOpen,
  onClose,
  currentEditStockId,
  products,
  stocks,
  setStocks,
}) {
  const { getStockById, updateStock } = useStock();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [editStockForm, setEditStockForm] = useState({
    id_produk: null,
    jumlah_barang: 0,
    tgl_update: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    const fetchStockData = async () => {
      if (currentEditStockId && isOpen) {
        try {
          const stockData = await getStockById(currentEditStockId);
          setEditStockForm({
            id_produk: stockData.id_produk,
            jumlah_barang: stockData.jumlah_barang,
            tgl_update: stockData.tgl_update,
          });
        } catch (err) {
          console.error("Error fetching stock:", err);
        }
      }
    };

    fetchStockData();
  }, [currentEditStockId, isOpen]);

  const handleSaveStock = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await updateStock(currentEditStockId, editStockForm);

      setStocks((prev) =>
        prev.map((s) => (s.id_stok === response.id_stok ? response : s))
      );

      onClose();
    } catch (err) {
      console.error("Gagal update stok:", err);
      setError(err.message || "Gagal update stok");
      alert(err.message || "Gagal update stok");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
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
            <button 
              className="btn btn-primary rounded-xl"
              disabled={loading}
            >
              {loading ? "Saving..." : "Simpan"}
            </button>
            <button
              type="button"
              className="btn btn-neutral rounded-xl"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}