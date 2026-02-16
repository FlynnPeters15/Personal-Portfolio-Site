import { experiences } from "@/data/portfolio";
import { ExperienceCard } from "@/components/shared/experience-card";

export function Experience() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-8">
      <section className="stagger space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Experience</h1>
          <p className="text-muted-foreground mt-1">
            Roles and responsibilities.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
          {experiences.map((e) => (
            <ExperienceCard key={e.id} experience={e} />
          ))}
        </div>
      </section>
    </div>
  );
}
