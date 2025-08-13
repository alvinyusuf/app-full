import { NextResponse } from "next/server";
import prisma from "../../../../../prisma/client";

export async function GET(request, { params }) {
  const id = parseInt(params.id);

  const user = await prisma.user.findUnique({
    where: {
      id_user: id
    }
  });

  if (!user) {
    return NextResponse.json(
      {
        success: false,
        message: "User not found"
      },
      {
        status: 404,
      }
    );
  }

  return NextResponse.json(
    {
      success: true,
      message: "User retrieved successfully",
      data: user
    },
    {
      status: 200,
    }
  );
}

export async function PATCH(request, { params }) {
  const id = parseInt(await params.id);

  const { nama_user } = await request.json();

  const user = await prisma.user.update({
    where: {
      id_user: id,
    },
    data: {
      nama_user,
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "User updated successfully",
      data: user
    }
    ,
    {
      status: 200,
    });
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id);

  const user = await prisma.user.findUnique({
    where: {
      id_user: id
    }
  });

  if (!user) {
    return NextResponse.json(
      {
        success: false,
        message: "User not found"
      },
      {
        status: 404,
      }
    );
  }

  await prisma.user.delete({
    where: {
      id_user: id
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "User deleted successfully",
      data: user
    },
    {
      status: 200,
    }
  );
}
