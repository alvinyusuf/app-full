import { NextResponse } from "next/server";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import prisma from "../../../../prisma/client";

export async function GET() {
  try {
    const dataProduk = await prisma.product.findMany({
      include: { kategori: true, Stock: true },
    });

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Daftar Produk", 14, 20);

    const tableColumn = [
      "ID Produk",
      "Nama Produk",
      "Kode",
      "Kategori",
      "Jumlah Stok",
      "Tanggal Update",
      "Tanggal Register",
    ];

    const tableRows = [];

    dataProduk.forEach((product) => {
      if (product.Stock.length > 0) {
        product.Stock.forEach((stock) => {
          tableRows.push([
            product.id_produk,
            product.nama_produk,
            product.kode_produk,
            product.kategori.nama_kategori,
            stock.jumlah_barang,
            stock.tgl_update.toISOString().split("T")[0],
            product.tgl_register.toISOString().split("T")[0],
          ]);
        });
      } else {
        tableRows.push([
          product.id_produk,
          product.nama_produk,
          product.kode_produk,
          product.kategori.nama_kategori,
          0,
          "-",
          product.tgl_register.toISOString().split("T")[0],
        ]);
      }
    });

    autoTable(doc, {
      startY: 30,
      head: [tableColumn],
      body: tableRows,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [22, 160, 133] },
    });

    const pdfBuffer = doc.output("arraybuffer");

    return new NextResponse(Buffer.from(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=produk.pdf",
      },
    });
  } catch (err) {
    console.error("PDF Export Error:", err);
    return new NextResponse(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
}
