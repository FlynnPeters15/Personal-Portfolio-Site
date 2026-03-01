import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { interests, projects, books } from "@/data/portfolio";

export function Interests() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = selectedId ? interests.find((i) => i.id === selectedId) : null;

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-8">
      <section className="stagger space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Interests</h1>
          <p className="text-muted-foreground mt-1">
            Select an interest to see related projects, books, and skills.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((i) => (
            <Card
              key={i.id}
              className={`cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 ${
                selectedId === i.id ? "ring-2 ring-primary border-primary/30" : ""
              }`}
              onClick={() => setSelectedId(selectedId === i.id ? null : i.id)}
            >
              <CardHeader>
                <CardTitle className="text-lg">{i.name}</CardTitle>
                {i.description && (
                  <p className="text-muted-foreground text-sm">{i.description}</p>
                )}
              </CardHeader>
            </Card>
          ))}
        </div>
        {selected && (
          <Card>
          <CardHeader>
            <CardTitle className="text-lg">Related to: {selected.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Projects</h4>
              <div className="flex flex-wrap gap-2">
                {selected.projectIds.length === 0 ? (
                  <p className="text-sm">None linked.</p>
                ) : (
                  selected.projectIds.map((pid) => {
                    const p = projects.find((x) => x.id === pid);
                    return p ? (
                      <Link key={pid} to={`/projects/${pid}`}>
                        <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
                          {p.title}
                        </Badge>
                      </Link>
                    ) : null;
                  })
                )}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Books</h4>
              <div className="flex flex-wrap gap-2">
                {selected.bookIds.length === 0 ? (
                  <p className="text-sm">None linked.</p>
                ) : (
                  selected.bookIds.map((bid) => {
                    const b = books.find((x) => x.id === bid);
                    return b ? (
                      <Badge key={bid} variant="outline">
                        {b.title}
                      </Badge>
                    ) : null;
                  })
                )}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Skills</h4>
              <div className="flex flex-wrap gap-2">
                {selected.skillTags.map((s) => (
                  <Badge key={s} variant="outline">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        )}
      </section>
    </div>
  );
}
