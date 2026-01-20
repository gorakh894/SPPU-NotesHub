import { NoteCard } from "@/components/NoteCard";
import { getNotes } from "@/lib/data";
import { FileText } from "lucide-react";

export default async function Home({
  searchParams,
}: {
  searchParams?: { q?: string; branch?: string; semester?: string };
}) {
  const query = searchParams?.q || "";
  const branch = searchParams?.branch || "";
  const semester = searchParams?.semester || "";

  let notes = getNotes(query);

  if (branch) {
    notes = notes.filter((note) => note.class === branch);
  }
  if (semester) {
    notes = notes.filter((note) => note.semester.toString() === semester);
  }

  const title = branch
    ? `${branch}${semester ? ` - Sem ${semester}` : ""}`
    : "All Notes";

  return (
    <div className="flex-1 container mx-auto px-4 py-8 md:px-6 md:py-12">
      <section className="text-center mb-12 md:mb-16">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter bg-gradient-to-r from-primary to-accent/80 text-transparent bg-clip-text">
          {title}
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          {branch
            ? `Notes for ${branch}${
                semester ? `, Semester ${semester}` : ""
              }`
            : "The ultimate note-sharing platform for SPPU engineering students. Dive into a collection of notes, upload your own, and conquer your exams together."}
        </p>
      </section>

      {notes.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground flex flex-col items-center gap-4">
          <FileText className="w-16 h-16 text-muted-foreground/50" />
          <h2 className="text-2xl font-semibold">No Notes Found</h2>
          <p>
            {query
              ? `Your search for "${query}" did not match any notes.`
              : `There are no notes for this selection yet. Be the first to upload one!`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}
    </div>
  );
}
