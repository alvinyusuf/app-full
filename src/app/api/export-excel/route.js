import { NextResponse } from "next/server";
import ExcelJS from "exceljs";
import prisma from "../../../../prisma/client";

export async function GET() {
  const dataProduk = await prisma.product.findMany({
    include: { kategori: true, Stock: true },
  });

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Produk");

  worksheet.columns = [
    { header: "ID Produk", key: "id_produk", width: 10 },
    { header: "Nama Produk", key: "nama_produk", width: 30 },
    { header: "Kode Produk", key: "kode_produk", width: 15 },
    { header: "Kategori", key: "kategori", width: 20 },
    { header: "Jumlah Stok", key: "jumlah_barang", width: 15 },
    { header: "Tanggal Update Stok", key: "tgl_update", width: 20 },
    { header: "Tanggal Register", key: "tgl_register", width: 15 },
  ];

  dataProduk.forEach(product => {
    if (product.Stock.length > 0) {
      product.Stock.forEach(stock => {
        worksheet.addRow({
          id_produk: product.id_produk,
          nama_produk: product.nama_produk,
          kode_produk: product.kode_produk,
          kategori: product.kategori.nama_kategori,
          jumlah_barang: stock.jumlah_barang,
          tgl_update: stock.tgl_update.toISOString().split("T")[0],
          tgl_register: product.tgl_register.toISOString().split("T")[0],
        });
      });
    } else {
      worksheet.addRow({
        id_produk: product.id_produk,
        nama_produk: product.nama_produk,
        kode_produk: product.kode_produk,
        kategori: product.kategori.nama_kategori,
        jumlah_barang: 0,
        tgl_update: "-",
        tgl_register: product.tgl_register.toISOString().split("T")[0],
      });
    }
  });

  const buffer = await workbook.xlsx.writeBuffer();

  return new NextResponse(buffer, {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": "attachment; filename=produk.xlsx",
    },
  });
}
