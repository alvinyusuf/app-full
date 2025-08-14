import { NextResponse } from "next/server";
import prisma from "../../../../prisma/client";
import fs from "fs";
import path from "path";

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req) {
  try {
    const formData = await req.formData();

    const id_kategori = parseInt(formData.get("id_kategori"));
    const nama_produk = formData.get("nama_produk");
    const kode_produk = formData.get("kode_produk");
    const tgl_register = formData.get("tgl_register") ? new Date(formData.get("tgl_register")).toISOString() : new Date().toISOString();
    const foto_produk_file = formData.get("foto_produk");

    let foto_produk_path = null;

    if (foto_produk_file && foto_produk_file.size > 0) {
      const uploadDir = path.join(process.cwd(), "public/uploads");
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

      const arrayBuffer = await foto_produk_file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const filename = `${Date.now()}-${foto_produk_file.name}`;
      const filePath = path.join(uploadDir, filename);

      fs.writeFileSync(filePath, buffer);
      foto_produk_path = `/uploads/${filename}`;
    }

    const product = await prisma.product.create({
      data: {
        id_kategori,
        nama_produk,
        kode_produk,
        tgl_register,
        foto_produk: foto_produk_path,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Product created successfully",
        data: product,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  const products = await prisma.product.findMany();

  return NextResponse.json(
    {
      success: true,
      message: "List all products",
      data: products,
    },
    { status: 200 }
  );
}
