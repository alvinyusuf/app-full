import { NextResponse } from "next/server";
import prisma from "../../../../prisma/client";

export async function POST(request) {
  const { nama_kategori } = await request.json();

  const category = await prisma.category.create({
    data: {
      nama_kategori
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "Category created successfully",
      data: category
    },
    {
      status: 201,
    }
  );
}

export async function GET() {
  const categories = await prisma.category.findMany();

  return NextResponse.json(
    {
      success: true,
      message: "Categories retrieved successfully",
      data: categories
    },
    {
      status: 200,
    }
  );
}