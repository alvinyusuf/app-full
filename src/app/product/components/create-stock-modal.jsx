import { useState, useEffect } from "react";
import useStock from "@/hooks/useStock";

export default function CreateStockModal({
  isOpen,
  onClose,
  currentProductId,
  products,
  stocks,
  setStocks,
}) {
  const { createStock } = useStock();
  
  const [stockForm, setStockForm] = useState({
    id_produk: currentProductId,
    jumlah_barang: 0,
    tgl_update: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    setStockForm({
      id_produk: currentProductId,
      jumlah_barang: 0,
      tgl_update: new Date().toISOString().split("T")[0],
    });
  }, [currentProductId]);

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
      onClose();
    } catch (error) {
      console.error("Error creating stock:", error);
      alert(error.message || "Failed to create stock");
    }
  };

  if (!isOpen) return null;

  return (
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
              type="number"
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