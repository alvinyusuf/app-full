import { NextResponse } from "next/server";
import prisma from "../../../../prisma/client";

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