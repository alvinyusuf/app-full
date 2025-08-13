import { NextResponse } from "next/server";
import prisma from "../../../../prisma/client";

export async function POST(request) {
  const { id_kategori, nama_produk, kode_produk, foto_produk, tgl_register } = await request.json();

  const product = await prisma.product.create({
    data: {
      id_kategori,
      nama_produk,
      kode_produk,
      foto_produk,
      tgl_register
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "Product created successfully",
      data: product
    },
    {
      status: 201,
    }
  );
}

export async function GET() {
  const products = await prisma.product.findMany();

  return NextResponse.json(
    {
      success: true,
      message: "list all products",
      data: products
    },
    {
      status: 200,
    }
  )
}