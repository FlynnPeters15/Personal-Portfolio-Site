import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Link to={`/projects/${project.id}`} className="group block h-full">
      <Card className={cn("h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5", className)}>
        <div className="aspect-video w-full rounded-t-xl bg-gradient-to-br from-primary/10 via-muted to-muted/50 transition-colors duration-300 group-hover:from-primary/20" />
        <CardHeader className="pb-2">
          <h3 className="font-semibold leading-tight">{project.title}</h3>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-muted-foreground text-sm line-clamp-2">{project.description}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {project.tags.slice(0, 3).map((t) => (
              <Badge key={t} variant="secondary" className="text-xs">
                {t}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
