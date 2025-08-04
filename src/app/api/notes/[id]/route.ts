import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: Request, { params }: Params) {
  try {
    const resolvedParams = await params;

    const note = await prisma.notes.findUnique({
      where: {
        id: Number(resolvedParams.id),
      },
    });

    return NextResponse.json(note);
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }
}

export function DELETE(request: Request) {
  return NextResponse.json({
    message: "Deleting single note...",
  });
}

export function PUT(request: Request) {
  return NextResponse.json({
    message: "Updating single note...",
  });
}
