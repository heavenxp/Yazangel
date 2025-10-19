import { Home, Search, PlusSquare, Heart, User } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

export default function BottomNav() {
  const [location, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  const navItems = [
    { id: 'home', icon: Home, label: "Home", path: "/feed", testId: "nav-home" },
    { id: 'search', icon: Search, label: "Explore", path: "/browse", testId: "nav-search" },
    { id: 'create', icon: PlusSquare, label: "Add", path: "/browse", testId: "nav-create" },
    { id: 'favorites', icon: Heart, label: "Favorites", path: "/favorites", testId: "nav-favorites" },
    { id: 'profile', icon: User, label: "Profile", path: "/settings", testId: "nav-profile" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur border-t">
      <div className="flex items-center justify-around px-4 py-3 gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <button
              key={item.id}
              onClick={() => setLocation(item.path)}
              className="flex flex-col items-center gap-1.5 touch-manipulation select-none"
              data-testid={item.testId}
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              {/* Circular background matching filter chips */}
              <div className={`
                rounded-full p-2.5 transition-all
                ${isActive 
                  ? 'bg-gradient-to-r from-primary via-pink-500 to-yellow-400 shadow-lg shadow-primary/30' 
                  : 'bg-muted/50 hover:bg-muted active:bg-muted/70'
                }
              `}>
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? "text-white" : "text-foreground"
                  }`}
                  strokeWidth={1.5}
                />
              </div>
              {/* Label */}
              <span className={`text-[10px] font-medium transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
