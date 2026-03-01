import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Experience } from "@/data/portfolio";

interface ExperienceCardProps {
  experience: Experience;
  className?: string;
}

export function ExperienceCard({ experience, className }: ExperienceCardProps) {
  return (
    <Card
      className={cn(
        "transition-all duration-300 hover:border-primary/10",
        className
      )}
    >
      {experience.logo && (
        <div className="rounded-t-xl w-full overflow-hidden bg-muted/50">
          <div className="flex items-center justify-center w-full aspect-[3/1] min-h-[4rem] p-3">
            <img
              src={experience.logo}
              alt={`${experience.company} logo`}
              className="max-h-full w-auto object-contain"
            />
          </div>
        </div>
      )}
      <CardHeader className={cn("pb-2", experience.logo && "pt-3")}>
        <h3 className="font-semibold">
          {experience.company} — {experience.title}
        </h3>
        <p className="text-muted-foreground text-sm">
          {experience.startDate} – {experience.endDate} · {experience.location}
        </p>
        <div className="flex flex-wrap gap-1 pt-1">
          {experience.tags.map((t) => (
            <Badge key={t} variant="outline" className="text-xs">
              {t}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="list-disc space-y-1 pl-5 text-sm [list-style-position:outside]">
          {experience.bullets.map((b, i) => (
            <li key={i} className="pl-1">{b}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
