import { NoteCard } from "@/components/NoteCard";
import { getNotes, getClasses, engineeringBranches } from "@/lib/data";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { FileText } from "lucide-react";

export default function Home({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const query = searchParams?.q || "";
  const notes = getNotes(query);
  const classes = [...engineeringBranches].sort();
  
  // When searching, default to the first tab with results. Otherwise, the first tab.
  const defaultTab = (query ? getClasses(notes)[0] : classes[0]) || classes[0] || "";

  const notesByClass = notes.reduce((acc, note) => {
    (acc[note.class] = acc[note.class] || []).push(note);
    return acc;
  }, {} as Record<string, typeof notes>);

  return (
    <main className="flex-1 container mx-auto px-4 py-8 md:px-6 md:py-12">
      <section className="text-center mb-12 md:mb-16">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter bg-gradient-to-r from-primary to-accent/80 text-transparent bg-clip-text">
          NexusNotes
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Your collaborative hub for academic success. Browse, search, and share
          notes seamlessly.
        </p>
      </section>

      {notes.length === 0 && query ? (
        <div className="text-center py-16 text-muted-foreground flex flex-col items-center gap-4">
          <FileText className="w-16 h-16 text-muted-foreground/50" />
          <h2 className="text-2xl font-semibold">No Results Found</h2>
          <p>
            Your search for "{query}" did not match any notes. Try a different
            keyword.
          </p>
        </div>
      ) : (
        <Tabs defaultValue={defaultTab} className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid grid-cols-2 sm:grid-cols-3 md:flex h-auto md:h-10">
              {classes.map((c) => (
                <TabsTrigger key={c} value={c}>
                  {c}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          {classes.map((c) => (
            <TabsContent key={c} value={c}>
              {notesByClass[c]?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {notesByClass[c].map((note) => (
                    <NoteCard key={note.id} note={note} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 text-muted-foreground flex flex-col items-center gap-4">
                  <FileText className="w-16 h-16 text-muted-foreground/50" />
                  <h2 className="text-2xl font-semibold">
                    {query ? "No Matching Notes" : "No Notes Yet"}
                  </h2>
                  <p>
                    {query
                      ? `No notes in this branch match your search for "${query}".`
                      : "Be the first to upload a note for this branch!"}
                  </p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </main>
  );
}
