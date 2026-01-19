import { getNoteById } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NotePage({ params }: { params: { id: string } }) {
  const note = getNoteById(params.id);

  if (!note) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 flex-1">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to All Notes
            </Link>
          </Button>
        </div>

        <article>
          <div className="mb-6 flex items-center gap-2">
            <Badge variant="secondary">{note.class}</Badge>
            <Badge variant="outline">Semester {note.semester}</Badge>
          </div>
          <h1 className="font-headline text-3xl md:text-5xl font-bold mb-4">
            {note.title}
          </h1>
          <div className="flex items-center gap-4 mb-8 text-muted-foreground">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarImage src={note.avatarUrl} alt={note.author} />
                <AvatarFallback>
                  {note.author.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="font-medium text-foreground">{note.author}</span>
            </div>
            <span>•</span>
            <time dateTime={note.uploadDate}>
              {new Date(note.uploadDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </div>
          <div className="prose dark:prose-invert max-w-none text-lg text-foreground/90">
            <p>{note.content}</p>
          </div>
        </article>
      </div>
    </div>
  );
}
