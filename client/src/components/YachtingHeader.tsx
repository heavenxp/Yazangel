import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { Search, Moon, Sun, Settings, Plus, User } from "lucide-react";
import { useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import SettingsDrawer from "@/components/SettingsDrawer";

export default function YachtingHeader() {
  const { user, isAuthenticated } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-14 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <h1 className="text-base md:text-xl font-bold bg-gradient-to-r from-primary via-pink-500 to-yellow-400 bg-clip-text text-transparent" data-testid="logo-yachting">
                YACHTINGBABES
              </h1>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search profiles..."
                  className="pl-10 bg-muted/50"
                  data-testid="input-search-header"
                />
              </div>
            </div>

            {/* Actions - Right Side */}
            <div className="flex items-center gap-2">
              {/* Search Icon - Mobile */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setSearchOpen(!searchOpen)}
                data-testid="button-search-mobile"
              >
                <Search className="w-5 h-5" />
              </Button>

              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                data-testid="button-theme-toggle"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </Button>

              {/* Settings or Login */}
              {isAuthenticated && user ? (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSettingsOpen(true)}
                  data-testid="button-settings"
                >
                  <Settings className="w-5 h-5" />
                </Button>
              ) : (
                <>
                  <Button 
                    onClick={() => window.location.href = '/api/login'} 
                    size="sm" 
                    className="bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white border-0 hover:opacity-90"
                    data-testid="button-post-profile"
                  >
                    <Plus className="w-4 h-4 md:mr-2" />
                    <span className="hidden md:inline">Post</span>
                  </Button>
                  <Button onClick={() => window.location.href = '/api/login'} size="sm" variant="outline" data-testid="button-login">
                    <User className="w-4 h-4 md:mr-2" />
                    <span className="hidden md:inline">Login</span>
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Mobile Search Bar */}
          {searchOpen && (
            <div className="md:hidden pb-3">
              <Input
                placeholder="Search profiles..."
                className="bg-muted/50"
                autoFocus
              />
            </div>
          )}
        </div>
      </header>

      {/* Settings Drawer - Slides from right like Fanvue */}
      <Sheet open={settingsOpen} onOpenChange={setSettingsOpen}>
        <SheetContent side="right" className="w-[90vw] sm:w-[400px] overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Settings
            </SheetTitle>
          </SheetHeader>
          <SettingsDrawer />
        </SheetContent>
      </Sheet>
    </>
  );
}
