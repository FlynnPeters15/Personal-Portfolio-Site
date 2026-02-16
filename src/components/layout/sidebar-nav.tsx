import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  GraduationCap,
  FolderKanban,
  BookOpen,
  Heart,
  Video,
  Image,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
const navItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/experience", label: "Experience", icon: Briefcase },
  { to: "/education", label: "Education", icon: GraduationCap },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/reading", label: "Library", icon: BookOpen },
  { to: "/interests", label: "Interests", icon: Heart },
  { to: "/media", label: "Media", icon: Video },
  { to: "/photos", label: "Photos", icon: Image },
] as const;

interface SidebarNavProps {
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
}

export function SidebarNav({
  collapsed = false,
  onCollapsedChange,
}: SidebarNavProps) {
  return (
    <aside
      className={cn(
        "sticky top-0 h-screen flex flex-col border-r border-border/50 bg-card/80 transition-[width] duration-300 shrink-0",
        collapsed ? "w-16" : "w-56"
      )}
    >
      <div className="flex flex-1 flex-col p-3">
        <div
          className={cn(
            "flex items-center gap-2",
            collapsed ? "justify-center mb-2" : "justify-end mb-1"
          )}
        >
          {onCollapsedChange && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onCollapsedChange(!collapsed)}
              className="shrink-0"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <PanelLeftOpen className="size-5" />
              ) : (
                <PanelLeftClose className="size-5" />
              )}
            </Button>
          )}
        </div>
        <nav className="flex flex-col gap-0.5">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 hover:bg-accent hover:text-accent-foreground",
                  collapsed && "justify-center px-0",
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground"
                )
              }
            >
              <Icon className="size-5 shrink-0" aria-hidden />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}
