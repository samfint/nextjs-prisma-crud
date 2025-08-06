import { Notes } from "@/generated/prisma";
import { useNotes } from "@/context/NoteContext";

function NoteCard({ note }: { note: Notes }) {
  const { deleteNote, setSelectedNote } = useNotes();

  return (
    <div
      key={note.id}
      className="mb-4 p-4 border border-gray-700 rounded my-2 bg-gray-800 flex justify-between"
    >
      <div>
        <h1 className="text-2xl font-bold">{note.title}</h1>
        <p>{note.content}</p>
      </div>
      <div className="flex gap-x-2">
        <button
          onClick={async () => {
            if (confirm("Are you sure delete this note")) {
              await deleteNote(Number(note.id));
            }
          }}
        >
          Delete
        </button>
        <button
          onClick={() => {
            setSelectedNote(note);
          }}
        >
          Edit
        </button>
      </div>
    </div>
  );
}

export default NoteCard;
