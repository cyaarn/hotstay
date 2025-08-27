import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const data = await req.json();
  const booking = await prisma.booking.create({ data });
  return NextResponse.json(booking);
}

// GET for list, etc.