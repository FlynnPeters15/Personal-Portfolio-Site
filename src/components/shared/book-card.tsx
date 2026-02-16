import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Book } from "@/data/portfolio";

interface BookCardProps {
  book: Book;
  onClick?: () => void;
  className?: string;
}

const statusLabels: Record<Book["status"], string> = {
  read: "Finished",
  reading: "Reading",
  "to-read": "To read",
};

export function BookCard({ book, onClick, className }: BookCardProps) {
  const coverSrc = book.coverImage ? `/books/${book.coverImage}` : null;
  return (
    <Card
      className={cn(
        "w-full cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5",
        className
      )}
      onClick={onClick}
    >
      {coverSrc ? (
        <img
          src={coverSrc}
          alt={book.title}
          className="aspect-[2/3] w-full rounded-t-xl object-cover object-top"
        />
      ) : (
        <div className="aspect-[2/3] w-full rounded-t-xl bg-gradient-to-br from-primary/20 via-muted to-muted/80" />
      )}
      <CardHeader className="pb-2">
        <h3 className="font-semibold leading-tight line-clamp-2">{book.title}</h3>
        <p className="text-muted-foreground text-sm">{book.author}</p>
        <Badge variant="secondary" className="w-fit text-xs">
          {statusLabels[book.status]}
        </Badge>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-1">
          {book.tags.slice(0, 3).map((t) => (
            <Badge key={t} variant="outline" className="text-xs">
              {t}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
