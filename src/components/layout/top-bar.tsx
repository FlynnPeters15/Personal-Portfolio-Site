import { Menu, Github, Linkedin } from "lucide-react";
import { useMobileNav } from "@/components/layout/mobile-nav-sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const GITHUB_URL = "https://github.com/FlynnPeters15";
const LINKEDIN_URL = "https://www.linkedin.com/in/flynn-peters-a3960a1b2/";

export function TopBar() {
  const { setOpen } = useMobileNav();

  return (
    <header className="sticky top-0 z-40 flex min-h-20 items-center gap-2 border-b border-border/50 bg-background/90 px-4 md:px-6 py-2">
      <Button
        variant="ghost"
        size="icon"
        className={cn("md:hidden transition-transform active:scale-95 absolute left-4")}
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </Button>
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <span className="text-sm font-semibold tracking-tight text-foreground">
          Flynn Peters
        </span>
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 text-xs text-muted-foreground">
          <a href="mailto:FlynnPeters10@gmail.com" className="hover:text-foreground transition-colors">
            FlynnPeters10@gmail.com
          </a>
          <span className="hidden sm:inline">•</span>
          <a href="mailto:FlynnPeters@UChicago.edu" className="hover:text-foreground transition-colors">
            FlynnPeters@UChicago.edu
          </a>
        </div>
      </div>
      <div className="absolute right-4 md:right-6 flex items-center gap-1">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          aria-label="GitHub"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin className="h-5 w-5" />
        </a>
      </div>
    </header>
  );
}
