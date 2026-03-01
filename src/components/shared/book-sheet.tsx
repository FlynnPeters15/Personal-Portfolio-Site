import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import type { Book } from "@/data/portfolio";

const statusLabels: Record<Book["status"], string> = {
  read: "Finished",
  reading: "Reading",
  "to-read": "To read",
};

interface BookSheetProps {
  book: Book | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookSheet({ book, open, onOpenChange }: BookSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex flex-col gap-4">
        {book ? (
          <>
            {book.coverImage && (
              <img
                src={`/books/${book.coverImage}`}
                alt={book.title}
                className="aspect-[2/3] w-full max-w-[180px] rounded-lg object-cover object-top shadow-md"
              />
            )}
            <SheetHeader className="flex flex-row items-start justify-between space-y-0">
              <div className="space-y-1.5 pr-8">
                <SheetTitle className="text-left leading-tight">
                  {book.title}
                </SheetTitle>
                <p className="text-muted-foreground text-sm">{book.author}</p>
                <Badge variant="secondary" className="text-xs">
                  {statusLabels[book.status]}
                </Badge>
              </div>
              <SheetClose />
            </SheetHeader>
            {book.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {book.tags.map((t) => (
                  <Badge key={t} variant="outline" className="text-xs">
                    {t}
                  </Badge>
                ))}
              </div>
            )}
            {book.summary && (
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Summary</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {book.summary}
                </p>
              </div>
            )}
            {book.takeaways && book.takeaways.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-medium">My takeaways</h4>
                <ul className="text-muted-foreground list-disc space-y-1 pl-4 text-sm">
                  {book.takeaways.map((t, i) => (
                    <li key={i} className="leading-relaxed">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {book.notes && (
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Notes</h4>
                <p className="text-muted-foreground whitespace-pre-wrap text-sm">
                  {book.notes}
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="p-4">
            <p className="text-muted-foreground">Loading book information...</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
