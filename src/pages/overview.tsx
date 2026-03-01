import { useMemo } from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { profile, experiences, education, projects, skills, books, interests } from "@/data/portfolio";
import { ProjectCard } from "@/components/shared/project-card";
import { EducationCard } from "@/components/shared/education-card";
import { BookCard } from "@/components/shared/book-card";
import { youtubeItems } from "@/data/media";
import { photoPreviews } from "@/data/photos";

/** Fisher–Yates shuffle; returns a new array so source is not mutated. */
function shuffle<T>(array: T[]): T[] {
  const out = [...array];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function Overview() {
  const recentExperience = experiences.slice(0, 2);
  const pinnedProjects = projects.slice(0, 3);
  const educationSnapshot = education.slice(0, 2);
  const readingSnapshot = useMemo(() => shuffle(books).slice(0, 4), []);
  const interestsSnapshot = interests.slice(0, 3);
  const photosSnapshot = photoPreviews.slice(0, 6);

  const mediaSnapshotYoutube = useMemo(() => shuffle(youtubeItems).slice(0, 4), []);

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
            </div>
          </CardHeader>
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
                <li key={e.id} className="flex gap-4">
                  {e.logo && (
                    <div className="flex-shrink-0 w-24 h-24 rounded-lg bg-muted/50 flex items-center justify-center p-3">
                      <img
                        src={e.logo}
                        alt={`${e.company} logo`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                  <div className={`flex-1 ${e.logo ? '' : 'border-l-2 border-primary/30 pl-4'}`}>
                    <p className="font-medium">
                      {e.company} — {e.title}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {e.startDate}–{e.endDate}
                    </p>
                  </div>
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

        {/* Reading Snapshot */}
        <Card className="transition-all duration-300 hover:border-primary/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Reading Snapshot</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/reading" className="group/link flex items-center gap-1">
                View all
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {readingSnapshot.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Interests Snapshot */}
        <Card className="transition-all duration-300 hover:border-primary/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Interests Snapshot</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/interests" className="group/link flex items-center gap-1">
                View all
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              {interestsSnapshot.map((interest) => (
                <Card
                  key={interest.id}
                  className="transition-all duration-300 hover:border-primary/20"
                >
                  <CardHeader>
                    <CardTitle className="text-lg">{interest.name}</CardTitle>
                    {interest.description && (
                      <p className="text-muted-foreground text-sm">{interest.description}</p>
                    )}
                  </CardHeader>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Media Snapshot */}
        <Card className="transition-all duration-300 hover:border-primary/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Media Snapshot</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/media" className="group/link flex items-center gap-1">
                View all
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {mediaSnapshotYoutube.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full"
                >
                  <Card className="h-full transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20">
                    {item.thumbnailUrl && (
                      <div className="relative aspect-video w-full overflow-hidden rounded-t-xl bg-muted">
                        <img
                          src={item.thumbnailUrl}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <CardHeader className="pb-2">
                      <h3 className="font-semibold leading-tight line-clamp-2 text-sm group-hover:text-primary">
                        {item.title}
                      </h3>
                      {item.channel && (
                        <p className="text-muted-foreground text-xs">{item.channel}</p>
                      )}
                    </CardHeader>
                  </Card>
                </a>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Photos Snapshot */}
        <Card className="transition-all duration-300 hover:border-primary/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Photos Snapshot</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/photos" className="group/link flex items-center gap-1">
                View all
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {photosSnapshot.map((photo) => (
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
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
