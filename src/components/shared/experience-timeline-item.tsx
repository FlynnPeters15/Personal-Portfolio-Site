import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { Experience } from "@/data/portfolio";

interface ExperienceTimelineItemProps {
  experience: Experience;
}

export function ExperienceTimelineItem({ experience }: ExperienceTimelineItemProps) {
  return (
    <AccordionItem value={experience.id}>
      <AccordionTrigger className="text-left hover:no-underline">
        <div className="flex flex-col gap-1">
          <span className="font-semibold">
            {experience.company} — {experience.title}
          </span>
          <span className="text-muted-foreground text-sm font-normal">
            {experience.startDate}–{experience.endDate} · {experience.location}
          </span>
          <div className="flex flex-wrap gap-1 pt-1">
            {experience.tags.map((t) => (
              <Badge key={t} variant="outline" className="text-xs">
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <ul className="list-disc space-y-1 pl-5 text-sm [list-style-position:outside]">
          {experience.bullets.map((b, i) => (
            <li key={i} className="pl-1">{b}</li>
          ))}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );
}
