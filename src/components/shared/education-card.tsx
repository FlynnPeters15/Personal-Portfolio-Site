import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Education } from "@/data/portfolio";

interface EducationCardProps {
  education: Education;
  className?: string;
}

export function EducationCard({ education: ed, className }: EducationCardProps) {
  const hasCourses = ed.courses && ed.courses.length > 0;
  return (
    <Card className={cn("transition-all duration-300 hover:border-primary/10", className)}>
      {ed.logo && (
        <div className="rounded-t-xl w-full overflow-hidden bg-muted/50">
          <div className="flex items-center justify-center w-full aspect-[3/1] min-h-[4rem] p-3">
            <img
              src={ed.logo}
              alt={`${ed.school} logo`}
              className="max-h-full w-auto object-contain"
            />
          </div>
        </div>
      )}
      <CardHeader className={cn("pb-2", ed.logo && "pt-3")}>
        <h3 className="font-semibold">{ed.school}</h3>
        <p className="text-muted-foreground text-sm">{ed.degree}</p>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        <p className="text-sm">
          {ed.startDate} – {ed.endDate}
          {ed.gpa != null && ` · GPA ${ed.gpa}`}
        </p>
        {hasCourses && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1.5">Coursework</p>
            <div className="flex flex-wrap gap-1.5">
              {ed.courses!.map((course) => (
                <Badge key={course} variant="secondary" className="text-xs font-normal">
                  {course}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
