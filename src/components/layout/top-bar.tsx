import { Menu } from "lucide-react";
import { useMobileNav } from "@/components/layout/mobile-nav-sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function TopBar() {
  const { setOpen } = useMobileNav();

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b border-border/50 bg-background/90 px-4 md:px-6">
      <Button
        variant="ghost"
        size="icon"
        className={cn("md:hidden transition-transform active:scale-95")}
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </Button>
      <span className="text-sm font-semibold tracking-tight text-foreground">
        Flynn Peters
      </span>
    </header>
  );
}
