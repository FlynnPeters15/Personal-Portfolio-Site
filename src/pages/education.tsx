import { education } from "@/data/portfolio";
import { EducationCard } from "@/components/shared/education-card";

export function Education() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 p-4 md:p-8">
      <section className="stagger space-y-8">
        <div className="border-l-4 border-primary pl-4">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Education</h1>
          <p className="text-muted-foreground mt-1">Schools and degrees.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {education.map((ed) => (
            <EducationCard key={ed.id} education={ed} />
          ))}
        </div>
      </section>
    </div>
  );
}
