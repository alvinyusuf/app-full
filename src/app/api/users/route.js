import { NextResponse } from "next/server";
import prisma from "../../../../prisma/client";

export async function POST(request) {
  const { nama_user } = await request.json();

  const user = await prisma.user.create({
    data: {
      nama_user
    }
  });

  return NextResponse.json(
    {
      success: true,
      message: "User created successfully",
      data: user
    },
    {
      status: 201,
    }
  );
}

export async function GET() {
  const users = await prisma.user.findMany();

  return NextResponse.json(
    {
      success: true,
      message: "list all users",
      data: users
    },
    {
      status: 200,
    }
  )
}