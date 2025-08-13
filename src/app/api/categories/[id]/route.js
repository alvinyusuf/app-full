import { NextResponse } from "next/server";
import prisma from "../../../../../prisma/client";

export async function GET(request, { params }) {
  const id = parseInt(params.id);

  const category = await prisma.category.findUnique({
    where: {
      id_kategori: id
    }
  });

  if (!category) {
    return NextResponse.json(
      {
        success: false,
        message: "Category not found"
      },
      {
        status: 404,
      }
    );
  }

  return NextResponse.json(
    {
      success: true,
      message: "Category retrieved successfully",
      data: category
    },
    {
      status: 200,
    }
  );
}

export async function PATCH(request, { params }) {
  const id = parseInt(await params.id);

  const { nama_kategori } = await request.json();

  const category = await prisma.category.update({
    where: {
      id_kategori: id,
    },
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

export async function DELETE(request, { params }) {
  const id = parseInt(params.id);

  const category = await prisma.category.findUnique({
    where: {
      id_kategori: id
    }
  });

  if (!category) {
    return NextResponse.json(
      {
        success: false,
        message: "Category not found"
      },
      {
        status: 404,
      }
    );
  }

  await prisma.category.delete({
    where: {
      id_kategori: id
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "Category deleted successfully",
      data: category
    },
    {
      status: 200,
    }
  );
}
