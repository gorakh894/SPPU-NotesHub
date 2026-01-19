import Link from "next/link";
import Image from "next/image";
import type { Note } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface NoteCardProps {
  note: Note;
}

export function NoteCard({ note }: NoteCardProps) {
  return (
    <Link href={`/notes/${note.id}`} className="group block">
      <Card className="h-full flex flex-col transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1 group-hover:border-primary/50">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src={note.avatarUrl} alt={note.author} />
              <AvatarFallback>
                {note.author.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium leading-none">{note.author}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(note.uploadDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardTitle className="font-headline text-lg mb-2 leading-tight group-hover:text-primary">
            {note.title}
          </CardTitle>
          <CardDescription className="line-clamp-3">
            {note.content}
          </CardDescription>
        </CardContent>
        <CardFooter>
          <Badge variant="secondary">{note.class}</Badge>
        </CardFooter>
      </Card>
    </Link>
  );
}
