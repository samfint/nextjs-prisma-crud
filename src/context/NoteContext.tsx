"use client";

import { createContext, useState, useContext } from "react";
import { CreateNote, UpdateNote } from "@/interfaces/Note";
import { Notes } from "@/generated/prisma";

export const NoteContext = createContext<{
  notes: Notes[];
  loadNotes: () => Promise<void>;
  createNote: (note: CreateNote) => Promise<void>;
  updateNote: (note: UpdateNote) => Promise<void>;
  deleteNote: (id: number) => Promise<void>;
  selectedNote: Notes | null;
  setSelectedNote: (note: Notes | null) => void;
}>({
  notes: [],
  loadNotes: async () => {},
  createNote: async (note: CreateNote) => {},
  updateNote: async (note: UpdateNote) => {},
  deleteNote: async (id: number) => {},
  selectedNote: null,
  setSelectedNote: (note: Notes | null) => {},
});

export const useNotes = () => {
  const context = useContext(NoteContext);
  if (!context) {
    throw new Error("useNotes must be used within a NotesProvider");
  }
  return context;
};

export const NoteProvider = ({ children }: { children: React.ReactNode }) => {
  const [notes, setNotes] = useState<Notes[]>([]);
  const [selectedNote, setSelectedNote] = useState<Notes | null>(null);

  async function loadNotes() {
    const res = await fetch("/api/notes");
    const data = await res.json();
    setNotes(data);
  }

  async function createNote(note: CreateNote) {
    const res = await fetch("/api/notes", {
      method: "POST",
      body: JSON.stringify(note),
      headers: { "Content-Type": "application/json" },
    });
    const newNote = await res.json();
    setNotes([...notes, newNote]);
  }

  async function updateNote(note: UpdateNote) {
    const res = await fetch(`/api/notes/${note.id}`, {
      method: "PUT",
      body: JSON.stringify(note),
      headers: { "Content-Type": "application/json" },
    });
    const response = await res.json();

    // Tu API devuelve { message, note }, así que usamos response.note
    const updatedNote = response.note || response;

    // Actualizar el estado local sin necesidad de recargar
    setNotes(notes.map((n) => (n.id === note.id ? updatedNote : n)));
    setSelectedNote(null); // Limpiar la selección después de actualizar
  }

  async function deleteNote(id: number) {
    const res = await fetch(`/api/notes/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    setNotes(notes.filter((note) => note.id !== id));
  }

  return (
    <NoteContext.Provider
      value={{
        notes,
        loadNotes,
        createNote,
        updateNote,
        deleteNote,
        selectedNote,
        setSelectedNote,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
};
