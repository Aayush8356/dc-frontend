import { Link, useMatch } from "@tanstack/react-router";
import {
  Home,
  Users,
  FolderKanban,
  MessageSquare,
  Calendar,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  title: string;
  to: string;
  icon: typeof Home;
  badge?: number;
}

const navItems: NavItem[] = [
  { title: "Dashboard", to: "/home", icon: Home },
  { title: "Projects", to: "/projects", icon: FolderKanban },
  { title: "Team", to: "/team", icon: Users, badge: 5 },
  { title: "Messages", to: "/messages", icon: MessageSquare, badge: 12 },
  { title: "Calendar", to: "/calendar", icon: Calendar },
];

const bottomNavItems: NavItem[] = [
  { title: "Settings", to: "/settings", icon: Settings },
  { title: "Logout", to: "/logout", icon: LogOut },
];

function NavItemComponent({ item, onClick }: { item: NavItem; onClick?: () => void }) {
  const match = useMatch({ to: item.to });
  const isActive = Boolean(match);

  const Icon = item.icon;

  return (
    <Link
      to={item.to}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      )}
    >
      <Icon className="h-5 w-5" />
      <span className="flex-1">{item.title}</span>
      {item.badge && (
        <span
          className={cn(
            "ml-auto text-xs px-2 py-0.5 rounded-full",
            isActive
              ? "bg-primary-foreground/20 text-primary-foreground"
              : "bg-muted text-muted-foreground"
          )}
        >
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-16 bottom-0 z-40 w-64 border-r bg-background transition-all duration-300 ease-in-out md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <ScrollArea className="h-full py-4">
          <div className="px-3 space-y-6">
            {/* Main Navigation */}
            <nav className="space-y-1">
              <div className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Menu
              </div>
              {navItems.map((item) => (
                <NavItemComponent key={item.to} item={item} onClick={onClose} />
              ))}
            </nav>

            {/* Bottom Navigation */}
            <nav className="space-y-1">
              <div className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Account
              </div>
              {bottomNavItems.map((item) => (
                <NavItemComponent key={item.to} item={item} onClick={onClose} />
              ))}
            </nav>
          </div>
        </ScrollArea>
      </aside>
    </>
  );
}
