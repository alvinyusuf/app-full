import { NextResponse } from "next/server";
import prisma from "../../../../../prisma/client";

export async function GET(request, { params }) {
  const id = parseInt(params.id);

  const product = await prisma.product.findUnique({
    where: {
      id_produk: id
    }
  });

  if (!product) {
    return NextResponse.json(
      {
        success: false,
        message: "Product not found"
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
      data: product
    },
    {
      status: 200,
    }
  );
}

export async function PATCH(request, { params }) {
  const id = parseInt(await params.id);

  const { id_kategori, nama_produk, kode_produk, foto_produk } = await request.json();

  const product = await prisma.product.update({
    where: {
      id_produk: id,
    },
    data: {
      id_kategori,
      nama_produk,
      kode_produk,
      foto_produk
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "Product updated successfully",
      data: product
    },
    {
      status: 200,
    }
  );
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id);

  const product = await prisma.product.findUnique({
    where: {
      id_produk: id
    }
  });

  if (!product) {
    return NextResponse.json(
      {
        success: false,
        message: "Product not found"
      },
      {
        status: 404,
      }
    );
  }

  await prisma.product.delete({
    where: {
      id_produk: id
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "Product deleted successfully",
      data: product
    },
    {
      status: 200,
    }
  );
}
