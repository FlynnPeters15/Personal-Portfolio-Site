import { useMemo, useState } from "react";
import { books } from "@/data/portfolio";
import { BookCard } from "@/components/shared/book-card";
import { BookSheet } from "@/components/shared/book-sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Book } from "@/data/portfolio";

const ALL_ID = "all";

function getGenreTabs(): string[] {
  const tagSet = new Set<string>();
  for (const book of books) {
    for (const tag of book.tags) tagSet.add(tag);
  }
  return [ALL_ID, ...Array.from(tagSet).sort()];
}

export function Reading() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const genreTabs = useMemo(() => getGenreTabs(), []);

  const openBook = (book: Book) => {
    setSelectedBook(book);
    setSheetOpen(true);
  };

  const filterByGenre = (genre: string) =>
    genre === ALL_ID ? books : books.filter((b) => b.tags.includes(genre));

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">
      <section className="stagger space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Library</h1>
          <p className="text-muted-foreground mt-1">Bookshelf with notes. Click a book to see summary and takeaways.</p>
        </div>

        <Tabs defaultValue={ALL_ID} className="w-full">
          <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
            {genreTabs.map((genre) => (
              <TabsTrigger key={genre} value={genre} className="capitalize">
                {genre === ALL_ID ? "All" : genre}
              </TabsTrigger>
            ))}
          </TabsList>

          {genreTabs.map((genre) => (
            <TabsContent key={genre} value={genre} className="mt-6">
              <div className="overflow-x-hidden">
                <div
                  className="grid justify-items-center gap-8"
                  style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
                >
                  {filterByGenre(genre).map((b) => (
                    <BookCard key={b.id} book={b} onClick={() => openBook(b)} />
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>
      <BookSheet
        book={selectedBook}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </div>
  );
}
