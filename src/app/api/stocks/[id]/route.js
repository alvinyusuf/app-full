import { NextResponse } from "next/server";
import prisma from "../../../../../prisma/client";

export async function GET(request, { params }) {
  const id = parseInt(params.id);

  const stock = await prisma.stock.findUnique({
    where: {
      id_stok: id
    }
  });

  if (!stock) {
    return NextResponse.json(
      {
        success: false,
        message: "Stock not found"
      },
      {
        status: 404,
      }
    );
  }

  return NextResponse.json(
    {
      success: true,
      message: "Stock retrieved successfully",
      data: stock
    },
    {
      status: 200,
    }
  );
}

export async function PATCH(request, { params }) {
  const id = parseInt(await params.id);

  const { id_produk, jumlah_barang } = await request.json();

  const stock = await prisma.stock.update({
    where: {
      id_stok: id,
    },
    data: {
      id_produk,
      jumlah_barang,
      tgl_update: new Date()
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "Stock updated successfully",
      data: stock
    },
    {
      status: 200,
    }
  );
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id);

  const stock = await prisma.stock.findUnique({
    where: {
      id_stok: id
    }
  });

  if (!stock) {
    return NextResponse.json(
      {
        success: false,
        message: "Stock not found"
      },
      {
        status: 404,
      }
    );
  }

  await prisma.stock.delete({
    where: {
      id_stok: id
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "Stock deleted successfully",
      data: stock
    },
    {
      status: 200,
    }
  );
}
