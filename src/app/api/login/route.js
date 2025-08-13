import { NextResponse } from "next/server";
import prisma from "../../../../prisma/client";
import jwt from "jsonwebtoken";

export async function POST(request) {
  const { nama_user } = await request.json();

  const user = await prisma.user.findUnique({
    where: {
      nama_user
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

  const token = jwt.sign({ id: user.id_user }, process.env.JWT_SECRET, {
    expiresIn: "1d"
  });

  return NextResponse.json(
    {
      success: true,
      message: "Login successfully",
      data: user,
      token
    },
    {
      status: 200,
    }
  );
}