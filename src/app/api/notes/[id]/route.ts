import { NextResponse } from "next/server";
import { Prisma } from "@/generated/prisma";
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

    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    return NextResponse.json(note);
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }
}

export async function DELETE(request: Request, { params }: Params) {
  try {
    const resolvedParams = await params;

    const deletedNote = await prisma.notes.delete({
      where: {
        id: Number(resolvedParams.id),
      },
    });

    return NextResponse.json({
      message: "Note deleted successfully",
      note: deletedNote,
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        return NextResponse.json({ error: "Note not found" }, { status: 404 });
      }
      return NextResponse.json({ message: error.message }, { status: 500 });
    }
  }
}

export async function PUT(request: Request, { params }: Params) {
  try {
    const resolvedParams = await params;
    const { title, content } = await request.json();

    const updatedNote = await prisma.notes.update({
      where: {
        id: Number(resolvedParams.id),
      },
      data: {
        title,
        content,
      },
    });

    return NextResponse.json({
      message: "Note updated successfully",
      note: updatedNote,
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        return NextResponse.json({ error: "Note not found" }, { status: 404 });
      }
      return NextResponse.json({ message: error.message }, { status: 500 });
    }
  }
}
