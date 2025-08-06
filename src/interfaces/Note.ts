import { Notes } from "@/generated/prisma";

export type CreateNote = Omit<Notes, "id" | "createdAt" | "updatedAt">;

export type UpdateNote = Partial<CreateNote> & {
  id: number;
};
