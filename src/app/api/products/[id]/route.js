import { NextResponse } from "next/server";
import prisma from "../../../../../prisma/client";
import path from "path";
import fs from "fs";

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function GET(request, { params }) {
  const id = parseInt(params.id);

  const product = await prisma.product.findUnique({
    where: {
      id_produk: id,
    },
  });

  if (!product) {
    return NextResponse.json(
      {
        success: false,
        message: "Product not found",
      },
      {
        status: 404,
      }
    );
  }

  return NextResponse.json(
    {
      success: true,
      message: "Product retrieved successfully",
      data: product,
    },
    {
      status: 200,
    }
  );
}

export async function PATCH(request, { params }) {
  const id = parseInt(params.id);

  const existingProduct = await prisma.product.findUnique({
    where: { id_produk: id },
  });

  if (!existingProduct) {
    return NextResponse.json(
      { success: false, message: "Product not found" },
      { status: 404 }
    );
  }

  try {
    const formData = await request.formData();

    const id_kategori =
      parseInt(formData.get("id_kategori")) || existingProduct.id_kategori;
    const nama_produk =
      formData.get("nama_produk") || existingProduct.nama_produk;
    const kode_produk =
      formData.get("kode_produk") || existingProduct.kode_produk;
    const tgl_register = formData.get("tgl_register")
      ? new Date(formData.get("tgl_register")).toISOString()
      : existingProduct.tgl_register;

    let foto_produk_path = existingProduct.foto_produk;
    const file = formData.get("foto_produk");
    if (file && file.size > 0) {
      const uploadDir = path.join(process.cwd(), "public/uploads");
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const filename = `${Date.now()}-${file.name}`;
      const filePath = path.join(uploadDir, filename);

      fs.writeFileSync(filePath, buffer);
      foto_produk_path = `/uploads/${filename}`;

      if (existingProduct.foto_produk) {
        const oldFilePath = path.join(
          process.cwd(),
          "public",
          existingProduct.foto_produk
        );
        if (fs.existsSync(oldFilePath)) fs.unlinkSync(oldFilePath);
      }
    }

    const updatedProduct = await prisma.product.update({
      where: { id_produk: id },
      data: {
        id_kategori,
        nama_produk,
        kode_produk,
        foto_produk: foto_produk_path,
        tgl_register,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Product updated successfully",
        data: updatedProduct,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id);

  const product = await prisma.product.findUnique({
    where: {
      id_produk: id,
    },
  });

  if (!product) {
    return NextResponse.json(
      {
        success: false,
        message: "Product not found",
      },
      {
        status: 404,
      }
    );
  }

  await prisma.product.delete({
    where: {
      id_produk: id,
    },
  });

  return NextResponse.json(
    {
      success: true,
      message: "Product deleted successfully",
      data: product,
    },
    {
      status: 200,
    }
  );
}
