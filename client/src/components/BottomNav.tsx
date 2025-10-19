import { Home, Search, PlusSquare, Heart, User } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";

export default function BottomNav() {
  const [location, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  const navItems = [
    { id: 'home', icon: Home, label: "Home", path: "/feed", testId: "nav-home" },
    { id: 'search', icon: Search, label: "Search", path: "/browse", testId: "nav-search" },
    { id: 'create', icon: PlusSquare, label: "Create", path: "/browse", testId: "nav-create" },
    { id: 'favorites', icon: Heart, label: "Favorites", path: "/favorites", testId: "nav-favorites" },
    { id: 'profile', icon: User, label: "Profile", path: "/settings", testId: "nav-profile" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t">
      <div className="flex items-center justify-around h-14 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <button
              key={item.id}
              onClick={() => setLocation(item.path)}
              className="flex flex-col items-center justify-center flex-1 h-full hover-elevate active-elevate-2"
              data-testid={item.testId}
            >
              <Icon
                className={`w-6 h-6 ${
                  isActive ? "text-primary fill-primary" : "text-muted-foreground"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
