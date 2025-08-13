import { NextResponse } from "next/server";
import prisma from "../../../../prisma/client";

export async function POST(request) {
  const { id_produk, jumlah_barang } = await request.json();

  const stock = await prisma.stock.create({
    data: {
      id_produk,
      jumlah_barang
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "Stock created successfully",
      data: stock
    },
    {
      status: 201,
    }
  );
}

export async function GET() {
  const stocks = await prisma.stock.findMany();

  return NextResponse.json(
    {
      success: true,
      message: "list all stocks",
      data: stocks
    },
    {
      status: 200,
    }
  )
}