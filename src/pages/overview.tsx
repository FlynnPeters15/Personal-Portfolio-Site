import { Link } from "react-router-dom";
import { Mail, MapPin, Github, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { profile, experiences, education, projects, skills } from "@/data/portfolio";
import { ProjectCard } from "@/components/shared/project-card";
import { EducationCard } from "@/components/shared/education-card";

export function Overview() {
  const currentRole = experiences[0];
  const recentExperience = experiences.slice(0, 2);
  const pinnedProjects = projects.slice(0, 3);
  const educationSnapshot = education.slice(0, 2);

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-4 md:p-8">
      {/* Hero */}
      <section className="stagger space-y-6">
        <Card className="overflow-hidden border-primary/20">
          <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/80 to-primary/40" />
          <CardHeader className="pb-2">
            <CardTitle className="text-3xl font-bold tracking-tight md:text-4xl">
              {profile.name}
            </CardTitle>
            <p className="text-lg text-muted-foreground">{profile.headline}</p>
            <div className="flex flex-wrap items-center gap-4 pt-3 text-sm">
              <span className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary/80" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
              >
                <Github className="h-4 w-4 shrink-0" />
                GitHub
              </a>
            </div>
          </CardHeader>
        </Card>

        {/* Now */}
        <Card className="transition-all duration-300 hover:border-primary/10">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Now</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">
              {currentRole.company} — {currentRole.title}
            </p>
            <p className="text-muted-foreground text-sm">
              {currentRole.startDate}–{currentRole.endDate} · {currentRole.location}
            </p>
          </CardContent>
        </Card>

        {/* Pinned Projects */}
        <Card className="transition-all duration-300 hover:border-primary/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Pinned Projects</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/projects" className="group/link flex items-center gap-1">
                View all
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pinnedProjects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Experience Snapshot */}
        <Card className="transition-all duration-300 hover:border-primary/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Experience Snapshot</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/experience" className="group/link flex items-center gap-1">
                View all
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {recentExperience.map((e) => (
                <li key={e.id} className="border-l-2 border-primary/30 pl-4">
                  <p className="font-medium">
                    {e.company} — {e.title}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {e.startDate}–{e.endDate}
                  </p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Education Snapshot */}
        <Card className="transition-all duration-300 hover:border-primary/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Education Snapshot</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/education" className="group/link flex items-center gap-1">
                View all
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {educationSnapshot.map((ed) => (
                <EducationCard key={ed.id} education={ed} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card className="transition-all duration-300 hover:border-primary/10">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <Badge
                  key={s}
                  variant="secondary"
                  className="border-border/60 transition-colors hover:border-primary/30 hover:bg-primary/10"
                >
                  {s}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
