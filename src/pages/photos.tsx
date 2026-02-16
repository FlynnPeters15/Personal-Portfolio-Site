import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import { photoPreviews } from "@/data/photos";

const VSCO_GALLERY_URL = "https://vsco.co/flynnpeters/gallery";

export function Photos() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">
      <section className="stagger space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Photos
          </h1>
          <p className="text-muted-foreground mt-1">
            A gallery of my photography on VSCO. Click through to view the full
            collection.
          </p>
        </div>

        {/* Open gallery button above preview */}
        <a
          href={VSCO_GALLERY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex justify-center"
        >
          <Card className="w-full max-w-sm overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
            <CardContent className="flex items-center justify-center gap-2 px-6 py-4">
              <span className="text-sm font-medium text-primary group-hover:underline">
                Open gallery on VSCO
              </span>
              <ExternalLink className="size-4 text-primary" />
            </CardContent>
          </Card>
        </a>

        {/* Photo preview grid */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:gap-4">
          {photoPreviews.map((photo) => (
            <div
              key={photo.id}
              className="relative aspect-square overflow-hidden rounded-lg bg-muted"
            >
              <img
                src={photo.src}
                alt={photo.alt ?? "Gallery preview"}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
