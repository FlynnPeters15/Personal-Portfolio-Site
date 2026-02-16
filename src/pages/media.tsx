import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/shared/empty-state";
import { Youtube, Github, Link2, ExternalLink, Calendar } from "lucide-react";
import {
  youtubeItems,
  githubItems,
  otherLinks,
  type YouTubeItem,
  type GitHubItem,
  type OtherLinkItem,
} from "@/data/media";

function shuffleYouTubeItems(items: YouTubeItem[]): YouTubeItem[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function formatMediaDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function YouTubeCard({ item }: { item: YouTubeItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full"
    >
      <Card className="h-full overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
        {item.thumbnailUrl && (
          <div className="relative aspect-video w-full overflow-hidden bg-muted">
            <img
              src={item.thumbnailUrl}
              alt=""
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10">
              <div className="rounded-full bg-red-500/90 p-2 opacity-0 transition-opacity group-hover:opacity-100">
                <Youtube className="size-6 text-white" />
              </div>
            </div>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-muted/30 px-6 py-3">
          <div className="flex items-center gap-2">
            <Youtube className="size-5 shrink-0 text-red-500" />
            <span className="text-xs font-medium text-muted-foreground">
              {item.channel ?? "YouTube"}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="size-3.5" />
            {formatMediaDate(item.date)}
          </span>
        </div>
        <CardHeader className="pb-2">
          <h3 className="font-semibold leading-tight group-hover:text-primary">
            {item.title}
          </h3>
        </CardHeader>
        <CardContent className="pt-0">
          {item.description && (
            <p className="text-muted-foreground text-sm line-clamp-2">
              {item.description}
            </p>
          )}
          {item.tags && item.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <span className="mt-2 inline-flex items-center gap-1 text-xs text-primary">
            <ExternalLink className="size-3.5" />
            Watch
          </span>
        </CardContent>
      </Card>
    </a>
  );
}

function GitHubCard({ item }: { item: GitHubItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full"
    >
      <Card className="h-full transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-muted/30 px-6 py-3">
          <div className="flex items-center gap-2">
            <Github className="size-5 shrink-0" />
            <span className="text-xs font-medium text-muted-foreground">
              {item.owner} / {item.name}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="size-3.5" />
            {formatMediaDate(item.date)}
          </span>
        </div>
        <CardHeader className="pb-2">
          <h3 className="font-semibold leading-tight group-hover:text-primary">
            {item.name}
          </h3>
        </CardHeader>
        <CardContent className="pt-0">
          {item.description && (
            <p className="text-muted-foreground text-sm line-clamp-2">
              {item.description}
            </p>
          )}
          <span className="mt-2 inline-flex items-center gap-1 text-xs text-primary">
            <ExternalLink className="size-3.5" />
            View repo
          </span>
        </CardContent>
      </Card>
    </a>
  );
}

function OtherLinkCard({ item }: { item: OtherLinkItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full"
    >
      <Card className="h-full transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-muted/30 px-6 py-3">
          <div className="flex items-center gap-2">
            <Link2 className="size-5 shrink-0 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">
              {item.siteName ?? "Link"}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="size-3.5" />
            {formatMediaDate(item.date)}
          </span>
        </div>
        <CardHeader className="pb-2">
          <h3 className="font-semibold leading-tight group-hover:text-primary">
            {item.title}
          </h3>
        </CardHeader>
        <CardContent className="pt-0">
          {item.description && (
            <p className="text-muted-foreground text-sm line-clamp-2">
              {item.description}
            </p>
          )}
          <span className="mt-2 inline-flex items-center gap-1 text-xs text-primary">
            <ExternalLink className="size-3.5" />
            Open
          </span>
        </CardContent>
      </Card>
    </a>
  );
}

export function Media() {
  const [activeTab, setActiveTab] = useState("youtube");
  const [shuffledYoutube, setShuffledYoutube] = useState<YouTubeItem[]>(() =>
    youtubeItems.length === 0 ? [] : shuffleYouTubeItems([...youtubeItems])
  );

  const handleTabChange = useCallback((value: string) => {
    setActiveTab(value);
    if (value === "youtube") {
      setShuffledYoutube(
        youtubeItems.length === 0 ? [] : shuffleYouTubeItems([...youtubeItems])
      );
    }
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">
      <section className="stagger space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Media
          </h1>
          <p className="text-muted-foreground mt-1">
            YouTube videos, GitHub repos, and other online content I find
            interesting.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="youtube" className="flex items-center gap-2">
              <Youtube className="size-4" />
              YouTube
            </TabsTrigger>
            <TabsTrigger value="github" className="flex items-center gap-2">
              <Github className="size-4" />
              GitHub
            </TabsTrigger>
            <TabsTrigger value="other" className="flex items-center gap-2">
              <Link2 className="size-4" />
              Other
            </TabsTrigger>
          </TabsList>

          <TabsContent value="youtube" className="mt-6">
            {shuffledYoutube.length === 0 ? (
              <EmptyState
                title="No videos yet"
                description="Add YouTube videos you find interesting in src/data/media.ts"
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {shuffledYoutube.map((item) => (
                  <YouTubeCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="github" className="mt-6">
            {githubItems.length === 0 ? (
              <EmptyState
                title="No repos yet"
                description="Add GitHub repos you find interesting in src/data/media.ts"
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {githubItems.map((item) => (
                  <GitHubCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="other" className="mt-6">
            {otherLinks.length === 0 ? (
              <EmptyState
                title="No links yet"
                description="Add articles, tools, or other links in src/data/media.ts"
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {otherLinks.map((item) => (
                  <OtherLinkCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
