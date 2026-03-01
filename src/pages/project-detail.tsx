import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Github, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { projects } from "@/data/portfolio";
import { EmptyState } from "@/components/shared/empty-state";

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = id ? projects.find((p) => p.id === id) : null;
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  /** Index of expanded image: 0..n for mainImages, -1 for mainImage, null = closed */
  const [expandedImageIndex, setExpandedImageIndex] = useState<number | null>(null);

  const closeExpanded = useCallback(() => setExpandedImageIndex(null), []);
  useEffect(() => {
    if (expandedImageIndex === null) return;
    const onEscape = (e: KeyboardEvent) => e.key === "Escape" && closeExpanded();
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [expandedImageIndex, closeExpanded]);

  if (!project) {
    return (
      <div className="p-4 md:p-6">
        <section className="stagger space-y-6">
          <EmptyState title="Project not found" description="The project may have been removed." />
          <Button variant="outline" className="mt-4" asChild>
            <Link to="/projects">Back to Projects</Link>
          </Button>
        </section>
      </div>
    );
  }

  const expandedImageSrc =
    expandedImageIndex !== null
      ? project.mainImages && project.mainImages.length > 0
        ? project.mainImages[expandedImageIndex]
        : expandedImageIndex === -1
          ? project.mainImage
          : null
      : null;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-8">
      {expandedImageSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expand image"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-4"
          onClick={closeExpanded}
        >
          <button
            type="button"
            onClick={closeExpanded}
            className="absolute right-2 top-2 sm:right-4 sm:top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white z-10"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={`/projects/${expandedImageSrc}`}
            alt={project.title}
            className="max-h-[94vh] max-w-[94vw] w-auto h-auto object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
      <section className="stagger space-y-6">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/projects" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </Button>
        {project.mainImages && project.mainImages.length > 0 ? (
          <div className="grid grid-cols-3 gap-4 overflow-hidden rounded-xl">
            {project.mainImages.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => !imageErrors.has(index) && setExpandedImageIndex(index)}
                className="relative flex min-h-0 aspect-video overflow-hidden bg-muted text-left transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-xl cursor-pointer"
              >
                {!imageErrors.has(index) ? (
                  <img
                    src={`/projects/${image}`}
                    alt={`${project.title} - ${index + 1}`}
                    className="h-full w-full object-contain pointer-events-none bg-muted"
                    onError={() => setImageErrors(prev => new Set(prev).add(index))}
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/10 via-muted to-muted/50">
                    <span className="text-xs text-muted-foreground">Image not found</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        ) : project.mainImage ? (
          <button
            type="button"
            onClick={() => !imageErrors.has(-1) && setExpandedImageIndex(-1)}
            className="aspect-video w-full overflow-hidden rounded-xl bg-muted text-left transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 cursor-pointer block w-full"
          >
            {!imageErrors.has(-1) ? (
              <img
                src={`/projects/${project.mainImage}`}
                alt={project.title}
                className="h-full w-full object-cover pointer-events-none"
                onError={() => setImageErrors(prev => new Set(prev).add(-1))}
                loading="lazy"
              />
            ) : (
              <div className="aspect-video w-full bg-gradient-to-br from-primary/10 via-muted to-muted/50" />
            )}
          </button>
        ) : (
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-muted to-muted/50" />
        )}
        <div className="border-l-4 border-primary pl-4">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{project.title}</h1>
          <p className="text-muted-foreground mt-1">{project.description}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Badge key={s} variant="secondary">
                {s}
              </Badge>
            ))}
            {project.tags.map((t) => (
              <Badge key={t} variant="outline">
                {t}
              </Badge>
            ))}
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
        {project.problem && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Problem</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {project.problem}
            </CardContent>
          </Card>
        )}
        {project.approach && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Approach</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {project.approach}
            </CardContent>
          </Card>
        )}
        {project.results && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Results</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {project.results}
            </CardContent>
          </Card>
        )}
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Stack</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
        <div className="flex flex-wrap gap-2">
          {project.githubUrl && (
            <Button variant="outline" size="sm" asChild>
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
          )}
          {project.links?.map((l) => (
            <Button key={l.url} variant="outline" size="sm" asChild>
              <a href={l.url} target="_blank" rel="noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                {l.label}
              </a>
            </Button>
          ))}
        </div>
      </section>
    </div>
  );
}
