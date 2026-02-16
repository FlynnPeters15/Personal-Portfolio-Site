import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { projects } from "@/data/portfolio";
import { EmptyState } from "@/components/shared/empty-state";

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = id ? projects.find((p) => p.id === id) : null;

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

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 md:p-8">
      <section className="stagger space-y-6">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/projects" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </Button>
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-muted to-muted/50" />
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
