import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Calendar, 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Brain, 
  Settings,
  LogOut,
  Home
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const sidebarItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    title: "Schedule",
    icon: Calendar,
    href: "/schedule",
  },
  {
    title: "Assessments", 
    icon: GraduationCap,
    href: "/assessments",
  },
  {
    title: "Calendar",
    icon: Calendar,
    href: "/calendar",
  },
  {
    title: "Content",
    icon: FileText,
    href: "/content",
  },
  {
    title: "Notes",
    icon: BookOpen,
    href: "/notes",
  },
  {
    title: "Flashcards",
    icon: Brain,
    href: "/flashcards",
    isPremium: true,
  },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <Link to="/dashboard" className="flex items-center gap-2 focus-ring rounded-md p-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-hero">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold gradient-text">Synapse AI</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link key={item.href} to={item.href}>
              <Button
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 focus-ring",
                  isActive 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-soft"
                    : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  item.isPremium && "relative"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.title}
                {item.isPremium && (
                  <span className="ml-auto rounded-full bg-warning px-2 py-0.5 text-xs text-warning-foreground">
                    Pro
                  </span>
                )}
              </Button>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-sidebar-border p-4 space-y-2">
        <Link to="/">
          <Button variant="ghost" className="w-full justify-start gap-3 focus-ring">
            <Home className="h-5 w-5" />
            Home
          </Button>
        </Link>
        <Button variant="ghost" className="w-full justify-start gap-3 focus-ring">
          <Settings className="h-5 w-5" />
          Settings
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-3 text-destructive hover:text-destructive focus-ring">
          <LogOut className="h-5 w-5" />
          Sign Out
        </Button>
      </div>
    </div>
  );
};